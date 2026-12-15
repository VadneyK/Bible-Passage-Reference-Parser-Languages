import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/slv.js";

describe("Localized book Gen (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (slv)", () => {
		assert.equal(p.parse("I. Mosessove Bvqve. 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("1 Mojzes 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("I Mojzes 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("1 Mz 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gen. 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (slv)", () => {
		const samples = [
			"I. Mosessove Bvqve. 1:1",
			"1 Mojzes 1:1",
			"I Mojzes 1:1",
			"1 Mz 1:1",
			"Gen. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (slv)", () => {
		assert.equal(p.parse("II. Mosessove Bvqve. 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("II Mojzes 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("2 Mojzes 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Exod. 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("2 Mz 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (slv)", () => {
		const samples = [
			"II. Mosessove Bvqve. 1:1",
			"II Mojzes 1:1",
			"2 Mojzes 1:1",
			"Exod. 1:1",
			"2 Mz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bel (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bel (slv)", () => {
		assert.equal(p.parse("Od Bela v'Babeli. 1:1").osis(), "Bel.1.1");
		assert.equal(p.parse("Bel. 1:1").osis(), "Bel.1.1");
	});
	it("should report the position of the whole reference: Bel (slv)", () => {
		const samples = [
			"Od Bela v'Babeli. 1:1",
			"Bel. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (slv)", () => {
		assert.equal(p.parse("III. Mosessove Bvqve. 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("III Mojzes 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("3 Mojzes 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Levit. 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("3 Mz 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (slv)", () => {
		const samples = [
			"III. Mosessove Bvqve. 1:1",
			"III Mojzes 1:1",
			"3 Mojzes 1:1",
			"Levit. 1:1",
			"3 Mz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (slv)", () => {
		assert.equal(p.parse("Iiii. Mosessove Bvqve. 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("IV Mojzes 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("4 Mojzes 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("4 Mz 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Num. 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (slv)", () => {
		const samples = [
			"Iiii. Mosessove Bvqve. 1:1",
			"IV Mojzes 1:1",
			"4 Mojzes 1:1",
			"4 Mz 1:1",
			"Num. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (slv)", () => {
		assert.equal(p.parse("Iesvs Syrah. 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Syrach. 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Sirah 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Sir 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (slv)", () => {
		const samples = [
			"Iesvs Syrah. 1:1",
			"Syrach. 1:1",
			"Sirah 1:1",
			"Sir 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (slv)", () => {
		assert.equal(p.parse("Salomonova Modrvst. 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Modrost 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Sap. 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Mdr 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (slv)", () => {
		const samples = [
			"Salomonova Modrvst. 1:1",
			"Modrost 1:1",
			"Sap. 1:1",
			"Mdr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (slv)", () => {
		assert.equal(p.parse("Ieremiavv Klagovanie. 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Žalostinke 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Lam. 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Žal 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (slv)", () => {
		const samples = [
			"Ieremiavv Klagovanie. 1:1",
			"Žalostinke 1:1",
			"Lam. 1:1",
			"Žal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book EpJer (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: EpJer (slv)", () => {
		assert.equal(p.parse("Jeremijevo pismo 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("JerP 1:1").osis(), "EpJer.1.1");
	});
	it("should report the position of the whole reference: EpJer (slv)", () => {
		const samples = [
			"Jeremijevo pismo 1:1",
			"JerP 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (slv)", () => {
		assert.equal(p.parse("S. Ioannesa Resodivenie. 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Razodetje 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Oznanost 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Apoc. 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ozn 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Raz 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (slv)", () => {
		const samples = [
			"S. Ioannesa Resodivenie. 1:1",
			"Razodetje 1:1",
			"Oznanost 1:1",
			"Apoc. 1:1",
			"Ozn 1:1",
			"Raz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrMan (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrMan (slv)", () => {
		assert.equal(p.parse("Manassova Molitov. 1:1").osis(), "PrMan.1.1");
		assert.equal(p.parse("Man. 1:1").osis(), "PrMan.1.1");
	});
	it("should report the position of the whole reference: PrMan (slv)", () => {
		const samples = [
			"Manassova Molitov. 1:1",
			"Man. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (slv)", () => {
		assert.equal(p.parse("V. Mosessove Bvqve. 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("5 Mojzes 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("V Mojzes 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deut. 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("5 Mz 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (slv)", () => {
		const samples = [
			"V. Mosessove Bvqve. 1:1",
			"5 Mojzes 1:1",
			"V Mojzes 1:1",
			"Deut. 1:1",
			"5 Mz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (slv)", () => {
		assert.equal(p.parse("Iosvove Bvqve. 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Jozue 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Ioſ. 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Joz 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (slv)", () => {
		const samples = [
			"Iosvove Bvqve. 1:1",
			"Jozue 1:1",
			"Ioſ. 1:1",
			"Joz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (slv)", () => {
		assert.equal(p.parse("Bvqve Teh Rihtariev. 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Sodniki 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Iudic. 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Sod 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (slv)", () => {
		const samples = [
			"Bvqve Teh Rihtariev. 1:1",
			"Sodniki 1:1",
			"Iudic. 1:1",
			"Sod 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (slv)", () => {
		assert.equal(p.parse("Bvqve Te Rvthe. 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Ruta 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Ruth 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rut 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (slv)", () => {
		const samples = [
			"Bvqve Te Rvthe. 1:1",
			"Ruta 1:1",
			"Ruth 1:1",
			"Rut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (slv)", () => {
		assert.equal(p.parse("Iesaias Prerok. 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Izaija 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Iesa. 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Iz 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (slv)", () => {
		const samples = [
			"Iesaias Prerok. 1:1",
			"Izaija 1:1",
			"Iesa. 1:1",
			"Iz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (slv)", () => {
		assert.equal(p.parse("1 Samvelove Bvqve. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sam. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samvelove Bvqve. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sam. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I Samvelove Bvqve. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I Sam. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. Samvelove Bvqve. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. Sam. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. Sam 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (slv)", () => {
		const samples = [
			"1 Samvelove Bvqve. 1:1",
			"1 Samuel 1:1",
			"1 Sam. 1:1",
			"1 Sam 1:1",
			"1. Samvelove Bvqve. 1:1",
			"1. Samuel 1:1",
			"1. Sam. 1:1",
			"1. Sam 1:1",
			"I Samvelove Bvqve. 1:1",
			"I Samuel 1:1",
			"I Sam. 1:1",
			"I Sam 1:1",
			"I. Samvelove Bvqve. 1:1",
			"I. Samuel 1:1",
			"I. Sam. 1:1",
			"I. Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (slv)", () => {
		assert.equal(p.parse("2 Samvelove Bvqve. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sam. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samvelove Bvqve. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sam. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II Samvelove Bvqve. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II Sam. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Samvelove Bvqve. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Sam. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Sam 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (slv)", () => {
		const samples = [
			"2 Samvelove Bvqve. 1:1",
			"2 Samuel 1:1",
			"2 Sam. 1:1",
			"2 Sam 1:1",
			"2. Samvelove Bvqve. 1:1",
			"2. Samuel 1:1",
			"2. Sam. 1:1",
			"2. Sam 1:1",
			"II Samvelove Bvqve. 1:1",
			"II Samuel 1:1",
			"II Sam. 1:1",
			"II Sam 1:1",
			"II. Samvelove Bvqve. 1:1",
			"II. Samuel 1:1",
			"II. Sam. 1:1",
			"II. Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (slv)", () => {
		assert.equal(p.parse("1 Bvqve Teh Krailev. 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Kralji 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Reg. 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Kr 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Bvqve Teh Krailev. 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Kralji 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Reg. 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Kr 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I Bvqve Teh Krailev. 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I Kralji 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I Reg. 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I Kr 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I. Bvqve Teh Krailev. 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I. Kralji 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I. Reg. 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I. Kr 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (slv)", () => {
		const samples = [
			"1 Bvqve Teh Krailev. 1:1",
			"1 Kralji 1:1",
			"1 Reg. 1:1",
			"1 Kr 1:1",
			"1. Bvqve Teh Krailev. 1:1",
			"1. Kralji 1:1",
			"1. Reg. 1:1",
			"1. Kr 1:1",
			"I Bvqve Teh Krailev. 1:1",
			"I Kralji 1:1",
			"I Reg. 1:1",
			"I Kr 1:1",
			"I. Bvqve Teh Krailev. 1:1",
			"I. Kralji 1:1",
			"I. Reg. 1:1",
			"I. Kr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (slv)", () => {
		assert.equal(p.parse("2 Bvqve Teh Krailev. 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Kralji 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Reg. 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Kr 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Bvqve Teh Krailev. 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Kralji 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Reg. 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Kr 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II Bvqve Teh Krailev. 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II Kralji 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II Reg. 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II Kr 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II. Bvqve Teh Krailev. 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II. Kralji 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II. Reg. 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II. Kr 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (slv)", () => {
		const samples = [
			"2 Bvqve Teh Krailev. 1:1",
			"2 Kralji 1:1",
			"2 Reg. 1:1",
			"2 Kr 1:1",
			"2. Bvqve Teh Krailev. 1:1",
			"2. Kralji 1:1",
			"2. Reg. 1:1",
			"2. Kr 1:1",
			"II Bvqve Teh Krailev. 1:1",
			"II Kralji 1:1",
			"II Reg. 1:1",
			"II Kr 1:1",
			"II. Bvqve Teh Krailev. 1:1",
			"II. Kralji 1:1",
			"II. Reg. 1:1",
			"II. Kr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (slv)", () => {
		assert.equal(p.parse("1 Bvqve Te Hronike. 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Kroniška 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Letopisi 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Par. 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Krn 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Let 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Bvqve Te Hronike. 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Kroniška 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Letopisi 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Par. 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Krn 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Let 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I Bvqve Te Hronike. 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I Kroniška 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I Letopisi 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I Par. 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I Krn 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I Let 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Bvqve Te Hronike. 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Kroniška 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Letopisi 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Par. 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Krn 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Let 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (slv)", () => {
		const samples = [
			"1 Bvqve Te Hronike. 1:1",
			"1 Kroniška 1:1",
			"1 Letopisi 1:1",
			"1 Par. 1:1",
			"1 Krn 1:1",
			"1 Let 1:1",
			"1. Bvqve Te Hronike. 1:1",
			"1. Kroniška 1:1",
			"1. Letopisi 1:1",
			"1. Par. 1:1",
			"1. Krn 1:1",
			"1. Let 1:1",
			"I Bvqve Te Hronike. 1:1",
			"I Kroniška 1:1",
			"I Letopisi 1:1",
			"I Par. 1:1",
			"I Krn 1:1",
			"I Let 1:1",
			"I. Bvqve Te Hronike. 1:1",
			"I. Kroniška 1:1",
			"I. Letopisi 1:1",
			"I. Par. 1:1",
			"I. Krn 1:1",
			"I. Let 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (slv)", () => {
		assert.equal(p.parse("2 Bvqve Te Hronike. 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Kroniška 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Letopisi 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Par. 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Krn 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Let 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Bvqve Te Hronike. 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Kroniška 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Letopisi 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Par. 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Krn 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Let 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Bvqve Te Hronike. 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Kroniška 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Letopisi 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Par. 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Krn 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Let 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Bvqve Te Hronike. 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Kroniška 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Letopisi 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Par. 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Krn 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Let 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (slv)", () => {
		const samples = [
			"2 Bvqve Te Hronike. 1:1",
			"2 Kroniška 1:1",
			"2 Letopisi 1:1",
			"2 Par. 1:1",
			"2 Krn 1:1",
			"2 Let 1:1",
			"2. Bvqve Te Hronike. 1:1",
			"2. Kroniška 1:1",
			"2. Letopisi 1:1",
			"2. Par. 1:1",
			"2. Krn 1:1",
			"2. Let 1:1",
			"II Bvqve Te Hronike. 1:1",
			"II Kroniška 1:1",
			"II Letopisi 1:1",
			"II Par. 1:1",
			"II Krn 1:1",
			"II Let 1:1",
			"II. Bvqve Te Hronike. 1:1",
			"II. Kroniška 1:1",
			"II. Letopisi 1:1",
			"II. Par. 1:1",
			"II. Krn 1:1",
			"II. Let 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (slv)", () => {
		assert.equal(p.parse("Esrave Bvqve. 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Esdr. 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezdra 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezra 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezr 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (slv)", () => {
		const samples = [
			"Esrave Bvqve. 1:1",
			"Esdr. 1:1",
			"Ezdra 1:1",
			"Ezra 1:1",
			"Ezr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (slv)", () => {
		assert.equal(p.parse("Nehemiave Bvqve. 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nehemija 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nehem. 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (slv)", () => {
		const samples = [
			"Nehemiave Bvqve. 1:1",
			"Nehemija 1:1",
			"Nehem. 1:1",
			"Neh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (slv)", () => {
		assert.equal(p.parse("Iobove Bvqve. 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Iob. 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Job 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (slv)", () => {
		const samples = [
			"Iobove Bvqve. 1:1",
			"Iob. 1:1",
			"Job 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (slv)", () => {
		assert.equal(p.parse("Knige žoltárske 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Psalter. 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Psalmi 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Pſal. 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Žolt 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Ps 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Psalm 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (slv)", () => {
		const samples = [
			"Knige žoltárske 1:1",
			"Psalter. 1:1",
			"Psalmi 1:1",
			"Pſal. 1:1",
			"Žolt 1:1",
			"Ps 1:1",
			"Psalm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrAzar (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrAzar (slv)", () => {
		assert.equal(p.parse("Molitev Aſarja 1:1").osis(), "PrAzar.1.1");
	});
	it("should report the position of the whole reference: PrAzar (slv)", () => {
		const samples = [
			"Molitev Aſarja 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (slv)", () => {
		assert.equal(p.parse("Salomonove Pripvvisti. 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Pregovori 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Prov. 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Prg 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (slv)", () => {
		const samples = [
			"Salomonove Pripvvisti. 1:1",
			"Pregovori 1:1",
			"Prov. 1:1",
			"Prg 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (slv)", () => {
		assert.equal(p.parse("Salomonov Predigar. 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Propovednik 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Pridigar 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eccl. 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Prd 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Prp 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (slv)", () => {
		const samples = [
			"Salomonov Predigar. 1:1",
			"Propovednik 1:1",
			"Pridigar 1:1",
			"Eccl. 1:1",
			"Prd 1:1",
			"Prp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book SgThree (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: SgThree (slv)", () => {
		assert.equal(p.parse("Peissen Teh Treh Mosh 1:1").osis(), "SgThree.1.1");
	});
	it("should report the position of the whole reference: SgThree (slv)", () => {
		const samples = [
			"Peissen Teh Treh Mosh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (slv)", () => {
		assert.equal(p.parse("Salomonove Vissoke Peisni. 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Visoka pesem 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Cant. 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Vp 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (slv)", () => {
		const samples = [
			"Salomonove Vissoke Peisni. 1:1",
			"Visoka pesem 1:1",
			"Cant. 1:1",
			"Vp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (slv)", () => {
		assert.equal(p.parse("Ieremias Prerok. 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jeremija 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Ierem. 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (slv)", () => {
		const samples = [
			"Ieremias Prerok. 1:1",
			"Jeremija 1:1",
			"Ierem. 1:1",
			"Jer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (slv)", () => {
		assert.equal(p.parse("Ezekiel Prerok. 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezekijel 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezekiel 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezech. 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezk 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (slv)", () => {
		const samples = [
			"Ezekiel Prerok. 1:1",
			"Ezekijel 1:1",
			"Ezekiel 1:1",
			"Ezech. 1:1",
			"Ezk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (slv)", () => {
		assert.equal(p.parse("Oseas Prerok. 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Oſee. 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Ozea 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Ozej 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Oz 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (slv)", () => {
		const samples = [
			"Oseas Prerok. 1:1",
			"Oſee. 1:1",
			"Ozea 1:1",
			"Ozej 1:1",
			"Oz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (slv)", () => {
		assert.equal(p.parse("Ioel Prerok. 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Ioel. 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Joel 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Jl 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (slv)", () => {
		const samples = [
			"Ioel Prerok. 1:1",
			"Ioel. 1:1",
			"Joel 1:1",
			"Jl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (slv)", () => {
		assert.equal(p.parse("Amos Prerok. 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amos. 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amos 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Am 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (slv)", () => {
		const samples = [
			"Amos Prerok. 1:1",
			"Amos. 1:1",
			"Amos 1:1",
			"Am 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (slv)", () => {
		assert.equal(p.parse("Obadia Prerok. 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obadija 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Abdija 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Abd. 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Abd 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obd 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (slv)", () => {
		const samples = [
			"Obadia Prerok. 1:1",
			"Obadija 1:1",
			"Abdija 1:1",
			"Abd. 1:1",
			"Abd 1:1",
			"Obd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (slv)", () => {
		assert.equal(p.parse("Ionas Prerok. 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Iona. 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jona 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jon 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (slv)", () => {
		const samples = [
			"Ionas Prerok. 1:1",
			"Iona. 1:1",
			"Jona 1:1",
			"Jon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (slv)", () => {
		assert.equal(p.parse("Miha Prerok. 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mich. 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mihej 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Miha 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mih 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (slv)", () => {
		const samples = [
			"Miha Prerok. 1:1",
			"Mich. 1:1",
			"Mihej 1:1",
			"Miha 1:1",
			"Mih 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (slv)", () => {
		assert.equal(p.parse("Nahvm Prerok. 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nach. 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nahum 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (slv)", () => {
		const samples = [
			"Nahvm Prerok. 1:1",
			"Nach. 1:1",
			"Nahum 1:1",
			"Nah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (slv)", () => {
		assert.equal(p.parse("Habakvk Prerok. 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Habakuk 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab. 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (slv)", () => {
		const samples = [
			"Habakvk Prerok. 1:1",
			"Habakuk 1:1",
			"Hab. 1:1",
			"Hab 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (slv)", () => {
		assert.equal(p.parse("Zeffania Prerok. 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sofonija 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zefanija 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Soph. 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sof 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zef 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (slv)", () => {
		const samples = [
			"Zeffania Prerok. 1:1",
			"Sofonija 1:1",
			"Zefanija 1:1",
			"Soph. 1:1",
			"Sof 1:1",
			"Zef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (slv)", () => {
		assert.equal(p.parse("Haggai Prerok. 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hagaj 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Agej 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Agg. 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Ag 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (slv)", () => {
		const samples = [
			"Haggai Prerok. 1:1",
			"Hagaj 1:1",
			"Agej 1:1",
			"Agg. 1:1",
			"Hag 1:1",
			"Ag 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (slv)", () => {
		assert.equal(p.parse("Saharia Prerok. 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zaharija 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zach. 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zah 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (slv)", () => {
		const samples = [
			"Saharia Prerok. 1:1",
			"Zaharija 1:1",
			"Zach. 1:1",
			"Zah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (slv)", () => {
		assert.equal(p.parse("Maleahi Prerok. 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Malahija 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal. 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (slv)", () => {
		const samples = [
			"Maleahi Prerok. 1:1",
			"Malahija 1:1",
			"Mal. 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (slv)", () => {
		assert.equal(p.parse("S. Mattevsha Evangeli. 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Sv. Matevž 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matth. 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mátaj 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matej 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mát 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mt 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (slv)", () => {
		const samples = [
			"S. Mattevsha Evangeli. 1:1",
			"Sv. Matevž 1:1",
			"Matth. 1:1",
			"Mátaj 1:1",
			"Matej 1:1",
			"Mát 1:1",
			"Mt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (slv)", () => {
		assert.equal(p.parse("S. Marka Evangeli. 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Sv. Marko 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Marc. 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Marko 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mr 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (slv)", () => {
		const samples = [
			"S. Marka Evangeli. 1:1",
			"Sv. Marko 1:1",
			"Marc. 1:1",
			"Marko 1:1",
			"Mark 1:1",
			"Mr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (slv)", () => {
		assert.equal(p.parse("S. Lvkesha Evangeli. 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Sv. Lukež 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lükáč 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luc. 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lük 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (slv)", () => {
		const samples = [
			"S. Lvkesha Evangeli. 1:1",
			"Sv. Lukež 1:1",
			"Lükáč 1:1",
			"Luc. 1:1",
			"Luka 1:1",
			"Lük 1:1",
			"Lk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (slv)", () => {
		assert.equal(p.parse("S. Ioannesa I. Lyst. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Ioan. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Janez 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Jánoš 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Jan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Jn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Ioan. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Janez 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jánoš 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Ioan. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Janez 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Jánoš 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Jan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Jn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Ioan. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Janez 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Jánoš 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Jan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Jn 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (slv)", () => {
		const samples = [
			"S. Ioannesa I. Lyst. 1:1",
			"1 Ioan. 1:1",
			"1 Janez 1:1",
			"1 Jánoš 1:1",
			"1 Jan 1:1",
			"1 Jn 1:1",
			"1. Ioan. 1:1",
			"1. Janez 1:1",
			"1. Jánoš 1:1",
			"1. Jan 1:1",
			"1. Jn 1:1",
			"I Ioan. 1:1",
			"I Janez 1:1",
			"I Jánoš 1:1",
			"I Jan 1:1",
			"I Jn 1:1",
			"I. Ioan. 1:1",
			"I. Janez 1:1",
			"I. Jánoš 1:1",
			"I. Jan 1:1",
			"I. Jn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (slv)", () => {
		assert.equal(p.parse("S. Ioannesa II. Lyst. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Ioan. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Janez 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Jánoš 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Jan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Jn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Ioan. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Janez 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jánoš 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Ioan. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Janez 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Jánoš 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Jan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Jn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Ioan. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Janez 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Jánoš 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Jan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Jn 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (slv)", () => {
		const samples = [
			"S. Ioannesa II. Lyst. 1:1",
			"2 Ioan. 1:1",
			"2 Janez 1:1",
			"2 Jánoš 1:1",
			"2 Jan 1:1",
			"2 Jn 1:1",
			"2. Ioan. 1:1",
			"2. Janez 1:1",
			"2. Jánoš 1:1",
			"2. Jan 1:1",
			"2. Jn 1:1",
			"II Ioan. 1:1",
			"II Janez 1:1",
			"II Jánoš 1:1",
			"II Jan 1:1",
			"II Jn 1:1",
			"II. Ioan. 1:1",
			"II. Janez 1:1",
			"II. Jánoš 1:1",
			"II. Jan 1:1",
			"II. Jn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (slv)", () => {
		assert.equal(p.parse("S. Ioannesa III. Lyst. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III Janez 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III Jánoš 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Ioan. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Janez 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Janez 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Jan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Jn 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (slv)", () => {
		const samples = [
			"S. Ioannesa III. Lyst. 1:1",
			"III Janez 1:1",
			"III Jánoš 1:1",
			"3. Ioan. 1:1",
			"3. Janez 1:1",
			"3 Janez 1:1",
			"3 Jan 1:1",
			"3 Jn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (slv)", () => {
		assert.equal(p.parse("S. Ioannesa Evangeli. 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Sv. Janez 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Ioan. 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Janez 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jánoš 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Ján 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jn 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (slv)", () => {
		const samples = [
			"S. Ioannesa Evangeli. 1:1",
			"Sv. Janez 1:1",
			"Ioan. 1:1",
			"Janez 1:1",
			"Jánoš 1:1",
			"Ján 1:1",
			"Jn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (slv)", () => {
		assert.equal(p.parse("Dianie Teh Apostolov. 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Apostolska dela 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Dejanja 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Djánje 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Act. 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Dján 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Apd 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (slv)", () => {
		const samples = [
			"Dianie Teh Apostolov. 1:1",
			"Apostolska dela 1:1",
			"Dejanja 1:1",
			"Djánje 1:1",
			"Act. 1:1",
			"Dján 1:1",
			"Apd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (slv)", () => {
		assert.equal(p.parse("S. Pavla Lyst Na Rimlane. 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("K Rimláncom 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rimljanom 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom. 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rim 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (slv)", () => {
		const samples = [
			"S. Pavla Lyst Na Rimlane. 1:1",
			"K Rimláncom 1:1",
			"Rimljanom 1:1",
			"Rom. 1:1",
			"Rim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (slv)", () => {
		assert.equal(p.parse("1 Korinčanom 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Cor. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korinčanom 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Cor. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Korinčanom 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Cor. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Korinčanom 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Cor. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("S. Pavla I. Lyst Na Korinterie. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("K Korintušáncom I 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (slv)", () => {
		const samples = [
			"1 Korinčanom 1:1",
			"1 Cor. 1:1",
			"1 Kor 1:1",
			"1. Korinčanom 1:1",
			"1. Cor. 1:1",
			"1. Kor 1:1",
			"I Korinčanom 1:1",
			"I Cor. 1:1",
			"I Kor 1:1",
			"I. Korinčanom 1:1",
			"I. Cor. 1:1",
			"I. Kor 1:1",
			"S. Pavla I. Lyst Na Korinterie. 1:1",
			"K Korintušáncom I 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (slv)", () => {
		assert.equal(p.parse("2 Korinčanom 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Cor. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korinčanom 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Cor. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Korinčanom 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Cor. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Korinčanom 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Cor. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("S. Pavla II. Lyst Na Korinterie. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("K Korintušáncom II 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (slv)", () => {
		const samples = [
			"2 Korinčanom 1:1",
			"2 Cor. 1:1",
			"2 Kor 1:1",
			"2. Korinčanom 1:1",
			"2. Cor. 1:1",
			"2. Kor 1:1",
			"II Korinčanom 1:1",
			"II Cor. 1:1",
			"II Kor 1:1",
			"II. Korinčanom 1:1",
			"II. Cor. 1:1",
			"II. Kor 1:1",
			"S. Pavla II. Lyst Na Korinterie. 1:1",
			"K Korintušáncom II 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (slv)", () => {
		assert.equal(p.parse("S. Pavla Lyst Na Kolosserie. 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("K Kološšáncom 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kološanom 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Coloß. 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (slv)", () => {
		const samples = [
			"S. Pavla Lyst Na Kolosserie. 1:1",
			"K Kološšáncom 1:1",
			"Kološanom 1:1",
			"Coloß. 1:1",
			"Kol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (slv)", () => {
		assert.equal(p.parse("S. Pavla Lyst Na Galaterie. 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("K Galatáncom 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Galačanom 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Galatom 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal. 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (slv)", () => {
		const samples = [
			"S. Pavla Lyst Na Galaterie. 1:1",
			"K Galatáncom 1:1",
			"Galačanom 1:1",
			"Galatom 1:1",
			"Gal. 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (slv)", () => {
		assert.equal(p.parse("S. Pavla Lyst Na Epheserie. 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("K Efezáncom 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efežanom 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Eph. 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ef 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (slv)", () => {
		const samples = [
			"S. Pavla Lyst Na Epheserie. 1:1",
			"K Efezáncom 1:1",
			"Efežanom 1:1",
			"Eph. 1:1",
			"Ef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (slv)", () => {
		assert.equal(p.parse("S. Pavla Lyst Na Philipperie. 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("K Filippéncom 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filipljanom 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Philipp. 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fil 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Flp 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (slv)", () => {
		const samples = [
			"S. Pavla Lyst Na Philipperie. 1:1",
			"K Filippéncom 1:1",
			"Filipljanom 1:1",
			"Philipp. 1:1",
			"Fil 1:1",
			"Flp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (slv)", () => {
		assert.equal(p.parse("1 Tesaloničanom 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Theß. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesaloničanom 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Theß. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Tesaloničanom 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Theß. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Tes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Tesaloničanom 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Theß. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Tes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("S. Pavla I. Lyst Na Tessaloniherie. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("K Tessaloničáncom I 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (slv)", () => {
		const samples = [
			"1 Tesaloničanom 1:1",
			"1 Theß. 1:1",
			"1 Tes 1:1",
			"1. Tesaloničanom 1:1",
			"1. Theß. 1:1",
			"1. Tes 1:1",
			"I Tesaloničanom 1:1",
			"I Theß. 1:1",
			"I Tes 1:1",
			"I. Tesaloničanom 1:1",
			"I. Theß. 1:1",
			"I. Tes 1:1",
			"S. Pavla I. Lyst Na Tessaloniherie. 1:1",
			"K Tessaloničáncom I 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (slv)", () => {
		assert.equal(p.parse("2 Tesaloničanom 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Theß. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesaloničanom 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Theß. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Tesaloničanom 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Theß. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Tes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Tesaloničanom 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Theß. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Tes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("S. Pavla II. Lyst Na Tessaloniherie. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("K Tessaloničáncom II 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (slv)", () => {
		const samples = [
			"2 Tesaloničanom 1:1",
			"2 Theß. 1:1",
			"2 Tes 1:1",
			"2. Tesaloničanom 1:1",
			"2. Theß. 1:1",
			"2. Tes 1:1",
			"II Tesaloničanom 1:1",
			"II Theß. 1:1",
			"II Tes 1:1",
			"II. Tesaloničanom 1:1",
			"II. Theß. 1:1",
			"II. Tes 1:1",
			"S. Pavla II. Lyst Na Tessaloniherie. 1:1",
			"K Tessaloničáncom II 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (slv)", () => {
		assert.equal(p.parse("1 Timoteju 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timoth. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoteju 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoth. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Timoteju 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Timoth. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Timoteju 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Timoth. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("S. Pavla I. Lyst Na Timotea. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("K Timoteuši I 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (slv)", () => {
		const samples = [
			"1 Timoteju 1:1",
			"1 Timoth. 1:1",
			"1 Tim 1:1",
			"1. Timoteju 1:1",
			"1. Timoth. 1:1",
			"1. Tim 1:1",
			"I Timoteju 1:1",
			"I Timoth. 1:1",
			"I Tim 1:1",
			"I. Timoteju 1:1",
			"I. Timoth. 1:1",
			"I. Tim 1:1",
			"S. Pavla I. Lyst Na Timotea. 1:1",
			"K Timoteuši I 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (slv)", () => {
		assert.equal(p.parse("2 Timoteju 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timoth. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoteju 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoth. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Timoteju 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Timoth. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Timoteju 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Timoth. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("S. Pavla II. Lyst Na Timotea. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("K Timoteuši II 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (slv)", () => {
		const samples = [
			"2 Timoteju 1:1",
			"2 Timoth. 1:1",
			"2 Tim 1:1",
			"2. Timoteju 1:1",
			"2. Timoth. 1:1",
			"2. Tim 1:1",
			"II Timoteju 1:1",
			"II Timoth. 1:1",
			"II Tim 1:1",
			"II. Timoteju 1:1",
			"II. Timoth. 1:1",
			"II. Tim 1:1",
			"S. Pavla II. Lyst Na Timotea. 1:1",
			"K Timoteuši II 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (slv)", () => {
		assert.equal(p.parse("S. Pavla Lyst Na Tita. 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("K Tituši 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit. 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Titu 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (slv)", () => {
		const samples = [
			"S. Pavla Lyst Na Tita. 1:1",
			"K Tituši 1:1",
			"Tit. 1:1",
			"Titu 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (slv)", () => {
		assert.equal(p.parse("S. Pavla Lyst Na Philemona. 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("K Filemoni 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filemonu 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Philem. 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filem 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Flm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (slv)", () => {
		const samples = [
			"S. Pavla Lyst Na Philemona. 1:1",
			"K Filemoni 1:1",
			"Filemonu 1:1",
			"Philem. 1:1",
			"Filem 1:1",
			"Flm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (slv)", () => {
		assert.equal(p.parse("Lyst Na Ebreerie. 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hebrejcem 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("K Židovom 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb. 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Žid 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (slv)", () => {
		const samples = [
			"Lyst Na Ebreerie. 1:1",
			"Hebrejcem 1:1",
			"K Židovom 1:1",
			"Heb. 1:1",
			"Heb 1:1",
			"Žid 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (slv)", () => {
		assert.equal(p.parse("S. Iacoba Lyst. 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Iacob. 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jakob 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jakub 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jak 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (slv)", () => {
		const samples = [
			"S. Iacoba Lyst. 1:1",
			"Iacob. 1:1",
			"Jakob 1:1",
			"Jakub 1:1",
			"Jak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (slv)", () => {
		assert.equal(p.parse("1 Peter 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pet. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pt 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Peter 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pet. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pt 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Peter 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Pet. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Pt 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Peter 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Pet. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Pt 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("S. Petra I. Lyst. 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (slv)", () => {
		const samples = [
			"1 Peter 1:1",
			"1 Pet. 1:1",
			"1 Pet 1:1",
			"1 Pt 1:1",
			"1. Peter 1:1",
			"1. Pet. 1:1",
			"1. Pet 1:1",
			"1. Pt 1:1",
			"I Peter 1:1",
			"I Pet. 1:1",
			"I Pet 1:1",
			"I Pt 1:1",
			"I. Peter 1:1",
			"I. Pet. 1:1",
			"I. Pet 1:1",
			"I. Pt 1:1",
			"S. Petra I. Lyst. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (slv)", () => {
		assert.equal(p.parse("2 Peter 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pet. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pt 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Peter 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pet. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pt 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Peter 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Pet. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Pt 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Peter 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Pet. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Pt 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("S. Petra II. Lyst. 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (slv)", () => {
		const samples = [
			"2 Peter 1:1",
			"2 Pet. 1:1",
			"2 Pet 1:1",
			"2 Pt 1:1",
			"2. Peter 1:1",
			"2. Pet. 1:1",
			"2. Pet 1:1",
			"2. Pt 1:1",
			"II Peter 1:1",
			"II Pet. 1:1",
			"II Pet 1:1",
			"II Pt 1:1",
			"II. Peter 1:1",
			"II. Pet. 1:1",
			"II. Pet 1:1",
			"II. Pt 1:1",
			"S. Petra II. Lyst. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (slv)", () => {
		assert.equal(p.parse("S. Ivdesha Lyst. 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Iudae. 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Júdaš 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Juda 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jud 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Júd 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (slv)", () => {
		const samples = [
			"S. Ivdesha Lyst. 1:1",
			"Iudae. 1:1",
			"Júdaš 1:1",
			"Juda 1:1",
			"Jud 1:1",
			"Júd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (slv)", () => {
		assert.equal(p.parse("Tobieve Bvqve. 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tobija 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tobit 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tob. 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tob 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (slv)", () => {
		const samples = [
			"Tobieve Bvqve. 1:1",
			"Tobija 1:1",
			"Tobit 1:1",
			"Tob. 1:1",
			"Tob 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (slv)", () => {
		assert.equal(p.parse("Ivditine Bvqve. 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Iudith. 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Judita 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Jdt 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (slv)", () => {
		const samples = [
			"Ivditine Bvqve. 1:1",
			"Iudith. 1:1",
			"Judita 1:1",
			"Jdt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (slv)", () => {
		assert.equal(p.parse("Barvh Prerok. 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Baruch. 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Baruh 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Bar 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (slv)", () => {
		const samples = [
			"Barvh Prerok. 1:1",
			"Baruch. 1:1",
			"Baruh 1:1",
			"Bar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sus (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sus (slv)", () => {
		assert.equal(p.parse("Istoria Od Svsanne Inv Daniela. 1:1").osis(), "Sus.1.1");
		assert.equal(p.parse("Sus. 1:1").osis(), "Sus.1.1");
	});
	it("should report the position of the whole reference: Sus (slv)", () => {
		const samples = [
			"Istoria Od Svsanne Inv Daniela. 1:1",
			"Sus. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (slv)", () => {
		assert.equal(p.parse("1 Bvqve Teh Machabeeriev. 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Makabejci 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Mach. 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Mkb 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Bvqve Teh Machabeeriev. 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Makabejci 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Mach. 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Mkb 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I Bvqve Teh Machabeeriev. 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I Makabejci 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I Mach. 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I Mkb 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I. Bvqve Teh Machabeeriev. 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I. Makabejci 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I. Mach. 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I. Mkb 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (slv)", () => {
		const samples = [
			"1 Bvqve Teh Machabeeriev. 1:1",
			"1 Makabejci 1:1",
			"1 Mach. 1:1",
			"1 Mkb 1:1",
			"1. Bvqve Teh Machabeeriev. 1:1",
			"1. Makabejci 1:1",
			"1. Mach. 1:1",
			"1. Mkb 1:1",
			"I Bvqve Teh Machabeeriev. 1:1",
			"I Makabejci 1:1",
			"I Mach. 1:1",
			"I Mkb 1:1",
			"I. Bvqve Teh Machabeeriev. 1:1",
			"I. Makabejci 1:1",
			"I. Mach. 1:1",
			"I. Mkb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (slv)", () => {
		assert.equal(p.parse("2 Bvqve Teh Machabeeriev. 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Makabejci 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Mach. 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Mkb 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Bvqve Teh Machabeeriev. 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Makabejci 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Mach. 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Mkb 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II Bvqve Teh Machabeeriev. 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II Makabejci 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II Mach. 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II Mkb 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II. Bvqve Teh Machabeeriev. 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II. Makabejci 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II. Mach. 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II. Mkb 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (slv)", () => {
		const samples = [
			"2 Bvqve Teh Machabeeriev. 1:1",
			"2 Makabejci 1:1",
			"2 Mach. 1:1",
			"2 Mkb 1:1",
			"2. Bvqve Teh Machabeeriev. 1:1",
			"2. Makabejci 1:1",
			"2. Mach. 1:1",
			"2. Mkb 1:1",
			"II Bvqve Teh Machabeeriev. 1:1",
			"II Makabejci 1:1",
			"II Mach. 1:1",
			"II Mkb 1:1",
			"II. Bvqve Teh Machabeeriev. 1:1",
			"II. Makabejci 1:1",
			"II. Mach. 1:1",
			"II. Mkb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (slv)", () => {
		assert.equal(p.parse("Daniel Prerok. 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Danijel 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Daniel 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan. 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (slv)", () => {
		const samples = [
			"Daniel Prerok. 1:1",
			"Danijel 1:1",
			"Daniel 1:1",
			"Dan. 1:1",
			"Dan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book GkEsth (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (slv)", () => {
		assert.equal(p.parse("Estera (2. del) 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("Estera (grška) 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("EstD 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("EstG 1:1").osis(), "GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (slv)", () => {
		const samples = [
			"Estera (2. del) 1:1",
			"Estera (grška) 1:1",
			"EstD 1:1",
			"EstG 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (slv)", () => {
		assert.equal(p.parse("Esterine Bvqve. 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Eſter. 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Estera 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Est 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (slv)", () => {
		const samples = [
			"Esterine Bvqve. 1:1",
			"Eſter. 1:1",
			"Estera 1:1",
			"Est 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle titles (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle titles (slv)", () => {
		assert.equal(p.parse("Ps 3 title, 4:2, 5:title").osis(), "Ps.3.1,Ps.4.2,Ps.5.1");
	});
});
describe("Parser helper should handle book ranges (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (slv)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("S. Ioannesa I. Lyst. - S. Ioannesa III. Lyst.").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("S. Ioannesa I. Lyst. – S. Ioannesa III. Lyst.").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("S. Ioannesa I. Lyst. — S. Ioannesa III. Lyst.").osis(), "1John.1-3John.1");
	});
});
describe("Custom tests (slv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should not read a title as a book number", () => {
		assert.equal(p.parse("S. Janez 1:1").osis(), "John.1.1");
	});
});
