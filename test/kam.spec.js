import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/kam.js";

describe("Localized book Gen (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (kam)", () => {
		assert.equal(p.parse("Mwambĩlĩlyo 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Mwa 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (kam)", () => {
		const samples = [
			"Mwambĩlĩlyo 1:1",
			"Mwa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (kam)", () => {
		assert.equal(p.parse("Kuma 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (kam)", () => {
		const samples = [
			"Kuma 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (kam)", () => {
		assert.equal(p.parse("Alivai 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Ali 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (kam)", () => {
		const samples = [
			"Alivai 1:1",
			"Ali 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (kam)", () => {
		assert.equal(p.parse("Motalo 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Mot 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (kam)", () => {
		const samples = [
			"Motalo 1:1",
			"Mot 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (kam)", () => {
		assert.equal(p.parse("Sil 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (kam)", () => {
		const samples = [
			"Sil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (kam)", () => {
		assert.equal(p.parse("Ũĩ 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (kam)", () => {
		const samples = [
			"Ũĩ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (kam)", () => {
		assert.equal(p.parse("Iĩo 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (kam)", () => {
		const samples = [
			"Iĩo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (kam)", () => {
		assert.equal(p.parse("Ũvuan’yo 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ũvu 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (kam)", () => {
		const samples = [
			"Ũvuan’yo 1:1",
			"Ũvu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (kam)", () => {
		assert.equal(p.parse("Kũtũngĩlĩlwa Kwa Mĩao 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Kũt 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (kam)", () => {
		const samples = [
			"Kũtũngĩlĩlwa Kwa Mĩao 1:1",
			"Kũt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (kam)", () => {
		assert.equal(p.parse("Yosua 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Yos 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (kam)", () => {
		const samples = [
			"Yosua 1:1",
			"Yos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (kam)", () => {
		assert.equal(p.parse("Asili 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Asi 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (kam)", () => {
		const samples = [
			"Asili 1:1",
			"Asi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (kam)", () => {
		assert.equal(p.parse("Luthi 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Lu 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Lũ 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (kam)", () => {
		const samples = [
			"Luthi 1:1",
			"Lu 1:1",
			"Lũ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (kam)", () => {
		assert.equal(p.parse("Isaia 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isa 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Ĩsa 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (kam)", () => {
		const samples = [
			"Isaia 1:1",
			"Isa 1:1",
			"Ĩsa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (kam)", () => {
		assert.equal(p.parse("1 Samueli 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samueli 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sam 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (kam)", () => {
		const samples = [
			"1 Samueli 1:1",
			"1 Sam 1:1",
			"1. Samueli 1:1",
			"1. Sam 1:1",
			"1Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (kam)", () => {
		assert.equal(p.parse("2 Samueli 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samueli 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sam 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (kam)", () => {
		const samples = [
			"2 Samueli 1:1",
			"2 Sam 1:1",
			"2. Samueli 1:1",
			"2. Sam 1:1",
			"2Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (kam)", () => {
		assert.equal(p.parse("1 Asumbĩ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Asu 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Asumbĩ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Asu 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Asu 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (kam)", () => {
		const samples = [
			"1 Asumbĩ 1:1",
			"1 Asu 1:1",
			"1. Asumbĩ 1:1",
			"1. Asu 1:1",
			"1Asu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (kam)", () => {
		assert.equal(p.parse("2 Asumbĩ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Asu 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Asumbĩ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Asu 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Asu 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (kam)", () => {
		const samples = [
			"2 Asumbĩ 1:1",
			"2 Asu 1:1",
			"2. Asumbĩ 1:1",
			"2. Asu 1:1",
			"2Asu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (kam)", () => {
		assert.equal(p.parse("1 Mavinda 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Mav 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Mavinda 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Mav 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Mav 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (kam)", () => {
		const samples = [
			"1 Mavinda 1:1",
			"1 Mav 1:1",
			"1. Mavinda 1:1",
			"1. Mav 1:1",
			"1Mav 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (kam)", () => {
		assert.equal(p.parse("2 Mavinda 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Mav 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Mavinda 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Mav 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Mav 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (kam)", () => {
		const samples = [
			"2 Mavinda 1:1",
			"2 Mav 1:1",
			"2. Mavinda 1:1",
			"2. Mav 1:1",
			"2Mav 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (kam)", () => {
		assert.equal(p.parse("Esala 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Esa 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (kam)", () => {
		const samples = [
			"Esala 1:1",
			"Esa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (kam)", () => {
		assert.equal(p.parse("Neemia 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nee 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (kam)", () => {
		const samples = [
			"Neemia 1:1",
			"Nee 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (kam)", () => {
		assert.equal(p.parse("Esita 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Est 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (kam)", () => {
		const samples = [
			"Esita 1:1",
			"Est 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (kam)", () => {
		assert.equal(p.parse("Yovu 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (kam)", () => {
		const samples = [
			"Yovu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (kam)", () => {
		assert.equal(p.parse("Savuli 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Sav 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (kam)", () => {
		const samples = [
			"Savuli 1:1",
			"Sav 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (kam)", () => {
		assert.equal(p.parse("Nthimo 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Nth 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (kam)", () => {
		const samples = [
			"Nthimo 1:1",
			"Nth 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (kam)", () => {
		assert.equal(p.parse("Mũtavan’ya 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Mũta 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (kam)", () => {
		const samples = [
			"Mũtavan’ya 1:1",
			"Mũta 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (kam)", () => {
		assert.equal(p.parse("Wathi 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Wa 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (kam)", () => {
		const samples = [
			"Wathi 1:1",
			"Wa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (kam)", () => {
		assert.equal(p.parse("Yelemai 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Yel 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (kam)", () => {
		const samples = [
			"Yelemai 1:1",
			"Yel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (kam)", () => {
		assert.equal(p.parse("Esekieli 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Esek 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (kam)", () => {
		const samples = [
			"Esekieli 1:1",
			"Esek 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (kam)", () => {
		assert.equal(p.parse("Ndanieli 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Nda 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (kam)", () => {
		const samples = [
			"Ndanieli 1:1",
			"Nda 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (kam)", () => {
		assert.equal(p.parse("Osea 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (kam)", () => {
		const samples = [
			"Osea 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (kam)", () => {
		assert.equal(p.parse("Yoeli 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Yoe 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (kam)", () => {
		const samples = [
			"Yoeli 1:1",
			"Yoe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (kam)", () => {
		assert.equal(p.parse("Amosi 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amo 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (kam)", () => {
		const samples = [
			"Amosi 1:1",
			"Amo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (kam)", () => {
		assert.equal(p.parse("Ovatia 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Ova 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (kam)", () => {
		const samples = [
			"Ovatia 1:1",
			"Ova 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (kam)", () => {
		assert.equal(p.parse("Yona 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (kam)", () => {
		const samples = [
			"Yona 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (kam)", () => {
		assert.equal(p.parse("Mika 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (kam)", () => {
		const samples = [
			"Mika 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (kam)", () => {
		assert.equal(p.parse("Naumu 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nau 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Naũ 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (kam)", () => {
		const samples = [
			"Naumu 1:1",
			"Nau 1:1",
			"Naũ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (kam)", () => {
		assert.equal(p.parse("Avakuki 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Ava 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (kam)", () => {
		const samples = [
			"Avakuki 1:1",
			"Ava 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (kam)", () => {
		assert.equal(p.parse("Nzevania 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Nzev 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (kam)", () => {
		const samples = [
			"Nzevania 1:1",
			"Nzev 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (kam)", () => {
		assert.equal(p.parse("Akai 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (kam)", () => {
		const samples = [
			"Akai 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (kam)", () => {
		assert.equal(p.parse("Nzekalia 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Nzek 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (kam)", () => {
		const samples = [
			"Nzekalia 1:1",
			"Nzek 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (kam)", () => {
		assert.equal(p.parse("Malaki 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (kam)", () => {
		const samples = [
			"Malaki 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (kam)", () => {
		assert.equal(p.parse("Mathayo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mt 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (kam)", () => {
		const samples = [
			"Mathayo 1:1",
			"Mat 1:1",
			"Mt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (kam)", () => {
		assert.equal(p.parse("Maliko 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mko 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mk 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (kam)", () => {
		const samples = [
			"Maliko 1:1",
			"Mko 1:1",
			"Mk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (kam)", () => {
		assert.equal(p.parse("Luka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (kam)", () => {
		const samples = [
			"Luka 1:1",
			"Lk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (kam)", () => {
		assert.equal(p.parse("1Yoa 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yoana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yoa 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yoana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yoa 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (kam)", () => {
		const samples = [
			"1Yoa 1:1",
			"1 Yoana 1:1",
			"1 Yoa 1:1",
			"1. Yoana 1:1",
			"1. Yoa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (kam)", () => {
		assert.equal(p.parse("2Yoa 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yoana 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yoa 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yoana 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yoa 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (kam)", () => {
		const samples = [
			"2Yoa 1:1",
			"2 Yoana 1:1",
			"2 Yoa 1:1",
			"2. Yoana 1:1",
			"2. Yoa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (kam)", () => {
		assert.equal(p.parse("3 Yoana 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yoa 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Yoa 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (kam)", () => {
		const samples = [
			"3 Yoana 1:1",
			"3 Yoa 1:1",
			"3Yoa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (kam)", () => {
		assert.equal(p.parse("Yoana 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yoa 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (kam)", () => {
		const samples = [
			"Yoana 1:1",
			"Yoa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (kam)", () => {
		assert.equal(p.parse("Meko Ma Atũmwa 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Meko 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (kam)", () => {
		const samples = [
			"Meko Ma Atũmwa 1:1",
			"Meko 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (kam)", () => {
		assert.equal(p.parse("Alomi 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Alo 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (kam)", () => {
		const samples = [
			"Alomi 1:1",
			"Alo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (kam)", () => {
		assert.equal(p.parse("1 Akolintho 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Ako 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Akolintho 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Ako 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Ako 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (kam)", () => {
		const samples = [
			"1 Akolintho 1:1",
			"1 Ako 1:1",
			"1. Akolintho 1:1",
			"1. Ako 1:1",
			"1Ako 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (kam)", () => {
		assert.equal(p.parse("2 Akolintho 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Ako 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Akolintho 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Ako 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Ako 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (kam)", () => {
		const samples = [
			"2 Akolintho 1:1",
			"2 Ako 1:1",
			"2. Akolintho 1:1",
			"2. Ako 1:1",
			"2Ako 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (kam)", () => {
		assert.equal(p.parse("Akolosai 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("aKol 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("aKo 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (kam)", () => {
		const samples = [
			"Akolosai 1:1",
			"aKol 1:1",
			"aKo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (kam)", () => {
		assert.equal(p.parse("Akalatia 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Aka 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (kam)", () => {
		const samples = [
			"Akalatia 1:1",
			"Aka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (kam)", () => {
		assert.equal(p.parse("Aeveso 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Aev 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (kam)", () => {
		const samples = [
			"Aeveso 1:1",
			"Aev 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (kam)", () => {
		assert.equal(p.parse("Avilivi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Avi 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (kam)", () => {
		const samples = [
			"Avilivi 1:1",
			"Avi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (kam)", () => {
		assert.equal(p.parse("1 Athesalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Ath 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Athesalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Ath 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Ath 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (kam)", () => {
		const samples = [
			"1 Athesalonika 1:1",
			"1 Ath 1:1",
			"1. Athesalonika 1:1",
			"1. Ath 1:1",
			"1Ath 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (kam)", () => {
		assert.equal(p.parse("2 Athesalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Ath 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Athesalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Ath 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Ath 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (kam)", () => {
		const samples = [
			"2 Athesalonika 1:1",
			"2 Ath 1:1",
			"2. Athesalonika 1:1",
			"2. Ath 1:1",
			"2Ath 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (kam)", () => {
		assert.equal(p.parse("1 Timotheo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timotheo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (kam)", () => {
		const samples = [
			"1 Timotheo 1:1",
			"1 Tim 1:1",
			"1. Timotheo 1:1",
			"1. Tim 1:1",
			"1Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (kam)", () => {
		assert.equal(p.parse("2 Timotheo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timotheo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (kam)", () => {
		const samples = [
			"2 Timotheo 1:1",
			"2 Tim 1:1",
			"2. Timotheo 1:1",
			"2. Tim 1:1",
			"2Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (kam)", () => {
		assert.equal(p.parse("Tito 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (kam)", () => {
		const samples = [
			"Tito 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (kam)", () => {
		assert.equal(p.parse("Vilemona 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Vil 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (kam)", () => {
		const samples = [
			"Vilemona 1:1",
			"Vil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (kam)", () => {
		assert.equal(p.parse("Aevelania 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Aevl 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (kam)", () => {
		const samples = [
			"Aevelania 1:1",
			"Aevl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (kam)", () => {
		assert.equal(p.parse("Yakovo 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yak 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (kam)", () => {
		const samples = [
			"Yakovo 1:1",
			"Yak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (kam)", () => {
		assert.equal(p.parse("1 Vetelo 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Vet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Vetelo 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Vet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Vet 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (kam)", () => {
		const samples = [
			"1 Vetelo 1:1",
			"1 Vet 1:1",
			"1. Vetelo 1:1",
			"1. Vet 1:1",
			"1Vet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (kam)", () => {
		assert.equal(p.parse("2 Vetelo 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Vet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Vetelo 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Vet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Vet 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (kam)", () => {
		const samples = [
			"2 Vetelo 1:1",
			"2 Vet 1:1",
			"2. Vetelo 1:1",
			"2. Vet 1:1",
			"2Vet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (kam)", () => {
		assert.equal(p.parse("Yuta 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (kam)", () => {
		const samples = [
			"Yuta 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (kam)", () => {
		assert.equal(p.parse("Tov 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (kam)", () => {
		const samples = [
			"Tov 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (kam)", () => {
		assert.equal(p.parse("Yund 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (kam)", () => {
		const samples = [
			"Yund 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (kam)", () => {
		assert.equal(p.parse("Mba 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (kam)", () => {
		const samples = [
			"Mba 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (kam)", () => {
		assert.equal(p.parse("1Mak 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (kam)", () => {
		const samples = [
			"1Mak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (kam)", () => {
		assert.equal(p.parse("2Mak 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (kam)", () => {
		const samples = [
			"2Mak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book GkEsth (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (kam)", () => {
		assert.equal(p.parse("Est-Kĩk 1:1").osis(), "GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (kam)", () => {
		const samples = [
			"Est-Kĩk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (kam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (kam)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yoa - 3 Yoana").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yoa – 3 Yoana").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yoa — 3 Yoana").osis(), "1John.1-3John.1");
	});
});
