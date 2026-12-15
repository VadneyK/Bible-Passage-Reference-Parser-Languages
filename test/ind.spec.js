import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/ind.js";

describe("Localized book Gen (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (ind)", () => {
		assert.equal(p.parse("Kejadian 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Kejd 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gen 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Kej 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Kitab Kejadian 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (ind)", () => {
		const samples = [
			"Kejadian 1:1",
			"Kejd 1:1",
			"Gen 1:1",
			"Kej 1:1",
			"Kitab Kejadian 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (ind)", () => {
		assert.equal(p.parse("Keluaran 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Exod 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Kelr 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Kel 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Kitab Keluaran 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (ind)", () => {
		const samples = [
			"Keluaran 1:1",
			"Exod 1:1",
			"Kelr 1:1",
			"Kel 1:1",
			"Kitab Keluaran 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bel (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bel (ind)", () => {
		assert.equal(p.parse("Dewa Bel dan Naga Babel 1:1").osis(), "Bel.1.1");
		assert.equal(p.parse("Bel dan Naga 1:1").osis(), "Bel.1.1");
		assert.equal(p.parse("Dewa Bel 1:1").osis(), "Bel.1.1");
		assert.equal(p.parse("Bel 1:1").osis(), "Bel.1.1");
	});
	it("should report the position of the whole reference: Bel (ind)", () => {
		const samples = [
			"Dewa Bel dan Naga Babel 1:1",
			"Bel dan Naga 1:1",
			"Dewa Bel 1:1",
			"Bel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (ind)", () => {
		assert.equal(p.parse("Imamat Orang Lewi 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Imamat 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Imt 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lev 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Im 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (ind)", () => {
		const samples = [
			"Imamat Orang Lewi 1:1",
			"Imamat 1:1",
			"Imt 1:1",
			"Lev 1:1",
			"Im 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (ind)", () => {
		assert.equal(p.parse("Bilangan 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Bil 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Num 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Kitab Bilangan 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (ind)", () => {
		const samples = [
			"Bilangan 1:1",
			"Bil 1:1",
			"Num 1:1",
			"Kitab Bilangan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (ind)", () => {
		assert.equal(p.parse("Eklesiastikus 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Sirakh 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Sir 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (ind)", () => {
		const samples = [
			"Eklesiastikus 1:1",
			"Sirakh 1:1",
			"Sir 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (ind)", () => {
		assert.equal(p.parse("Kebijaksanaan Salomo 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Hikmat Salomo 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Kebijaksanaan 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Kebij Salomo 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Keb 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Wis 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (ind)", () => {
		const samples = [
			"Kebijaksanaan Salomo 1:1",
			"Hikmat Salomo 1:1",
			"Kebijaksanaan 1:1",
			"Kebij Salomo 1:1",
			"Keb 1:1",
			"Wis 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (ind)", () => {
		assert.equal(p.parse("Nudub Yermia 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Ratapan 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Ratap 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Lam 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Rat 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Kitab Nudub Yermia 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (ind)", () => {
		const samples = [
			"Nudub Yermia 1:1",
			"Ratapan 1:1",
			"Ratap 1:1",
			"Lam 1:1",
			"Rat 1:1",
			"Kitab Nudub Yermia 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book EpJer (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: EpJer (ind)", () => {
		assert.equal(p.parse("Surat Yeremia 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("Sur Yer 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("SurYer 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("EpJer 1:1").osis(), "EpJer.1.1");
	});
	it("should report the position of the whole reference: EpJer (ind)", () => {
		const samples = [
			"Surat Yeremia 1:1",
			"Sur Yer 1:1",
			"SurYer 1:1",
			"EpJer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (ind)", () => {
		assert.equal(p.parse("Wahyu 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Wahy 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Rev 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Wah 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Why 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (ind)", () => {
		const samples = [
			"Wahyu 1:1",
			"Wahy 1:1",
			"Rev 1:1",
			"Wah 1:1",
			"Why 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrMan (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrMan (ind)", () => {
		assert.equal(p.parse("Doa Manasye 1:1").osis(), "PrMan.1.1");
		assert.equal(p.parse("Doa Man 1:1").osis(), "PrMan.1.1");
		assert.equal(p.parse("Manasye 1:1").osis(), "PrMan.1.1");
		assert.equal(p.parse("DoaMan 1:1").osis(), "PrMan.1.1");
		assert.equal(p.parse("PrMan 1:1").osis(), "PrMan.1.1");
	});
	it("should report the position of the whole reference: PrMan (ind)", () => {
		const samples = [
			"Doa Manasye 1:1",
			"Doa Man 1:1",
			"Manasye 1:1",
			"DoaMan 1:1",
			"PrMan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (ind)", () => {
		assert.equal(p.parse("Ulangan 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deut 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Ul 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Kitab Ulangan 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (ind)", () => {
		const samples = [
			"Ulangan 1:1",
			"Deut 1:1",
			"Ul 1:1",
			"Kitab Ulangan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (ind)", () => {
		assert.equal(p.parse("Yosua 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Yusak 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Josh 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Yos 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Kitab Yusak 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (ind)", () => {
		const samples = [
			"Yosua 1:1",
			"Yusak 1:1",
			"Josh 1:1",
			"Yos 1:1",
			"Kitab Yusak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (ind)", () => {
		assert.equal(p.parse("Hakim-hakim 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Hak.-hak. 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Hak-hak. 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Hak.-hak 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Hak-hak 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Judg 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Hak 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Hkm 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Kitab Hakim-Hakim 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (ind)", () => {
		const samples = [
			"Hakim-hakim 1:1",
			"Hak.-hak. 1:1",
			"Hak-hak. 1:1",
			"Hak.-hak 1:1",
			"Hak-hak 1:1",
			"Judg 1:1",
			"Hak 1:1",
			"Hkm 1:1",
			"Kitab Hakim-Hakim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (ind)", () => {
		assert.equal(p.parse("Ruth 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rut 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rt 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Kitab Rut 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (ind)", () => {
		const samples = [
			"Ruth 1:1",
			"Rut 1:1",
			"Rt 1:1",
			"Kitab Rut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Esd (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Esd (ind)", () => {
		assert.equal(p.parse("1 Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1. Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Esdras Yunani 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Ezra Yunani 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("3 Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1 Esd 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("I Esd 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1Esd 1:1").osis(), "1Esd.1.1");
	});
	it("should report the position of the whole reference: 1Esd (ind)", () => {
		const samples = [
			"1 Esdras 1:1",
			"1. Esdras 1:1",
			"Esdras Yunani 1:1",
			"Ezra Yunani 1:1",
			"3 Esdras 1:1",
			"1 Esd 1:1",
			"I Esd 1:1",
			"1Esd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Esd (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Esd (ind)", () => {
		assert.equal(p.parse("Esdras Latin 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Ezra Latin 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2 Esdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("4 Esdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("II Esd 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2 Esd 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2Esd 1:1").osis(), "2Esd.1.1");
	});
	it("should report the position of the whole reference: 2Esd (ind)", () => {
		const samples = [
			"Esdras Latin 1:1",
			"Ezra Latin 1:1",
			"2 Esdras 1:1",
			"4 Esdras 1:1",
			"II Esd 1:1",
			"2 Esd 1:1",
			"2Esd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (ind)", () => {
		assert.equal(p.parse("Yesaya 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isa 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Yes 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Ys 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Kitab Nabi Yesaya 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (ind)", () => {
		const samples = [
			"Yesaya 1:1",
			"Isa 1:1",
			"Yes 1:1",
			"Ys 1:1",
			"Kitab Nabi Yesaya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (ind)", () => {
		assert.equal(p.parse("1 Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Semuel Yang Pertama 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sa 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Kitab Semuel Yang Pertama 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (ind)", () => {
		const samples = [
			"1 Samuel 1:1",
			"1. Samuel 1:1",
			"Semuel Yang Pertama 1:1",
			"1 Sam 1:1",
			"I Sam 1:1",
			"1Sam 1:1",
			"1Sa 1:1",
			"Kitab Semuel Yang Pertama 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (ind)", () => {
		assert.equal(p.parse("2 Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Semuel Yang Kedua 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sa 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Kitab Semuel Yang Kedua 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (ind)", () => {
		const samples = [
			"2 Samuel 1:1",
			"2. Samuel 1:1",
			"Semuel Yang Kedua 1:1",
			"II Sam 1:1",
			"2 Sam 1:1",
			"2Sam 1:1",
			"2Sa 1:1",
			"Kitab Semuel Yang Kedua 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (ind)", () => {
		assert.equal(p.parse("1 Raja-raja 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Raja-raja 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Raja-raja Yang Pertama 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Raj 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I Raj 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Kgs 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Raj 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Rj 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Kitab Raja-Raja Yang Pertama 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (ind)", () => {
		const samples = [
			"1 Raja-raja 1:1",
			"1. Raja-raja 1:1",
			"Raja-raja Yang Pertama 1:1",
			"1 Raj 1:1",
			"I Raj 1:1",
			"1Kgs 1:1",
			"1Raj 1:1",
			"1Rj 1:1",
			"Kitab Raja-Raja Yang Pertama 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (ind)", () => {
		assert.equal(p.parse("2 Raja-raja 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Raja-raja 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Raja-raja Yang Kedua 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II Raj 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Raj 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Kgs 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Raj 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Rj 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Kitab Raja-Raja Yang Kedua 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (ind)", () => {
		const samples = [
			"2 Raja-raja 1:1",
			"2. Raja-raja 1:1",
			"Raja-raja Yang Kedua 1:1",
			"II Raj 1:1",
			"2 Raj 1:1",
			"2Kgs 1:1",
			"2Raj 1:1",
			"2Rj 1:1",
			"Kitab Raja-Raja Yang Kedua 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (ind)", () => {
		assert.equal(p.parse("1 Tawarikh 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Tawarikh 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Tawarikh Yang Pertama 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Tawh 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Taw 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I Taw 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Chr 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Taw 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Kitab Tawarikh Yang Pertama 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (ind)", () => {
		const samples = [
			"1 Tawarikh 1:1",
			"1. Tawarikh 1:1",
			"Tawarikh Yang Pertama 1:1",
			"1 Tawh 1:1",
			"1 Taw 1:1",
			"I Taw 1:1",
			"1Chr 1:1",
			"1Taw 1:1",
			"Kitab Tawarikh Yang Pertama 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (ind)", () => {
		assert.equal(p.parse("2 Tawarikh 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Tawarikh 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Tawarikh Yang Kedua 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Tawh 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Taw 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Taw 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Chr 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Taw 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Kitab Tawarikh Yang Kedua 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (ind)", () => {
		const samples = [
			"2 Tawarikh 1:1",
			"2. Tawarikh 1:1",
			"Tawarikh Yang Kedua 1:1",
			"2 Tawh 1:1",
			"II Taw 1:1",
			"2 Taw 1:1",
			"2Chr 1:1",
			"2Taw 1:1",
			"Kitab Tawarikh Yang Kedua 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (ind)", () => {
		assert.equal(p.parse("Nehemia 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nehemya 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("2 Ezra 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nehm 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Kitab Nehemya 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (ind)", () => {
		const samples = [
			"Nehemia 1:1",
			"Nehemya 1:1",
			"2 Ezra 1:1",
			"Nehm 1:1",
			"Neh 1:1",
			"Kitab Nehemya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (ind)", () => {
		assert.equal(p.parse("1 Ezra 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezra 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezr 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Kitab Ezra 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (ind)", () => {
		const samples = [
			"1 Ezra 1:1",
			"Ezra 1:1",
			"Ezr 1:1",
			"Kitab Ezra 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book GkEsth (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (ind)", () => {
		assert.equal(p.parse("Ester Yunani 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("Est. Yunani 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("Est Yunani 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("Ester Grik 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("Est Yun 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("EstYun 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("GkEsth 1:1").osis(), "GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (ind)", () => {
		const samples = [
			"Ester Yunani 1:1",
			"Est. Yunani 1:1",
			"Est Yunani 1:1",
			"Ester Grik 1:1",
			"Est Yun 1:1",
			"EstYun 1:1",
			"GkEsth 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (ind)", () => {
		assert.equal(p.parse("Ester 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Esth 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Est 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Kitab Ester 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (ind)", () => {
		const samples = [
			"Ester 1:1",
			"Esth 1:1",
			"Est 1:1",
			"Kitab Ester 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (ind)", () => {
		assert.equal(p.parse("Ayub 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Ayb 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Job 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Ay 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Kitab Ayub 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (ind)", () => {
		const samples = [
			"Ayub 1:1",
			"Ayb 1:1",
			"Job 1:1",
			"Ay 1:1",
			"Kitab Ayub 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (ind)", () => {
		assert.equal(p.parse("Mazmur 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Mzm 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Ps 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (ind)", () => {
		const samples = [
			"Mazmur 1:1",
			"Mzm 1:1",
			"Ps 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrAzar (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrAzar (ind)", () => {
		assert.equal(p.parse("Doa Azarya 1:1").osis(), "PrAzar.1.1");
		assert.equal(p.parse("Doa Azar 1:1").osis(), "PrAzar.1.1");
		assert.equal(p.parse("Azarya 1:1").osis(), "PrAzar.1.1");
		assert.equal(p.parse("Doa Az 1:1").osis(), "PrAzar.1.1");
		assert.equal(p.parse("PrAzar 1:1").osis(), "PrAzar.1.1");
		assert.equal(p.parse("DoaAz 1:1").osis(), "PrAzar.1.1");
	});
	it("should report the position of the whole reference: PrAzar (ind)", () => {
		const samples = [
			"Doa Azarya 1:1",
			"Doa Azar 1:1",
			"Azarya 1:1",
			"Doa Az 1:1",
			"PrAzar 1:1",
			"DoaAz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (ind)", () => {
		assert.equal(p.parse("Surat Amsal Sulaiman 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Amsal 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Prov 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Ams 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (ind)", () => {
		const samples = [
			"Surat Amsal Sulaiman 1:1",
			"Amsal 1:1",
			"Prov 1:1",
			"Ams 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (ind)", () => {
		assert.equal(p.parse("Pengkhotbah 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Alkhatib 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Pengkh 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Pkhth 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eccl 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Pkhb 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Pkh 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Kitab Alkhatib 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (ind)", () => {
		const samples = [
			"Pengkhotbah 1:1",
			"Alkhatib 1:1",
			"Pengkh 1:1",
			"Pkhth 1:1",
			"Eccl 1:1",
			"Pkhb 1:1",
			"Pkh 1:1",
			"Kitab Alkhatib 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book SgThree (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: SgThree (ind)", () => {
		assert.equal(p.parse("Lagu Pujian Ketiga Pemuda 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("Lagu 3 Pemuda 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("Lagu Pemuda 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("Tiga Pemuda 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("3 Pemuda 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("SgThree 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("LagPuj 1:1").osis(), "SgThree.1.1");
	});
	it("should report the position of the whole reference: SgThree (ind)", () => {
		const samples = [
			"Lagu Pujian Ketiga Pemuda 1:1",
			"Lagu 3 Pemuda 1:1",
			"Lagu Pemuda 1:1",
			"Tiga Pemuda 1:1",
			"3 Pemuda 1:1",
			"SgThree 1:1",
			"LagPuj 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (ind)", () => {
		assert.equal(p.parse("Syirul-asyar Sulaiman 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Kidung Agung 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Kid Ag 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Kidung 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("KidA 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Song 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Kid 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (ind)", () => {
		const samples = [
			"Syirul-asyar Sulaiman 1:1",
			"Kidung Agung 1:1",
			"Kid Ag 1:1",
			"Kidung 1:1",
			"KidA 1:1",
			"Song 1:1",
			"Kid 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (ind)", () => {
		assert.equal(p.parse("Yeremia 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Yermia 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Yer 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Yr 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Kitab Nabi Yermia 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (ind)", () => {
		const samples = [
			"Yeremia 1:1",
			"Yermia 1:1",
			"Jer 1:1",
			"Yer 1:1",
			"Yr 1:1",
			"Kitab Nabi Yermia 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (ind)", () => {
		assert.equal(p.parse("Yehezkiel 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezek 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Yeh 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Yez 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Kitab Nabi Yehezkiel 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (ind)", () => {
		const samples = [
			"Yehezkiel 1:1",
			"Ezek 1:1",
			"Yeh 1:1",
			"Yez 1:1",
			"Kitab Nabi Yehezkiel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (ind)", () => {
		assert.equal(p.parse("Daniel 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dn 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Kitab Nabi Daniel 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (ind)", () => {
		const samples = [
			"Daniel 1:1",
			"Dan 1:1",
			"Dn 1:1",
			"Kitab Nabi Daniel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (ind)", () => {
		assert.equal(p.parse("Hosea 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Ho 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Kitab Nabi Hosea 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (ind)", () => {
		const samples = [
			"Hosea 1:1",
			"Hos 1:1",
			"Ho 1:1",
			"Kitab Nabi Hosea 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (ind)", () => {
		assert.equal(p.parse("Joel 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Yoel 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Yoël 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Yl 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Y\"oel 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Kitab Nabi Yoel 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (ind)", () => {
		const samples = [
			"Joel 1:1",
			"Yoel 1:1",
			"Yoël 1:1",
			"Yl 1:1",
			"Y\"oel 1:1",
			"Kitab Nabi Yoel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (ind)", () => {
		assert.equal(p.parse("Amos 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amo 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Am 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Kitab Nabi Amos 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (ind)", () => {
		const samples = [
			"Amos 1:1",
			"Amo 1:1",
			"Am 1:1",
			"Kitab Nabi Amos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (ind)", () => {
		assert.equal(p.parse("Obaja 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obad 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Ob 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Kitab Nabi Obaja 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (ind)", () => {
		const samples = [
			"Obaja 1:1",
			"Obad 1:1",
			"Ob 1:1",
			"Kitab Nabi Obaja 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (ind)", () => {
		assert.equal(p.parse("Jonah 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Yunus 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Yun 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Yn 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Kitab Nabi Yunus 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (ind)", () => {
		const samples = [
			"Jonah 1:1",
			"Yunus 1:1",
			"Yun 1:1",
			"Yn 1:1",
			"Kitab Nabi Yunus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (ind)", () => {
		assert.equal(p.parse("Mikha 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mic 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mik 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mkh 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mi 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Kitab Nabi Mikha 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (ind)", () => {
		const samples = [
			"Mikha 1:1",
			"Mic 1:1",
			"Mik 1:1",
			"Mkh 1:1",
			"Mi 1:1",
			"Kitab Nabi Mikha 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (ind)", () => {
		assert.equal(p.parse("Nahum 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nh 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Kitab Nabi Nahum 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (ind)", () => {
		const samples = [
			"Nahum 1:1",
			"Nah 1:1",
			"Nh 1:1",
			"Kitab Nabi Nahum 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (ind)", () => {
		assert.equal(p.parse("Habakuk 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hbk 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Kitab Nabi Habakuk 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (ind)", () => {
		const samples = [
			"Habakuk 1:1",
			"Hab 1:1",
			"Hbk 1:1",
			"Kitab Nabi Habakuk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (ind)", () => {
		assert.equal(p.parse("Zefanya 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zeph 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zef 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Kitab Nabi Zefanya 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (ind)", () => {
		const samples = [
			"Zefanya 1:1",
			"Zeph 1:1",
			"Zef 1:1",
			"Kitab Nabi Zefanya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (ind)", () => {
		assert.equal(p.parse("Hagai 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hajai 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hg 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Kitab Nabi Hajai 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (ind)", () => {
		const samples = [
			"Hagai 1:1",
			"Hajai 1:1",
			"Hag 1:1",
			"Hg 1:1",
			"Kitab Nabi Hajai 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (ind)", () => {
		assert.equal(p.parse("Zakharia 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zakaria 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zech 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zak 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Za 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Kitab Nabi Zakharia 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (ind)", () => {
		const samples = [
			"Zakharia 1:1",
			"Zakaria 1:1",
			"Zech 1:1",
			"Zak 1:1",
			"Za 1:1",
			"Kitab Nabi Zakharia 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (ind)", () => {
		assert.equal(p.parse("Maleakhi 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Maleaki 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Ml 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Kitab Nabi Maleakhi 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (ind)", () => {
		const samples = [
			"Maleakhi 1:1",
			"Maleaki 1:1",
			"Mal 1:1",
			"Ml 1:1",
			"Kitab Nabi Maleakhi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (ind)", () => {
		assert.equal(p.parse("Matius 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matt 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mt 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (ind)", () => {
		const samples = [
			"Matius 1:1",
			"Matt 1:1",
			"Mat 1:1",
			"Mt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (ind)", () => {
		assert.equal(p.parse("Markus 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mar 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mrk 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mk 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mr 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (ind)", () => {
		const samples = [
			"Markus 1:1",
			"Mark 1:1",
			"Mar 1:1",
			"Mrk 1:1",
			"Mk 1:1",
			"Mr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (ind)", () => {
		assert.equal(p.parse("Lukas 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luke 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (ind)", () => {
		const samples = [
			"Lukas 1:1",
			"Luke 1:1",
			"Luk 1:1",
			"Lk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (ind)", () => {
		assert.equal(p.parse("1 Yohanes 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yahya 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yhn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yoh 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1John 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Yoh 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1Yoh 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yohanes 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (ind)", () => {
		const samples = [
			"1 Yohanes 1:1",
			"1 Yahya 1:1",
			"1 Yhn 1:1",
			"1 Yoh 1:1",
			"1John 1:1",
			"I Yoh 1:1",
			"1Yoh 1:1",
			"1. Yohanes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (ind)", () => {
		assert.equal(p.parse("2 Yohanes 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yahya 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Yoh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yhn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yoh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2John 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2Yoh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yohanes 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (ind)", () => {
		const samples = [
			"2 Yohanes 1:1",
			"2 Yahya 1:1",
			"II Yoh 1:1",
			"2 Yhn 1:1",
			"2 Yoh 1:1",
			"2John 1:1",
			"2Yoh 1:1",
			"2. Yohanes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (ind)", () => {
		assert.equal(p.parse("3 Yohanes 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yahya 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III Yoh 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yhn 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yoh 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3John 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Yoh 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yohanes 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (ind)", () => {
		const samples = [
			"3 Yohanes 1:1",
			"3 Yahya 1:1",
			"III Yoh 1:1",
			"3 Yhn 1:1",
			"3 Yoh 1:1",
			"3John 1:1",
			"3Yoh 1:1",
			"3. Yohanes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (ind)", () => {
		assert.equal(p.parse("Yohanes 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yahya 1:1").osis(), "John.1.1");
		assert.equal(p.parse("John 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yohs 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yoh 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (ind)", () => {
		const samples = [
			"Yohanes 1:1",
			"Yahya 1:1",
			"John 1:1",
			"Yohs 1:1",
			"Yoh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (ind)", () => {
		assert.equal(p.parse("Kisah Rasul-rasul 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Kisah Para Rasul 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Kis Para Rasul 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Kisah 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Acts 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("KisR 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Kis 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (ind)", () => {
		const samples = [
			"Kisah Rasul-rasul 1:1",
			"Kisah Para Rasul 1:1",
			"Kis Para Rasul 1:1",
			"Kisah 1:1",
			"Acts 1:1",
			"KisR 1:1",
			"Kis 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (ind)", () => {
		assert.equal(p.parse("Roma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rum 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rm 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (ind)", () => {
		const samples = [
			"Roma 1:1",
			"Rom 1:1",
			"Rum 1:1",
			"Rm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (ind)", () => {
		assert.equal(p.parse("1 Korintus 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korintus 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Ko 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Cor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Kor 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (ind)", () => {
		const samples = [
			"1 Korintus 1:1",
			"1. Korintus 1:1",
			"1 Kor 1:1",
			"I Kor 1:1",
			"1 Ko 1:1",
			"1Cor 1:1",
			"1Kor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (ind)", () => {
		assert.equal(p.parse("2 Korintus 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korintus 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Ko 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Cor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Kor 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (ind)", () => {
		const samples = [
			"2 Korintus 1:1",
			"2. Korintus 1:1",
			"II Kor 1:1",
			"2 Kor 1:1",
			"2 Ko 1:1",
			"2Cor 1:1",
			"2Kor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (ind)", () => {
		assert.equal(p.parse("Galatia 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (ind)", () => {
		const samples = [
			"Galatia 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (ind)", () => {
		assert.equal(p.parse("Efesus 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Epesus 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efs 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Eph 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ef 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (ind)", () => {
		const samples = [
			"Efesus 1:1",
			"Epesus 1:1",
			"Efs 1:1",
			"Eph 1:1",
			"Ef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (ind)", () => {
		assert.equal(p.parse("Filipi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Pilipi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fili 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Phil 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fil 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Flp 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (ind)", () => {
		const samples = [
			"Filipi 1:1",
			"Pilipi 1:1",
			"Fili 1:1",
			"Phil 1:1",
			"Fil 1:1",
			"Flp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (ind)", () => {
		assert.equal(p.parse("Kolose 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kolos 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Col 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (ind)", () => {
		const samples = [
			"Kolose 1:1",
			"Kolos 1:1",
			"Col 1:1",
			"Kol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (ind)", () => {
		assert.equal(p.parse("1 Tesalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tesl 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Thess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Tes 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (ind)", () => {
		const samples = [
			"1 Tesalonika 1:1",
			"1. Tesalonika 1:1",
			"1 Tesl 1:1",
			"1Thess 1:1",
			"1 Tes 1:1",
			"I Tes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (ind)", () => {
		assert.equal(p.parse("2 Tesalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tesl 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Thess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Tes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tes 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (ind)", () => {
		const samples = [
			"2 Tesalonika 1:1",
			"2. Tesalonika 1:1",
			"2 Tesl 1:1",
			"2Thess 1:1",
			"II Tes 1:1",
			"2 Tes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (ind)", () => {
		assert.equal(p.parse("1 Timotius 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timotius 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tm 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (ind)", () => {
		const samples = [
			"1 Timotius 1:1",
			"1. Timotius 1:1",
			"1 Tim 1:1",
			"I Tim 1:1",
			"1 Tm 1:1",
			"1Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (ind)", () => {
		assert.equal(p.parse("2 Timotius 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timotius 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tm 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (ind)", () => {
		const samples = [
			"2 Timotius 1:1",
			"2. Timotius 1:1",
			"II Tim 1:1",
			"2 Tim 1:1",
			"2 Tm 1:1",
			"2Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (ind)", () => {
		assert.equal(p.parse("Titus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Ti 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (ind)", () => {
		const samples = [
			"Titus 1:1",
			"Tit 1:1",
			"Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (ind)", () => {
		assert.equal(p.parse("Filemon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Pilemon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filem 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Flmn 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Phlm 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Flm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (ind)", () => {
		const samples = [
			"Filemon 1:1",
			"Pilemon 1:1",
			"Filem 1:1",
			"Flmn 1:1",
			"Phlm 1:1",
			"Flm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (ind)", () => {
		assert.equal(p.parse("Ibrani 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ibrn 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ibr 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (ind)", () => {
		const samples = [
			"Ibrani 1:1",
			"Ibrn 1:1",
			"Heb 1:1",
			"Ibr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (ind)", () => {
		assert.equal(p.parse("Yakobus 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yakub 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jas 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yak 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yk 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (ind)", () => {
		const samples = [
			"Yakobus 1:1",
			"Yakub 1:1",
			"Jas 1:1",
			"Yak 1:1",
			"Yk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (ind)", () => {
		assert.equal(p.parse("1 Petrus 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Petrus 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Ptr 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pet 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (ind)", () => {
		const samples = [
			"1 Petrus 1:1",
			"1. Petrus 1:1",
			"1 Pet 1:1",
			"1 Ptr 1:1",
			"I Pet 1:1",
			"1Pet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (ind)", () => {
		assert.equal(p.parse("2 Petrus 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Petrus 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Ptr 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pet 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (ind)", () => {
		const samples = [
			"2 Petrus 1:1",
			"2. Petrus 1:1",
			"II Pet 1:1",
			"2 Pet 1:1",
			"2 Ptr 1:1",
			"2Pet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (ind)", () => {
		assert.equal(p.parse("Yehuda 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yudas 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jude 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yds 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yud 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (ind)", () => {
		const samples = [
			"Yehuda 1:1",
			"Yudas 1:1",
			"Jude 1:1",
			"Yds 1:1",
			"Yud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (ind)", () => {
		assert.equal(p.parse("Tobit 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tob 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (ind)", () => {
		const samples = [
			"Tobit 1:1",
			"Tob 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (ind)", () => {
		assert.equal(p.parse("Yudit 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Jdt 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Ydt 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (ind)", () => {
		const samples = [
			"Yudit 1:1",
			"Jdt 1:1",
			"Ydt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (ind)", () => {
		assert.equal(p.parse("Barukh 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Bar 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Br 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (ind)", () => {
		const samples = [
			"Barukh 1:1",
			"Bar 1:1",
			"Br 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sus (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sus (ind)", () => {
		assert.equal(p.parse("Susana 1:1").osis(), "Sus.1.1");
		assert.equal(p.parse("Sus 1:1").osis(), "Sus.1.1");
	});
	it("should report the position of the whole reference: Sus (ind)", () => {
		const samples = [
			"Susana 1:1",
			"Sus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (ind)", () => {
		assert.equal(p.parse("2 Makabe 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II Mak 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Mak 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2Macc 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (ind)", () => {
		const samples = [
			"2 Makabe 1:1",
			"II Mak 1:1",
			"2 Mak 1:1",
			"2Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3Macc (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3Macc (ind)", () => {
		assert.equal(p.parse("3 Makabe 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III Mak 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3 Mak 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3Macc 1:1").osis(), "3Macc.1.1");
	});
	it("should report the position of the whole reference: 3Macc (ind)", () => {
		const samples = [
			"3 Makabe 1:1",
			"III Mak 1:1",
			"3 Mak 1:1",
			"3Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 4Macc (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 4Macc (ind)", () => {
		assert.equal(p.parse("4 Makabe 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV Mak 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4 Mak 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4Macc 1:1").osis(), "4Macc.1.1");
	});
	it("should report the position of the whole reference: 4Macc (ind)", () => {
		const samples = [
			"4 Makabe 1:1",
			"IV Mak 1:1",
			"4 Mak 1:1",
			"4Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (ind)", () => {
		assert.equal(p.parse("1 Makabe 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Makabe 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Mak 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1Macc 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I Mak 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (ind)", () => {
		const samples = [
			"1 Makabe 1:1",
			"1. Makabe 1:1",
			"1 Mak 1:1",
			"1Macc 1:1",
			"I Mak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (ind)", () => {
		assert.equal(p.parse("Titus 1:1 sampai 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Matt 1sampai2").osis(), "Matt.1-Matt.2");
		assert.equal(p.parse("Phlm 2 sampai 3").osis(), "Phlm.1.2-Phlm.1.3");
	});
});
describe("Parser helper should handle chapters (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (ind)", () => {
		assert.equal(p.parse("Titus 1:1, pasal 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 pasal 6").osis(), "Matt.3.4,Matt.6");
	});
});
describe("Parser helper should handle verses (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle verses (ind)", () => {
		assert.equal(p.parse("Exod 1:1 ayat 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm ayat 6").osis(), "Phlm.1.6");
	});
});
describe("Parser helper should handle 'and' (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'and' (ind)", () => {
		assert.equal(p.parse("Exod 1:1 bandingkan 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 bandingkan 6").osis(), "Phlm.1.2,Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 lih. 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 lih. 6").osis(), "Phlm.1.2,Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 lih 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 lih 6").osis(), "Phlm.1.2,Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 bdk. 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 bdk. 6").osis(), "Phlm.1.2,Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 bdk 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 bdk 6").osis(), "Phlm.1.2,Phlm.1.6");
	});
});
describe("Parser helper should handle titles (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle titles (ind)", () => {
		assert.equal(p.parse("Ps 3 judul, 4:2, 5:judul").osis(), "Ps.3.1,Ps.4.2,Ps.5.1");
	});
});
describe("Parser helper should handle 'ff' (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'ff' (ind)", () => {
		assert.equal(p.parse("Rev 3dst, 4:2dst").osis(), "Rev.3-Rev.22,Rev.4.2-Rev.4.11");
	});
});
describe("Parser helper should handle translations (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle translations (ind)", () => {
		assert.deepEqual(p.parse("Lev 1 (AMD)").osis_and_translations(), [["Lev.1","AMD"]]);
		assert.deepEqual(p.parse("Lev 1 (TSI)").osis_and_translations(), [["Lev.1","TSI"]]);
		assert.deepEqual(p.parse("Lev 1 (TB)").osis_and_translations(), [["Lev.1","TB"]]);
	});
});
describe("Parser helper should handle book ranges (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (ind)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yohanes sampai 3 Yohanes").osis(), "1John.1-3John.1");
	});
});
describe("Parser helper should handle boundaries (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle boundaries (ind)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("—Matt—").osis(), "Matt.1-Matt.28");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("“Matt 1:1”").osis(), "Matt.1.1");
	});
});
describe("Custom tests (ind)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should not read a verse number as the start of the next book's name", () => {
		assert.equal(p.parse("Kej 1:1 Ezra 2:2").osis(), "Gen.1.1,Ezra.2.2");
	});
});
