import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/mas.js";

describe("Localized book Gen (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (mas)", () => {
		assert.equal(p.parse("Enkiterunoto 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Enk 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (mas)", () => {
		const samples = [
			"Enkiterunoto 1:1",
			"Enk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (mas)", () => {
		assert.equal(p.parse("Enaidurra 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Ena 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (mas)", () => {
		const samples = [
			"Enaidurra 1:1",
			"Ena 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (mas)", () => {
		assert.equal(p.parse("Ilawi 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Ilaw 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (mas)", () => {
		const samples = [
			"Ilawi 1:1",
			"Ilaw 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (mas)", () => {
		assert.equal(p.parse("Enkikena 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Enki 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (mas)", () => {
		const samples = [
			"Enkikena 1:1",
			"Enki 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (mas)", () => {
		assert.equal(p.parse("Sirak 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (mas)", () => {
		const samples = [
			"Sirak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (mas)", () => {
		assert.equal(p.parse("Eng'eno nagut e Solomon 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Eng'e 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (mas)", () => {
		const samples = [
			"Eng'eno nagut e Solomon 1:1",
			"Eng'e 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (mas)", () => {
		assert.equal(p.parse("Nkishirat 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Nkish 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (mas)", () => {
		const samples = [
			"Nkishirat 1:1",
			"Nkish 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (mas)", () => {
		assert.equal(p.parse("Embolunoto 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Emb 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (mas)", () => {
		const samples = [
			"Embolunoto 1:1",
			"Emb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (mas)", () => {
		assert.equal(p.parse("Enkigilata oo Nkitanapat 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Enkig 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (mas)", () => {
		const samples = [
			"Enkigilata oo Nkitanapat 1:1",
			"Enkig 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (mas)", () => {
		assert.equal(p.parse("Yoshua 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Yosh 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (mas)", () => {
		const samples = [
			"Yoshua 1:1",
			"Yosh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (mas)", () => {
		assert.equal(p.parse("Ilarishak 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Ilari 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (mas)", () => {
		const samples = [
			"Ilarishak 1:1",
			"Ilari 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (mas)", () => {
		assert.equal(p.parse("Rusi 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Ru 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (mas)", () => {
		const samples = [
			"Rusi 1:1",
			"Ru 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (mas)", () => {
		assert.equal(p.parse("Isaya 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isa 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (mas)", () => {
		const samples = [
			"Isaya 1:1",
			"Isa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (mas)", () => {
		assert.equal(p.parse("1 Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. Sam 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (mas)", () => {
		const samples = [
			"1 Samuel 1:1",
			"1 Sam 1:1",
			"1. Samuel 1:1",
			"1. Sam 1:1",
			"I. Samuel 1:1",
			"I. Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (mas)", () => {
		assert.equal(p.parse("2 Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Sam 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (mas)", () => {
		const samples = [
			"2 Samuel 1:1",
			"2 Sam 1:1",
			"2. Samuel 1:1",
			"2. Sam 1:1",
			"II. Samuel 1:1",
			"II. Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (mas)", () => {
		assert.equal(p.parse("1 Ilaiguanak 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Illaig 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Ilai 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Ilaiguanak 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Illaig 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Ilai 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I. Ilaiguanak 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I. Illaig 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I. Ilai 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (mas)", () => {
		const samples = [
			"1 Ilaiguanak 1:1",
			"1 Illaig 1:1",
			"1 Ilai 1:1",
			"1. Ilaiguanak 1:1",
			"1. Illaig 1:1",
			"1. Ilai 1:1",
			"I. Ilaiguanak 1:1",
			"I. Illaig 1:1",
			"I. Ilai 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (mas)", () => {
		assert.equal(p.parse("2 Ilaiguanak 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Illaig 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Ilai 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Ilaiguanak 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Illaig 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Ilai 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II. Ilaiguanak 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II. Illaig 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II. Ilai 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (mas)", () => {
		const samples = [
			"2 Ilaiguanak 1:1",
			"2 Illaig 1:1",
			"2 Ilai 1:1",
			"2. Ilaiguanak 1:1",
			"2. Illaig 1:1",
			"2. Ilai 1:1",
			"II. Ilaiguanak 1:1",
			"II. Illaig 1:1",
			"II. Ilai 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (mas)", () => {
		assert.equal(p.parse("1 Interpen 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Intepen 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Int 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Interpen 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Intepen 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Int 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Interpen 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Intepen 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Int 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (mas)", () => {
		const samples = [
			"1 Interpen 1:1",
			"1 Intepen 1:1",
			"1 Int 1:1",
			"1. Interpen 1:1",
			"1. Intepen 1:1",
			"1. Int 1:1",
			"I. Interpen 1:1",
			"I. Intepen 1:1",
			"I. Int 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (mas)", () => {
		assert.equal(p.parse("2 Intepen 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Int 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Intepen 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Int 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Intepen 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Int 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (mas)", () => {
		const samples = [
			"2 Intepen 1:1",
			"2 Int 1:1",
			"2. Intepen 1:1",
			"2. Int 1:1",
			"II. Intepen 1:1",
			"II. Int 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (mas)", () => {
		assert.equal(p.parse("Esra 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Esr 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (mas)", () => {
		const samples = [
			"Esra 1:1",
			"Esr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (mas)", () => {
		assert.equal(p.parse("Nehemia 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (mas)", () => {
		const samples = [
			"Nehemia 1:1",
			"Neh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (mas)", () => {
		assert.equal(p.parse("Est 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (mas)", () => {
		const samples = [
			"Est 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (mas)", () => {
		assert.equal(p.parse("Yoab 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Yoa 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (mas)", () => {
		const samples = [
			"Yoab 1:1",
			"Yoa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (mas)", () => {
		assert.equal(p.parse("Olkerempe le Nkai 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Olke 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Olk 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (mas)", () => {
		const samples = [
			"Olkerempe le Nkai 1:1",
			"Olke 1:1",
			"Olk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (mas)", () => {
		assert.equal(p.parse("Ndung'eta e Rashe 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Ndung 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (mas)", () => {
		const samples = [
			"Ndung'eta e Rashe 1:1",
			"Ndung 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (mas)", () => {
		assert.equal(p.parse("Olaikooni 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Olaik 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (mas)", () => {
		const samples = [
			"Olaikooni 1:1",
			"Olaik 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (mas)", () => {
		assert.equal(p.parse("Osinkolio le Solomon 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Osink 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (mas)", () => {
		const samples = [
			"Osinkolio le Solomon 1:1",
			"Osink 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (mas)", () => {
		assert.equal(p.parse("Yeremia 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Yer 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (mas)", () => {
		const samples = [
			"Yeremia 1:1",
			"Yer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (mas)", () => {
		assert.equal(p.parse("Esekiel 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Esek 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (mas)", () => {
		const samples = [
			"Esekiel 1:1",
			"Esek 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (mas)", () => {
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (mas)", () => {
		const samples = [
			"Dan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (mas)", () => {
		assert.equal(p.parse("Hosea 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (mas)", () => {
		const samples = [
			"Hosea 1:1",
			"Hos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (mas)", () => {
		assert.equal(p.parse("Yoel 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Yoe 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (mas)", () => {
		const samples = [
			"Yoel 1:1",
			"Yoe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (mas)", () => {
		assert.equal(p.parse("Amos 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amo 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (mas)", () => {
		const samples = [
			"Amos 1:1",
			"Amo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (mas)", () => {
		assert.equal(p.parse("Obadia 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obad 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (mas)", () => {
		const samples = [
			"Obadia 1:1",
			"Obad 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (mas)", () => {
		assert.equal(p.parse("Yona 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Yon 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (mas)", () => {
		const samples = [
			"Yona 1:1",
			"Yon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (mas)", () => {
		assert.equal(p.parse("Mika 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("MiK 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (mas)", () => {
		const samples = [
			"Mika 1:1",
			"MiK 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (mas)", () => {
		assert.equal(p.parse("Nahum 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (mas)", () => {
		const samples = [
			"Nahum 1:1",
			"Nah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (mas)", () => {
		assert.equal(p.parse("Habakuki 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Habakuk 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Haba 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (mas)", () => {
		const samples = [
			"Habakuki 1:1",
			"Habakuk 1:1",
			"Haba 1:1",
			"Hab 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (mas)", () => {
		assert.equal(p.parse("Sefania 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sefa 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sef 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (mas)", () => {
		const samples = [
			"Sefania 1:1",
			"Sefa 1:1",
			"Sef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (mas)", () => {
		assert.equal(p.parse("Hagai 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (mas)", () => {
		const samples = [
			"Hagai 1:1",
			"Hag 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (mas)", () => {
		assert.equal(p.parse("Sakaria 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Saka 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Sak 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (mas)", () => {
		const samples = [
			"Sakaria 1:1",
			"Saka 1:1",
			"Sak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (mas)", () => {
		assert.equal(p.parse("Malaki 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mala 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (mas)", () => {
		const samples = [
			"Malaki 1:1",
			"Mala 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (mas)", () => {
		assert.equal(p.parse("Matayos 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matayo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (mas)", () => {
		const samples = [
			"Matayos 1:1",
			"Matayo 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (mas)", () => {
		assert.equal(p.parse("Markos 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Marko 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mk 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (mas)", () => {
		const samples = [
			"Markos 1:1",
			"Marko 1:1",
			"Mk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (mas)", () => {
		assert.equal(p.parse("Lukas 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (mas)", () => {
		const samples = [
			"Lukas 1:1",
			"Luka 1:1",
			"Lk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (mas)", () => {
		assert.equal(p.parse("Empalai E Uni E Yohana 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III. Yohanes 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yohana 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yhn 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (mas)", () => {
		const samples = [
			"Empalai E Uni E Yohana 1:1",
			"III. Yohanes 1:1",
			"3 Yohana 1:1",
			"3 Yhn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (mas)", () => {
		assert.equal(p.parse("1 Yohanes 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yohana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yhn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yohanes 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yohana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yhn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Yohanes 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Yohana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Yhn 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (mas)", () => {
		const samples = [
			"1 Yohanes 1:1",
			"1 Yohana 1:1",
			"1 Yhn 1:1",
			"1. Yohanes 1:1",
			"1. Yohana 1:1",
			"1. Yhn 1:1",
			"I. Yohanes 1:1",
			"I. Yohana 1:1",
			"I. Yhn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (mas)", () => {
		assert.equal(p.parse("2 Yohanes 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yohana 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yhn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yohanes 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yohana 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yhn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Yohanes 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Yohana 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Yhn 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (mas)", () => {
		const samples = [
			"2 Yohanes 1:1",
			"2 Yohana 1:1",
			"2 Yhn 1:1",
			"2. Yohanes 1:1",
			"2. Yohana 1:1",
			"2. Yhn 1:1",
			"II. Yohanes 1:1",
			"II. Yohana 1:1",
			"II. Yhn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (mas)", () => {
		assert.equal(p.parse("Yohanes 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yohana 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yhn 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (mas)", () => {
		const samples = [
			"Yohanes 1:1",
			"Yohana 1:1",
			"Yhn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (mas)", () => {
		assert.equal(p.parse("Nkitobirat 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Iasat 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Iat 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (mas)", () => {
		const samples = [
			"Nkitobirat 1:1",
			"Iasat 1:1",
			"Iat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (mas)", () => {
		assert.equal(p.parse("Romayoi 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("iRoma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Irm 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (mas)", () => {
		const samples = [
			"Romayoi 1:1",
			"iRoma 1:1",
			"Irm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (mas)", () => {
		assert.equal(p.parse("1 Ilkorintioi 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Ilkorintio 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Ilkorinto 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Ilkor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Ilkorintioi 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Ilkorintio 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Ilkorinto 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Ilkor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Ilkorintioi 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Ilkorintio 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Ilkorinto 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Ilkor 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (mas)", () => {
		const samples = [
			"1 Ilkorintioi 1:1",
			"1 Ilkorintio 1:1",
			"1 Ilkorinto 1:1",
			"1 Ilkor 1:1",
			"1. Ilkorintioi 1:1",
			"1. Ilkorintio 1:1",
			"1. Ilkorinto 1:1",
			"1. Ilkor 1:1",
			"I. Ilkorintioi 1:1",
			"I. Ilkorintio 1:1",
			"I. Ilkorinto 1:1",
			"I. Ilkor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (mas)", () => {
		assert.equal(p.parse("2 Ilkorintioi 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Ilkorintio 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Ilkorinto 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Ilkor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Ilkorintioi 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Ilkorintio 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Ilkorinto 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Ilkor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Ilkorintioi 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Ilkorintio 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Ilkorinto 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Ilkor 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (mas)", () => {
		const samples = [
			"2 Ilkorintioi 1:1",
			"2 Ilkorintio 1:1",
			"2 Ilkorinto 1:1",
			"2 Ilkor 1:1",
			"2. Ilkorintioi 1:1",
			"2. Ilkorintio 1:1",
			"2. Ilkorinto 1:1",
			"2. Ilkor 1:1",
			"II. Ilkorintioi 1:1",
			"II. Ilkorintio 1:1",
			"II. Ilkorinto 1:1",
			"II. Ilkor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (mas)", () => {
		assert.equal(p.parse("Ilkolosai 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Ilkol 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (mas)", () => {
		const samples = [
			"Ilkolosai 1:1",
			"Ilkol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (mas)", () => {
		assert.equal(p.parse("Ilgalatai 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Ilgalatia 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Ilg 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (mas)", () => {
		const samples = [
			"Ilgalatai 1:1",
			"Ilgalatia 1:1",
			"Ilg 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (mas)", () => {
		assert.equal(p.parse("Ile Efeso 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efesioi 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efe 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (mas)", () => {
		const samples = [
			"Ile Efeso 1:1",
			"Efesioi 1:1",
			"Efe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (mas)", () => {
		assert.equal(p.parse("Ilfilipesioi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Ilfilipi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Ilf 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (mas)", () => {
		const samples = [
			"Ilfilipesioi 1:1",
			"Ilfilipi 1:1",
			"Ilf 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (mas)", () => {
		assert.equal(p.parse("1 Iltesalonikes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Ilsesalonike 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Ils 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Iltesalonikes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Ilsesalonike 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Ils 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Iltesalonikes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Ilsesalonike 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Ils 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (mas)", () => {
		const samples = [
			"1 Iltesalonikes 1:1",
			"1 Ilsesalonike 1:1",
			"1 Ils 1:1",
			"1. Iltesalonikes 1:1",
			"1. Ilsesalonike 1:1",
			"1. Ils 1:1",
			"I. Iltesalonikes 1:1",
			"I. Ilsesalonike 1:1",
			"I. Ils 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (mas)", () => {
		assert.equal(p.parse("2 Iltesalonikes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Ilsesalonike 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Ils 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Iltesalonikes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Ilsesalonike 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Ils 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Iltesalonikes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Ilsesalonike 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Ils 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (mas)", () => {
		const samples = [
			"2 Iltesalonikes 1:1",
			"2 Ilsesalonike 1:1",
			"2 Ils 1:1",
			"2. Iltesalonikes 1:1",
			"2. Ilsesalonike 1:1",
			"2. Ils 1:1",
			"II. Iltesalonikes 1:1",
			"II. Ilsesalonike 1:1",
			"II. Ils 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (mas)", () => {
		assert.equal(p.parse("1 Timoteos 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoteos 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Timoteos 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (mas)", () => {
		const samples = [
			"1 Timoteos 1:1",
			"1 Timoteo 1:1",
			"1 Tim 1:1",
			"1. Timoteos 1:1",
			"1. Timoteo 1:1",
			"1. Tim 1:1",
			"I. Timoteos 1:1",
			"I. Timoteo 1:1",
			"I. Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (mas)", () => {
		assert.equal(p.parse("2 Timoteos 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoteos 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Timoteos 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (mas)", () => {
		const samples = [
			"2 Timoteos 1:1",
			"2 Timoteo 1:1",
			"2 Tim 1:1",
			"2. Timoteos 1:1",
			"2. Timoteo 1:1",
			"2. Tim 1:1",
			"II. Timoteos 1:1",
			"II. Timoteo 1:1",
			"II. Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (mas)", () => {
		assert.equal(p.parse("Titos 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tito 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (mas)", () => {
		const samples = [
			"Titos 1:1",
			"Tito 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (mas)", () => {
		assert.equal(p.parse("Filemon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filimon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Fil 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (mas)", () => {
		const samples = [
			"Filemon 1:1",
			"Filimon 1:1",
			"Fil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (mas)", () => {
		assert.equal(p.parse("Ilhebrania 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ilhebrayoi 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ilbrania 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ilb 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ilh 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (mas)", () => {
		const samples = [
			"Ilhebrania 1:1",
			"Ilhebrayoi 1:1",
			"Ilbrania 1:1",
			"Ilb 1:1",
			"Ilh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (mas)", () => {
		assert.equal(p.parse("Yakobos 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yakobo 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yko 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (mas)", () => {
		const samples = [
			"Yakobos 1:1",
			"Yakobo 1:1",
			"Yko 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (mas)", () => {
		assert.equal(p.parse("1 Petero 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Petros 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Petero 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Petros 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Petero 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Petros 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Pet 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (mas)", () => {
		const samples = [
			"1 Petero 1:1",
			"1 Petros 1:1",
			"1 Pet 1:1",
			"1. Petero 1:1",
			"1. Petros 1:1",
			"1. Pet 1:1",
			"I. Petero 1:1",
			"I. Petros 1:1",
			"I. Pet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (mas)", () => {
		assert.equal(p.parse("2 Petero 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Petros 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Petero 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Petros 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Petero 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Petros 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Pet 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (mas)", () => {
		const samples = [
			"2 Petero 1:1",
			"2 Petros 1:1",
			"2 Pet 1:1",
			"2. Petero 1:1",
			"2. Petros 1:1",
			"2. Pet 1:1",
			"II. Petero 1:1",
			"II. Petros 1:1",
			"II. Pet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (mas)", () => {
		assert.equal(p.parse("Yudas 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yuda 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yd 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (mas)", () => {
		const samples = [
			"Yudas 1:1",
			"Yuda 1:1",
			"Yd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (mas)", () => {
		assert.equal(p.parse("Tobit 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tob 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (mas)", () => {
		const samples = [
			"Tobit 1:1",
			"Tob 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (mas)", () => {
		assert.equal(p.parse("Yudit 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Yud 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (mas)", () => {
		const samples = [
			"Yudit 1:1",
			"Yud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (mas)", () => {
		assert.equal(p.parse("Baruk 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Bar 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (mas)", () => {
		const samples = [
			"Baruk 1:1",
			"Bar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (mas)", () => {
		assert.equal(p.parse("1 Ilmakabayo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Mak 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Ilmakabayo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Mak 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I. Ilmakabayo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I. Mak 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (mas)", () => {
		const samples = [
			"1 Ilmakabayo 1:1",
			"1 Mak 1:1",
			"1. Ilmakabayo 1:1",
			"1. Mak 1:1",
			"I. Ilmakabayo 1:1",
			"I. Mak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (mas)", () => {
		assert.equal(p.parse("2 Ilmakabayo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Mak 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Ilmakabayo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Mak 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II. Ilmakabayo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II. Mak 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (mas)", () => {
		const samples = [
			"2 Ilmakabayo 1:1",
			"2 Mak 1:1",
			"2. Ilmakabayo 1:1",
			"2. Mak 1:1",
			"II. Ilmakabayo 1:1",
			"II. Mak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book GkEsth (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (mas)", () => {
		assert.equal(p.parse("Embuku e Esta 1:1").osis(), "GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (mas)", () => {
		const samples = [
			"Embuku e Esta 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth,GkEsth (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth,GkEsth (mas)", () => {
		assert.equal(p.parse("Esta 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth,GkEsth (mas)", () => {
		const samples = [
			"Esta 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (mas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (mas)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yohanes - Empalai E Uni E Yohana").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yohanes – Empalai E Uni E Yohana").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yohanes — Empalai E Uni E Yohana").osis(), "1John.1-3John.1");
	});
});
