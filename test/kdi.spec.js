import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/kdi.js";

describe("Localized book Gen (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (kdi)", () => {
		assert.equal(p.parse("Ageini 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Age 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (kdi)", () => {
		const samples = [
			"Ageini 1:1",
			"Age 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (kdi)", () => {
		assert.equal(p.parse("Yai 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Ya 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (kdi)", () => {
		const samples = [
			"Yai 1:1",
			"Ya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bel (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bel (kdi)", () => {
		assert.equal(p.parse("Bel kedeTwol 1:1").osis(), "Bel.1.1");
		assert.equal(p.parse("Bl 1:1").osis(), "Bel.1.1");
	});
	it("should report the position of the whole reference: Bel (kdi)", () => {
		const samples = [
			"Bel kedeTwol 1:1",
			"Bl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (kdi)", () => {
		assert.equal(p.parse("Jolebi 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Jol 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (kdi)", () => {
		const samples = [
			"Jolebi 1:1",
			"Jol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (kdi)", () => {
		assert.equal(p.parse("Wel 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("We 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (kdi)", () => {
		const samples = [
			"Wel 1:1",
			"We 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (kdi)", () => {
		assert.equal(p.parse("Sira 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Sir 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (kdi)", () => {
		const samples = [
			"Sira 1:1",
			"Sir 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (kdi)", () => {
		assert.equal(p.parse("Rieko 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Riek 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (kdi)", () => {
		const samples = [
			"Rieko 1:1",
			"Riek 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (kdi)", () => {
		assert.equal(p.parse("Koko ka Yeremia 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Kok 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (kdi)", () => {
		const samples = [
			"Koko ka Yeremia 1:1",
			"Kok 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book EpJer (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: EpJer (kdi)", () => {
		assert.equal(p.parse("Baluwa ka Yeremia 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("Bal-Yer 1:1").osis(), "EpJer.1.1");
	});
	it("should report the position of the whole reference: EpJer (kdi)", () => {
		const samples = [
			"Baluwa ka Yeremia 1:1",
			"Bal-Yer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (kdi)", () => {
		assert.equal(p.parse("Gianyuta 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Gia 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (kdi)", () => {
		const samples = [
			"Gianyuta 1:1",
			"Gia 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (kdi)", () => {
		assert.equal(p.parse("Iswilia 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Iswi 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (kdi)", () => {
		const samples = [
			"Iswilia 1:1",
			"Iswi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (kdi)", () => {
		assert.equal(p.parse("Yosua 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Yos 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (kdi)", () => {
		const samples = [
			"Yosua 1:1",
			"Yos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (kdi)", () => {
		assert.equal(p.parse("Jongolkop 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Jong 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (kdi)", () => {
		const samples = [
			"Jongolkop 1:1",
			"Jong 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (kdi)", () => {
		assert.equal(p.parse("Lusi 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Lus 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (kdi)", () => {
		const samples = [
			"Lusi 1:1",
			"Lus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (kdi)", () => {
		assert.equal(p.parse("Isaya 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isa 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (kdi)", () => {
		const samples = [
			"Isaya 1:1",
			"Isa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (kdi)", () => {
		assert.equal(p.parse("1 Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sam 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (kdi)", () => {
		const samples = [
			"1 Samuel 1:1",
			"1 Sam 1:1",
			"1. Samuel 1:1",
			"1. Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (kdi)", () => {
		assert.equal(p.parse("2 Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sam 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (kdi)", () => {
		const samples = [
			"2 Samuel 1:1",
			"2 Sam 1:1",
			"2. Samuel 1:1",
			"2. Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (kdi)", () => {
		assert.equal(p.parse("1 Abakai 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Abak 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Abakai 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Abak 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (kdi)", () => {
		const samples = [
			"1 Abakai 1:1",
			"1 Abak 1:1",
			"1. Abakai 1:1",
			"1. Abak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (kdi)", () => {
		assert.equal(p.parse("2 Abakai 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Abak 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Abakai 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Abak 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (kdi)", () => {
		const samples = [
			"2 Abakai 1:1",
			"2 Abak 1:1",
			"2. Abakai 1:1",
			"2. Abak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (kdi)", () => {
		assert.equal(p.parse("1 Iyutun 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Iyu 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Iyutun 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Iyu 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (kdi)", () => {
		const samples = [
			"1 Iyutun 1:1",
			"1 Iyu 1:1",
			"1. Iyutun 1:1",
			"1. Iyu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (kdi)", () => {
		assert.equal(p.parse("2 Iyutun 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Iyu 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Iyutun 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Iyu 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (kdi)", () => {
		const samples = [
			"2 Iyutun 1:1",
			"2 Iyu 1:1",
			"2. Iyutun 1:1",
			"2. Iyu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (kdi)", () => {
		assert.equal(p.parse("Esera 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Eser 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (kdi)", () => {
		const samples = [
			"Esera 1:1",
			"Eser 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (kdi)", () => {
		assert.equal(p.parse("Nekemia 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nek 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (kdi)", () => {
		const samples = [
			"Nekemia 1:1",
			"Nek 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (kdi)", () => {
		assert.equal(p.parse("Yobu 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Yob 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (kdi)", () => {
		const samples = [
			"Yobu 1:1",
			"Yob 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (kdi)", () => {
		assert.equal(p.parse("Sabuli 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Sab 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (kdi)", () => {
		const samples = [
			"Sabuli 1:1",
			"Sab 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (kdi)", () => {
		assert.equal(p.parse("Agole 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Ago 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (kdi)", () => {
		const samples = [
			"Agole 1:1",
			"Ago 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (kdi)", () => {
		assert.equal(p.parse("Ngarab kop 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ngar 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (kdi)", () => {
		const samples = [
			"Ngarab kop 1:1",
			"Ngar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book SgThree (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: SgThree (kdi)", () => {
		assert.equal(p.parse("Wer me awobe adek 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("Wer-Awo 3 1:1").osis(), "SgThree.1.1");
	});
	it("should report the position of the whole reference: SgThree (kdi)", () => {
		const samples = [
			"Wer me awobe adek 1:1",
			"Wer-Awo 3 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (kdi)", () => {
		assert.equal(p.parse("Wer amit 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Wer 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (kdi)", () => {
		const samples = [
			"Wer amit 1:1",
			"Wer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (kdi)", () => {
		assert.equal(p.parse("Yeremia 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Yer 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (kdi)", () => {
		const samples = [
			"Yeremia 1:1",
			"Yer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (kdi)", () => {
		assert.equal(p.parse("Esekeri 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Esek 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (kdi)", () => {
		const samples = [
			"Esekeri 1:1",
			"Esek 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (kdi)", () => {
		assert.equal(p.parse("Danieri 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (kdi)", () => {
		const samples = [
			"Danieri 1:1",
			"Dan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (kdi)", () => {
		assert.equal(p.parse("Kosea 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Kos 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (kdi)", () => {
		const samples = [
			"Kosea 1:1",
			"Kos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (kdi)", () => {
		assert.equal(p.parse("Yoweri 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Yow 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (kdi)", () => {
		const samples = [
			"Yoweri 1:1",
			"Yow 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (kdi)", () => {
		assert.equal(p.parse("Amosi 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amo 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (kdi)", () => {
		const samples = [
			"Amosi 1:1",
			"Amo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (kdi)", () => {
		assert.equal(p.parse("Obadia 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Oba 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (kdi)", () => {
		const samples = [
			"Obadia 1:1",
			"Oba 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (kdi)", () => {
		assert.equal(p.parse("Yona 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Yon 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (kdi)", () => {
		const samples = [
			"Yona 1:1",
			"Yon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (kdi)", () => {
		assert.equal(p.parse("Mika 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("MiK 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (kdi)", () => {
		const samples = [
			"Mika 1:1",
			"MiK 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (kdi)", () => {
		assert.equal(p.parse("Nakum 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nak 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (kdi)", () => {
		const samples = [
			"Nakum 1:1",
			"Nak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (kdi)", () => {
		assert.equal(p.parse("Abakuk 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Abakk 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (kdi)", () => {
		const samples = [
			"Abakuk 1:1",
			"Abakk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (kdi)", () => {
		assert.equal(p.parse("Sepania 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sep 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (kdi)", () => {
		const samples = [
			"Sepania 1:1",
			"Sep 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (kdi)", () => {
		assert.equal(p.parse("Agai 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Aga 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (kdi)", () => {
		const samples = [
			"Agai 1:1",
			"Aga 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (kdi)", () => {
		assert.equal(p.parse("Sakaria 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Sak 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (kdi)", () => {
		const samples = [
			"Sakaria 1:1",
			"Sak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (kdi)", () => {
		assert.equal(p.parse("Malaki 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (kdi)", () => {
		const samples = [
			"Malaki 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (kdi)", () => {
		assert.equal(p.parse("Matayo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (kdi)", () => {
		const samples = [
			"Matayo 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (kdi)", () => {
		assert.equal(p.parse("Marako 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mar 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (kdi)", () => {
		const samples = [
			"Marako 1:1",
			"Mar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (kdi)", () => {
		assert.equal(p.parse("Luka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (kdi)", () => {
		const samples = [
			"Luka 1:1",
			"Luk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (kdi)", () => {
		assert.equal(p.parse("1 Yokana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yok 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yokana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yok 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (kdi)", () => {
		const samples = [
			"1 Yokana 1:1",
			"1 Yok 1:1",
			"1. Yokana 1:1",
			"1. Yok 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (kdi)", () => {
		assert.equal(p.parse("2 Yokana 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yok 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yokana 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yok 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (kdi)", () => {
		const samples = [
			"2 Yokana 1:1",
			"2 Yok 1:1",
			"2. Yokana 1:1",
			"2. Yok 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (kdi)", () => {
		assert.equal(p.parse("3 Yokana 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yok 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yokana 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yok 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (kdi)", () => {
		const samples = [
			"3 Yokana 1:1",
			"3 Yok 1:1",
			"3. Yokana 1:1",
			"3. Yok 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (kdi)", () => {
		assert.equal(p.parse("Yokana 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yok 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (kdi)", () => {
		const samples = [
			"Yokana 1:1",
			"Yok 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (kdi)", () => {
		assert.equal(p.parse("Tice 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Tic 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (kdi)", () => {
		const samples = [
			"Tice 1:1",
			"Tic 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (kdi)", () => {
		assert.equal(p.parse("Joroma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Jorom 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (kdi)", () => {
		const samples = [
			"Joroma 1:1",
			"Jorom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (kdi)", () => {
		assert.equal(p.parse("1 Jokorinti 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Jokor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Jokorinti 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Jokor 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (kdi)", () => {
		const samples = [
			"1 Jokorinti 1:1",
			"1 Jokor 1:1",
			"1. Jokorinti 1:1",
			"1. Jokor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (kdi)", () => {
		assert.equal(p.parse("2 Jokorinti 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Jokor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Jokorinti 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Jokor 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (kdi)", () => {
		const samples = [
			"2 Jokorinti 1:1",
			"2 Jokor 1:1",
			"2. Jokorinti 1:1",
			"2. Jokor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (kdi)", () => {
		assert.equal(p.parse("Jokolosai 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Jokol 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (kdi)", () => {
		const samples = [
			"Jokolosai 1:1",
			"Jokol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (kdi)", () => {
		assert.equal(p.parse("Jogalatia 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Jogal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (kdi)", () => {
		const samples = [
			"Jogalatia 1:1",
			"Jogal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (kdi)", () => {
		assert.equal(p.parse("Joepeso 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Joep 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (kdi)", () => {
		const samples = [
			"Joepeso 1:1",
			"Joep 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (kdi)", () => {
		assert.equal(p.parse("Jopilipi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Jopi 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (kdi)", () => {
		const samples = [
			"Jopilipi 1:1",
			"Jopi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (kdi)", () => {
		assert.equal(p.parse("1 Jotesalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Jotes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Jotesalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Jotes 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (kdi)", () => {
		const samples = [
			"1 Jotesalonika 1:1",
			"1 Jotes 1:1",
			"1. Jotesalonika 1:1",
			"1. Jotes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (kdi)", () => {
		assert.equal(p.parse("2 Jotesalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Jotes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Jotesalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Jotes 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (kdi)", () => {
		const samples = [
			"2 Jotesalonika 1:1",
			"2 Jotes 1:1",
			"2. Jotesalonika 1:1",
			"2. Jotes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (kdi)", () => {
		assert.equal(p.parse("1 Temeseo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tem 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Temeseo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tem 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (kdi)", () => {
		const samples = [
			"1 Temeseo 1:1",
			"1 Tem 1:1",
			"1. Temeseo 1:1",
			"1. Tem 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (kdi)", () => {
		assert.equal(p.parse("2 Temeseo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tem 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Temeseo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tem 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (kdi)", () => {
		const samples = [
			"2 Temeseo 1:1",
			"2 Tem 1:1",
			"2. Temeseo 1:1",
			"2. Tem 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (kdi)", () => {
		assert.equal(p.parse("Tito 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (kdi)", () => {
		const samples = [
			"Tito 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (kdi)", () => {
		assert.equal(p.parse("Epirimoni 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Epir 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (kdi)", () => {
		const samples = [
			"Epirimoni 1:1",
			"Epir 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (kdi)", () => {
		assert.equal(p.parse("Iburanian 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ibur 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (kdi)", () => {
		const samples = [
			"Iburanian 1:1",
			"Ibur 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (kdi)", () => {
		assert.equal(p.parse("Yakobo 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yak 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (kdi)", () => {
		const samples = [
			"Yakobo 1:1",
			"Yak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (kdi)", () => {
		assert.equal(p.parse("1 Petero 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Petero 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pet 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (kdi)", () => {
		const samples = [
			"1 Petero 1:1",
			"1 Pet 1:1",
			"1. Petero 1:1",
			"1. Pet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (kdi)", () => {
		assert.equal(p.parse("2 Petero 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Petero 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pet 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (kdi)", () => {
		const samples = [
			"2 Petero 1:1",
			"2 Pet 1:1",
			"2. Petero 1:1",
			"2. Pet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (kdi)", () => {
		assert.equal(p.parse("Yuda 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yud 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (kdi)", () => {
		const samples = [
			"Yuda 1:1",
			"Yud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (kdi)", () => {
		assert.equal(p.parse("Tobit 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tob 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (kdi)", () => {
		const samples = [
			"Tobit 1:1",
			"Tob 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (kdi)", () => {
		assert.equal(p.parse("Yudis 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Yudi 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (kdi)", () => {
		const samples = [
			"Yudis 1:1",
			"Yudi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (kdi)", () => {
		assert.equal(p.parse("Baruk 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Bar 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (kdi)", () => {
		const samples = [
			"Baruk 1:1",
			"Bar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sus (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sus (kdi)", () => {
		assert.equal(p.parse("Susana 1:1").osis(), "Sus.1.1");
		assert.equal(p.parse("Sus 1:1").osis(), "Sus.1.1");
	});
	it("should report the position of the whole reference: Sus (kdi)", () => {
		const samples = [
			"Susana 1:1",
			"Sus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (kdi)", () => {
		assert.equal(p.parse("1 Makabi 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Makab 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Makabi 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Makab 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (kdi)", () => {
		const samples = [
			"1 Makabi 1:1",
			"1 Makab 1:1",
			"1. Makabi 1:1",
			"1. Makab 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (kdi)", () => {
		assert.equal(p.parse("2 Makabi 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Makab 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Makabi 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Makab 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (kdi)", () => {
		const samples = [
			"2 Makabi 1:1",
			"2 Makab 1:1",
			"2. Makabi 1:1",
			"2. Makab 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book GkEsth (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (kdi)", () => {
		assert.equal(p.parse("Esita (gurik) 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("Esit-G 1:1").osis(), "GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (kdi)", () => {
		const samples = [
			"Esita (gurik) 1:1",
			"Esit-G 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (kdi)", () => {
		assert.equal(p.parse("Esita 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Esit 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (kdi)", () => {
		const samples = [
			"Esita 1:1",
			"Esit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrAzar (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrAzar (kdi)", () => {
		assert.equal(p.parse("Ilega Ka Asaria 1:1").osis(), "PrAzar.1.1");
	});
	it("should report the position of the whole reference: PrAzar (kdi)", () => {
		const samples = [
			"Ilega Ka Asaria 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (kdi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (kdi)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yokana - 3 Yokana").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yokana – 3 Yokana").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yokana — 3 Yokana").osis(), "1John.1-3John.1");
	});
});
