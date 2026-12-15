import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/lit.js";

describe("Localized book Gen (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (lit)", () => {
		assert.equal(p.parse("Pradžios knyga 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Pradžios 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Pr 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (lit)", () => {
		const samples = [
			"Pradžios knyga 1:1",
			"Pradžios 1:1",
			"Pr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (lit)", () => {
		assert.equal(p.parse("Išėjimo knyga 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Išėjimo 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Iš 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (lit)", () => {
		const samples = [
			"Išėjimo knyga 1:1",
			"Išėjimo 1:1",
			"Iš 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (lit)", () => {
		assert.equal(p.parse("Kunigų knyga 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Kunigų 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Kun 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (lit)", () => {
		const samples = [
			"Kunigų knyga 1:1",
			"Kunigų 1:1",
			"Kun 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (lit)", () => {
		assert.equal(p.parse("Skaičių knyga 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Skaičių 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Sk 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (lit)", () => {
		const samples = [
			"Skaičių knyga 1:1",
			"Skaičių 1:1",
			"Sk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (lit)", () => {
		assert.equal(p.parse("Siracido 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Sir 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (lit)", () => {
		const samples = [
			"Siracido 1:1",
			"Sir 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (lit)", () => {
		assert.equal(p.parse("Išminties 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Išm 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (lit)", () => {
		const samples = [
			"Išminties 1:1",
			"Išm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (lit)", () => {
		assert.equal(p.parse("Raudų knyga 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Raudų 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Rd 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (lit)", () => {
		const samples = [
			"Raudų knyga 1:1",
			"Raudų 1:1",
			"Rd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (lit)", () => {
		assert.equal(p.parse("Apreiškimas Jonui 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Apreiškimas 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Apr 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (lit)", () => {
		const samples = [
			"Apreiškimas Jonui 1:1",
			"Apreiškimas 1:1",
			"Apr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (lit)", () => {
		assert.equal(p.parse("Pakartoto įstatymo knyga 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Pakartoto Įstatymo 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Įst 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (lit)", () => {
		const samples = [
			"Pakartoto įstatymo knyga 1:1",
			"Pakartoto Įstatymo 1:1",
			"Įst 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (lit)", () => {
		assert.equal(p.parse("Jozuės knyga 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Jozuės 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Joz 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (lit)", () => {
		const samples = [
			"Jozuės knyga 1:1",
			"Jozuės 1:1",
			"Joz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (lit)", () => {
		assert.equal(p.parse("Teisėjų knyga 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Teisėjų 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Ts 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (lit)", () => {
		const samples = [
			"Teisėjų knyga 1:1",
			"Teisėjų 1:1",
			"Ts 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (lit)", () => {
		assert.equal(p.parse("Rūtos knyga 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rūtos 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rūt 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (lit)", () => {
		const samples = [
			"Rūtos knyga 1:1",
			"Rūtos 1:1",
			"Rūt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (lit)", () => {
		assert.equal(p.parse("Izaijo pranašystė 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Izaijo 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Iz 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (lit)", () => {
		const samples = [
			"Izaijo pranašystė 1:1",
			"Izaijo 1:1",
			"Iz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (lit)", () => {
		assert.equal(p.parse("1 Samuelio knyga 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Samuelio 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuelio knyga 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuelio 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Pirmasis Samuelio knyga 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Pirmasis Samuelio 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Pirmasis Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Pirmasis. Samuelio knyga 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Pirmasis. Samuelio 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Pirmasis. Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Pirmoji Samuelio knyga 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Pirmoji Samuelio 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Pirmoji Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Pirmoji. Samuelio knyga 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Pirmoji. Samuelio 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Pirmoji. Sam 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (lit)", () => {
		const samples = [
			"1 Samuelio knyga 1:1",
			"1 Samuelio 1:1",
			"1 Sam 1:1",
			"1. Samuelio knyga 1:1",
			"1. Samuelio 1:1",
			"1. Sam 1:1",
			"Pirmasis Samuelio knyga 1:1",
			"Pirmasis Samuelio 1:1",
			"Pirmasis Sam 1:1",
			"Pirmasis. Samuelio knyga 1:1",
			"Pirmasis. Samuelio 1:1",
			"Pirmasis. Sam 1:1",
			"Pirmoji Samuelio knyga 1:1",
			"Pirmoji Samuelio 1:1",
			"Pirmoji Sam 1:1",
			"Pirmoji. Samuelio knyga 1:1",
			"Pirmoji. Samuelio 1:1",
			"Pirmoji. Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (lit)", () => {
		assert.equal(p.parse("2 Samuelio knyga 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Samuelio 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuelio knyga 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuelio 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Antrasis Samuelio knyga 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Antrasis Samuelio 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Antrasis Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Antrasis. Samuelio knyga 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Antrasis. Samuelio 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Antrasis. Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Antroji Samuelio knyga 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Antroji Samuelio 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Antroji Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Antroji. Samuelio knyga 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Antroji. Samuelio 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Antroji. Sam 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (lit)", () => {
		const samples = [
			"2 Samuelio knyga 1:1",
			"2 Samuelio 1:1",
			"2 Sam 1:1",
			"2. Samuelio knyga 1:1",
			"2. Samuelio 1:1",
			"2. Sam 1:1",
			"Antrasis Samuelio knyga 1:1",
			"Antrasis Samuelio 1:1",
			"Antrasis Sam 1:1",
			"Antrasis. Samuelio knyga 1:1",
			"Antrasis. Samuelio 1:1",
			"Antrasis. Sam 1:1",
			"Antroji Samuelio knyga 1:1",
			"Antroji Samuelio 1:1",
			"Antroji Sam 1:1",
			"Antroji. Samuelio knyga 1:1",
			"Antroji. Samuelio 1:1",
			"Antroji. Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (lit)", () => {
		assert.equal(p.parse("1 Karalių knyga 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Karalių 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Kar 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Karalių knyga 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Karalių 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Kar 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Pirmasis Karalių knyga 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Pirmasis Karalių 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Pirmasis Kar 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Pirmasis. Karalių knyga 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Pirmasis. Karalių 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Pirmasis. Kar 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Pirmoji Karalių knyga 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Pirmoji Karalių 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Pirmoji Kar 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Pirmoji. Karalių knyga 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Pirmoji. Karalių 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Pirmoji. Kar 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (lit)", () => {
		const samples = [
			"1 Karalių knyga 1:1",
			"1 Karalių 1:1",
			"1 Kar 1:1",
			"1. Karalių knyga 1:1",
			"1. Karalių 1:1",
			"1. Kar 1:1",
			"Pirmasis Karalių knyga 1:1",
			"Pirmasis Karalių 1:1",
			"Pirmasis Kar 1:1",
			"Pirmasis. Karalių knyga 1:1",
			"Pirmasis. Karalių 1:1",
			"Pirmasis. Kar 1:1",
			"Pirmoji Karalių knyga 1:1",
			"Pirmoji Karalių 1:1",
			"Pirmoji Kar 1:1",
			"Pirmoji. Karalių knyga 1:1",
			"Pirmoji. Karalių 1:1",
			"Pirmoji. Kar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (lit)", () => {
		assert.equal(p.parse("2 Karalių knyga 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Karalių 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Kar 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Karalių knyga 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Karalių 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Kar 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Antrasis Karalių knyga 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Antrasis Karalių 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Antrasis Kar 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Antrasis. Karalių knyga 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Antrasis. Karalių 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Antrasis. Kar 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Antroji Karalių knyga 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Antroji Karalių 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Antroji Kar 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Antroji. Karalių knyga 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Antroji. Karalių 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Antroji. Kar 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (lit)", () => {
		const samples = [
			"2 Karalių knyga 1:1",
			"2 Karalių 1:1",
			"2 Kar 1:1",
			"2. Karalių knyga 1:1",
			"2. Karalių 1:1",
			"2. Kar 1:1",
			"Antrasis Karalių knyga 1:1",
			"Antrasis Karalių 1:1",
			"Antrasis Kar 1:1",
			"Antrasis. Karalių knyga 1:1",
			"Antrasis. Karalių 1:1",
			"Antrasis. Kar 1:1",
			"Antroji Karalių knyga 1:1",
			"Antroji Karalių 1:1",
			"Antroji Kar 1:1",
			"Antroji. Karalių knyga 1:1",
			"Antroji. Karalių 1:1",
			"Antroji. Kar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (lit)", () => {
		assert.equal(p.parse("1 Kronikų knyga 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Metraščių 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Met 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Kronikų knyga 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Metraščių 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Met 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Pirmasis Kronikų knyga 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Pirmasis Metraščių 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Pirmasis Met 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Pirmasis. Kronikų knyga 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Pirmasis. Metraščių 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Pirmasis. Met 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Pirmoji Kronikų knyga 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Pirmoji Metraščių 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Pirmoji Met 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Pirmoji. Kronikų knyga 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Pirmoji. Metraščių 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Pirmoji. Met 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (lit)", () => {
		const samples = [
			"1 Kronikų knyga 1:1",
			"1 Metraščių 1:1",
			"1 Met 1:1",
			"1. Kronikų knyga 1:1",
			"1. Metraščių 1:1",
			"1. Met 1:1",
			"Pirmasis Kronikų knyga 1:1",
			"Pirmasis Metraščių 1:1",
			"Pirmasis Met 1:1",
			"Pirmasis. Kronikų knyga 1:1",
			"Pirmasis. Metraščių 1:1",
			"Pirmasis. Met 1:1",
			"Pirmoji Kronikų knyga 1:1",
			"Pirmoji Metraščių 1:1",
			"Pirmoji Met 1:1",
			"Pirmoji. Kronikų knyga 1:1",
			"Pirmoji. Metraščių 1:1",
			"Pirmoji. Met 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (lit)", () => {
		assert.equal(p.parse("2 Kronikų knyga 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Metraščių 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Met 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Kronikų knyga 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Metraščių 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Met 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Antrasis Kronikų knyga 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Antrasis Metraščių 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Antrasis Met 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Antrasis. Kronikų knyga 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Antrasis. Metraščių 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Antrasis. Met 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Antroji Kronikų knyga 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Antroji Metraščių 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Antroji Met 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Antroji. Kronikų knyga 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Antroji. Metraščių 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Antroji. Met 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (lit)", () => {
		const samples = [
			"2 Kronikų knyga 1:1",
			"2 Metraščių 1:1",
			"2 Met 1:1",
			"2. Kronikų knyga 1:1",
			"2. Metraščių 1:1",
			"2. Met 1:1",
			"Antrasis Kronikų knyga 1:1",
			"Antrasis Metraščių 1:1",
			"Antrasis Met 1:1",
			"Antrasis. Kronikų knyga 1:1",
			"Antrasis. Metraščių 1:1",
			"Antrasis. Met 1:1",
			"Antroji Kronikų knyga 1:1",
			"Antroji Metraščių 1:1",
			"Antroji Met 1:1",
			"Antroji. Kronikų knyga 1:1",
			"Antroji. Metraščių 1:1",
			"Antroji. Met 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (lit)", () => {
		assert.equal(p.parse("Ezros knyga 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezros 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezr 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (lit)", () => {
		const samples = [
			"Ezros knyga 1:1",
			"Ezros 1:1",
			"Ezr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (lit)", () => {
		assert.equal(p.parse("Nehemijo knyga 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nehemijo 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (lit)", () => {
		const samples = [
			"Nehemijo knyga 1:1",
			"Nehemijo 1:1",
			"Neh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (lit)", () => {
		assert.equal(p.parse("Jobo knyga 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Jobo 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Job 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (lit)", () => {
		const samples = [
			"Jobo knyga 1:1",
			"Jobo 1:1",
			"Job 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (lit)", () => {
		assert.equal(p.parse("Psalmių knyga 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Psalmynas 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Ps 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Psalmė 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Psalmės 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (lit)", () => {
		const samples = [
			"Psalmių knyga 1:1",
			"Psalmynas 1:1",
			"Ps 1:1",
			"Psalmė 1:1",
			"Psalmės 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (lit)", () => {
		assert.equal(p.parse("Patarlių knyga 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Patarlės 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Pat 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (lit)", () => {
		const samples = [
			"Patarlių knyga 1:1",
			"Patarlės 1:1",
			"Pat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (lit)", () => {
		assert.equal(p.parse("Ekleziasto knyga 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Mokytojo 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Mok 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (lit)", () => {
		const samples = [
			"Ekleziasto knyga 1:1",
			"Mokytojo 1:1",
			"Mok 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (lit)", () => {
		assert.equal(p.parse("Giesmių giesmės 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Giesmių giesmė 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Gg 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (lit)", () => {
		const samples = [
			"Giesmių giesmės 1:1",
			"Giesmių giesmė 1:1",
			"Gg 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (lit)", () => {
		assert.equal(p.parse("Jeremijo pranašystė 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jeremijo 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (lit)", () => {
		const samples = [
			"Jeremijo pranašystė 1:1",
			"Jeremijo 1:1",
			"Jer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (lit)", () => {
		assert.equal(p.parse("Ezechielio pranašystė 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezechielio 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ez 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (lit)", () => {
		const samples = [
			"Ezechielio pranašystė 1:1",
			"Ezechielio 1:1",
			"Ez 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (lit)", () => {
		assert.equal(p.parse("Ozėjo pranašystė 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Ozėjo 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Oz 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (lit)", () => {
		const samples = [
			"Ozėjo pranašystė 1:1",
			"Ozėjo 1:1",
			"Oz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (lit)", () => {
		assert.equal(p.parse("Joelio pranašystė 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Joelio 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Jl 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (lit)", () => {
		const samples = [
			"Joelio pranašystė 1:1",
			"Joelio 1:1",
			"Jl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (lit)", () => {
		assert.equal(p.parse("Amoso pranašystė 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amoso 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Am 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (lit)", () => {
		const samples = [
			"Amoso pranašystė 1:1",
			"Amoso 1:1",
			"Am 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (lit)", () => {
		assert.equal(p.parse("Abdijo pranašystė 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Abdijo 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Abd 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (lit)", () => {
		const samples = [
			"Abdijo pranašystė 1:1",
			"Abdijo 1:1",
			"Abd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (lit)", () => {
		assert.equal(p.parse("Jonos pranašystė 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jonos 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jon 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (lit)", () => {
		const samples = [
			"Jonos pranašystė 1:1",
			"Jonos 1:1",
			"Jon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (lit)", () => {
		assert.equal(p.parse("Michėjo pranašystė 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Michėjo 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mch 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (lit)", () => {
		const samples = [
			"Michėjo pranašystė 1:1",
			"Michėjo 1:1",
			"Mch 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (lit)", () => {
		assert.equal(p.parse("Nahumo pranašystė 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nahumo 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (lit)", () => {
		const samples = [
			"Nahumo pranašystė 1:1",
			"Nahumo 1:1",
			"Nah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (lit)", () => {
		assert.equal(p.parse("Habakuko pranašystė 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Habakuko 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (lit)", () => {
		const samples = [
			"Habakuko pranašystė 1:1",
			"Habakuko 1:1",
			"Hab 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (lit)", () => {
		assert.equal(p.parse("Sofonijo pranašystė 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sofonijo 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sof 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (lit)", () => {
		const samples = [
			"Sofonijo pranašystė 1:1",
			"Sofonijo 1:1",
			"Sof 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (lit)", () => {
		assert.equal(p.parse("Agėjo pranašystė 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Agėjo 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Ag 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (lit)", () => {
		const samples = [
			"Agėjo pranašystė 1:1",
			"Agėjo 1:1",
			"Ag 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (lit)", () => {
		assert.equal(p.parse("Zacharijo pranašystė 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zacharijo 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zch 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (lit)", () => {
		const samples = [
			"Zacharijo pranašystė 1:1",
			"Zacharijo 1:1",
			"Zch 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (lit)", () => {
		assert.equal(p.parse("Malachijo pranašystė 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Malachijo 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (lit)", () => {
		const samples = [
			"Malachijo pranašystė 1:1",
			"Malachijo 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (lit)", () => {
		assert.equal(p.parse("Evangelija pagal Matą 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mato 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mt 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (lit)", () => {
		const samples = [
			"Evangelija pagal Matą 1:1",
			"Mato 1:1",
			"Mt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (lit)", () => {
		assert.equal(p.parse("Evangelija pagal Morkų 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Morkaus 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mk 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (lit)", () => {
		const samples = [
			"Evangelija pagal Morkų 1:1",
			"Morkaus 1:1",
			"Mk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (lit)", () => {
		assert.equal(p.parse("Evangelija pagal Luką 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luko 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (lit)", () => {
		const samples = [
			"Evangelija pagal Luką 1:1",
			"Luko 1:1",
			"Lk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (lit)", () => {
		assert.equal(p.parse("Trečiasis Jono laiškas 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Jono 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Jn 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (lit)", () => {
		const samples = [
			"Trečiasis Jono laiškas 1:1",
			"3 Jono 1:1",
			"3 Jn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (lit)", () => {
		assert.equal(p.parse("1 Jono laiškas 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Jono 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Jn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jono laiškas 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jono 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Pirmasis Jono laiškas 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Pirmasis Jono 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Pirmasis Jn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Pirmasis. Jono laiškas 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Pirmasis. Jono 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Pirmasis. Jn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Pirmoji Jono laiškas 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Pirmoji Jono 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Pirmoji Jn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Pirmoji. Jono laiškas 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Pirmoji. Jono 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Pirmoji. Jn 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (lit)", () => {
		const samples = [
			"1 Jono laiškas 1:1",
			"1 Jono 1:1",
			"1 Jn 1:1",
			"1. Jono laiškas 1:1",
			"1. Jono 1:1",
			"1. Jn 1:1",
			"Pirmasis Jono laiškas 1:1",
			"Pirmasis Jono 1:1",
			"Pirmasis Jn 1:1",
			"Pirmasis. Jono laiškas 1:1",
			"Pirmasis. Jono 1:1",
			"Pirmasis. Jn 1:1",
			"Pirmoji Jono laiškas 1:1",
			"Pirmoji Jono 1:1",
			"Pirmoji Jn 1:1",
			"Pirmoji. Jono laiškas 1:1",
			"Pirmoji. Jono 1:1",
			"Pirmoji. Jn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (lit)", () => {
		assert.equal(p.parse("2 Jono laiškas 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Jono 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Jn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jono laiškas 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jono 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Antrasis Jono laiškas 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Antrasis Jono 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Antrasis Jn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Antrasis. Jono laiškas 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Antrasis. Jono 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Antrasis. Jn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Antroji Jono laiškas 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Antroji Jono 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Antroji Jn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Antroji. Jono laiškas 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Antroji. Jono 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Antroji. Jn 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (lit)", () => {
		const samples = [
			"2 Jono laiškas 1:1",
			"2 Jono 1:1",
			"2 Jn 1:1",
			"2. Jono laiškas 1:1",
			"2. Jono 1:1",
			"2. Jn 1:1",
			"Antrasis Jono laiškas 1:1",
			"Antrasis Jono 1:1",
			"Antrasis Jn 1:1",
			"Antrasis. Jono laiškas 1:1",
			"Antrasis. Jono 1:1",
			"Antrasis. Jn 1:1",
			"Antroji Jono laiškas 1:1",
			"Antroji Jono 1:1",
			"Antroji Jn 1:1",
			"Antroji. Jono laiškas 1:1",
			"Antroji. Jono 1:1",
			"Antroji. Jn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (lit)", () => {
		assert.equal(p.parse("Evangelija pagal Joną 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jono 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jn 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (lit)", () => {
		const samples = [
			"Evangelija pagal Joną 1:1",
			"Jono 1:1",
			"Jn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (lit)", () => {
		assert.equal(p.parse("Apaštalų darbai 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Apd 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (lit)", () => {
		const samples = [
			"Apaštalų darbai 1:1",
			"Apd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (lit)", () => {
		assert.equal(p.parse("Laiškas Romiečiams 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Romiečiams 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (lit)", () => {
		const samples = [
			"Laiškas Romiečiams 1:1",
			"Romiečiams 1:1",
			"Rom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (lit)", () => {
		assert.equal(p.parse("1 laiškas Korintiečiams 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Korintiečiams 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. laiškas Korintiečiams 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korintiečiams 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Pirmasis laiškas Korintiečiams 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Pirmasis Korintiečiams 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Pirmasis Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Pirmasis. laiškas Korintiečiams 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Pirmasis. Korintiečiams 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Pirmasis. Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Pirmoji laiškas Korintiečiams 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Pirmoji Korintiečiams 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Pirmoji Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Pirmoji. laiškas Korintiečiams 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Pirmoji. Korintiečiams 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Pirmoji. Kor 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (lit)", () => {
		const samples = [
			"1 laiškas Korintiečiams 1:1",
			"1 Korintiečiams 1:1",
			"1 Kor 1:1",
			"1. laiškas Korintiečiams 1:1",
			"1. Korintiečiams 1:1",
			"1. Kor 1:1",
			"Pirmasis laiškas Korintiečiams 1:1",
			"Pirmasis Korintiečiams 1:1",
			"Pirmasis Kor 1:1",
			"Pirmasis. laiškas Korintiečiams 1:1",
			"Pirmasis. Korintiečiams 1:1",
			"Pirmasis. Kor 1:1",
			"Pirmoji laiškas Korintiečiams 1:1",
			"Pirmoji Korintiečiams 1:1",
			"Pirmoji Kor 1:1",
			"Pirmoji. laiškas Korintiečiams 1:1",
			"Pirmoji. Korintiečiams 1:1",
			"Pirmoji. Kor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (lit)", () => {
		assert.equal(p.parse("2 laiškas Korintiečiams 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Korintiečiams 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. laiškas Korintiečiams 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korintiečiams 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Antrasis laiškas Korintiečiams 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Antrasis Korintiečiams 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Antrasis Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Antrasis. laiškas Korintiečiams 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Antrasis. Korintiečiams 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Antrasis. Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Antroji laiškas Korintiečiams 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Antroji Korintiečiams 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Antroji Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Antroji. laiškas Korintiečiams 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Antroji. Korintiečiams 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Antroji. Kor 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (lit)", () => {
		const samples = [
			"2 laiškas Korintiečiams 1:1",
			"2 Korintiečiams 1:1",
			"2 Kor 1:1",
			"2. laiškas Korintiečiams 1:1",
			"2. Korintiečiams 1:1",
			"2. Kor 1:1",
			"Antrasis laiškas Korintiečiams 1:1",
			"Antrasis Korintiečiams 1:1",
			"Antrasis Kor 1:1",
			"Antrasis. laiškas Korintiečiams 1:1",
			"Antrasis. Korintiečiams 1:1",
			"Antrasis. Kor 1:1",
			"Antroji laiškas Korintiečiams 1:1",
			"Antroji Korintiečiams 1:1",
			"Antroji Kor 1:1",
			"Antroji. laiškas Korintiečiams 1:1",
			"Antroji. Korintiečiams 1:1",
			"Antroji. Kor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (lit)", () => {
		assert.equal(p.parse("Laiškas Kolosiečiams 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kolosiečiams 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (lit)", () => {
		const samples = [
			"Laiškas Kolosiečiams 1:1",
			"Kolosiečiams 1:1",
			"Kol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (lit)", () => {
		assert.equal(p.parse("Laiškas Galatams 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Galatams 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (lit)", () => {
		const samples = [
			"Laiškas Galatams 1:1",
			"Galatams 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (lit)", () => {
		assert.equal(p.parse("Laiškas Efeziečiams 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efeziečiams 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ef 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (lit)", () => {
		const samples = [
			"Laiškas Efeziečiams 1:1",
			"Efeziečiams 1:1",
			"Ef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (lit)", () => {
		assert.equal(p.parse("Laiškas Filipiečiams 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filipiečiams 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fil 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (lit)", () => {
		const samples = [
			"Laiškas Filipiečiams 1:1",
			"Filipiečiams 1:1",
			"Fil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (lit)", () => {
		assert.equal(p.parse("1 laiškas Tesalonikiečiams 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tesalonikiečiams 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. laiškas Tesalonikiečiams 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesalonikiečiams 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Pirmasis laiškas Tesalonikiečiams 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Pirmasis Tesalonikiečiams 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Pirmasis Tes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Pirmasis. laiškas Tesalonikiečiams 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Pirmasis. Tesalonikiečiams 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Pirmasis. Tes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Pirmoji laiškas Tesalonikiečiams 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Pirmoji Tesalonikiečiams 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Pirmoji Tes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Pirmoji. laiškas Tesalonikiečiams 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Pirmoji. Tesalonikiečiams 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Pirmoji. Tes 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (lit)", () => {
		const samples = [
			"1 laiškas Tesalonikiečiams 1:1",
			"1 Tesalonikiečiams 1:1",
			"1 Tes 1:1",
			"1. laiškas Tesalonikiečiams 1:1",
			"1. Tesalonikiečiams 1:1",
			"1. Tes 1:1",
			"Pirmasis laiškas Tesalonikiečiams 1:1",
			"Pirmasis Tesalonikiečiams 1:1",
			"Pirmasis Tes 1:1",
			"Pirmasis. laiškas Tesalonikiečiams 1:1",
			"Pirmasis. Tesalonikiečiams 1:1",
			"Pirmasis. Tes 1:1",
			"Pirmoji laiškas Tesalonikiečiams 1:1",
			"Pirmoji Tesalonikiečiams 1:1",
			"Pirmoji Tes 1:1",
			"Pirmoji. laiškas Tesalonikiečiams 1:1",
			"Pirmoji. Tesalonikiečiams 1:1",
			"Pirmoji. Tes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (lit)", () => {
		assert.equal(p.parse("2 laiškas Tesalonikiečiams 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tesalonikiečiams 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. laiškas Tesalonikiečiams 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesalonikiečiams 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Antrasis laiškas Tesalonikiečiams 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Antrasis Tesalonikiečiams 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Antrasis Tes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Antrasis. laiškas Tesalonikiečiams 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Antrasis. Tesalonikiečiams 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Antrasis. Tes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Antroji laiškas Tesalonikiečiams 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Antroji Tesalonikiečiams 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Antroji Tes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Antroji. laiškas Tesalonikiečiams 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Antroji. Tesalonikiečiams 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Antroji. Tes 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (lit)", () => {
		const samples = [
			"2 laiškas Tesalonikiečiams 1:1",
			"2 Tesalonikiečiams 1:1",
			"2 Tes 1:1",
			"2. laiškas Tesalonikiečiams 1:1",
			"2. Tesalonikiečiams 1:1",
			"2. Tes 1:1",
			"Antrasis laiškas Tesalonikiečiams 1:1",
			"Antrasis Tesalonikiečiams 1:1",
			"Antrasis Tes 1:1",
			"Antrasis. laiškas Tesalonikiečiams 1:1",
			"Antrasis. Tesalonikiečiams 1:1",
			"Antrasis. Tes 1:1",
			"Antroji laiškas Tesalonikiečiams 1:1",
			"Antroji Tesalonikiečiams 1:1",
			"Antroji Tes 1:1",
			"Antroji. laiškas Tesalonikiečiams 1:1",
			"Antroji. Tesalonikiečiams 1:1",
			"Antroji. Tes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (lit)", () => {
		assert.equal(p.parse("1 laiškas Timotiejui 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timotiejui 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. laiškas Timotiejui 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timotiejui 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Pirmasis laiškas Timotiejui 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Pirmasis Timotiejui 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Pirmasis Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Pirmasis. laiškas Timotiejui 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Pirmasis. Timotiejui 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Pirmasis. Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Pirmoji laiškas Timotiejui 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Pirmoji Timotiejui 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Pirmoji Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Pirmoji. laiškas Timotiejui 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Pirmoji. Timotiejui 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Pirmoji. Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (lit)", () => {
		const samples = [
			"1 laiškas Timotiejui 1:1",
			"1 Timotiejui 1:1",
			"1 Tim 1:1",
			"1. laiškas Timotiejui 1:1",
			"1. Timotiejui 1:1",
			"1. Tim 1:1",
			"Pirmasis laiškas Timotiejui 1:1",
			"Pirmasis Timotiejui 1:1",
			"Pirmasis Tim 1:1",
			"Pirmasis. laiškas Timotiejui 1:1",
			"Pirmasis. Timotiejui 1:1",
			"Pirmasis. Tim 1:1",
			"Pirmoji laiškas Timotiejui 1:1",
			"Pirmoji Timotiejui 1:1",
			"Pirmoji Tim 1:1",
			"Pirmoji. laiškas Timotiejui 1:1",
			"Pirmoji. Timotiejui 1:1",
			"Pirmoji. Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (lit)", () => {
		assert.equal(p.parse("2 laiškas Timotiejui 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timotiejui 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. laiškas Timotiejui 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timotiejui 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Antrasis laiškas Timotiejui 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Antrasis Timotiejui 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Antrasis Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Antrasis. laiškas Timotiejui 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Antrasis. Timotiejui 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Antrasis. Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Antroji laiškas Timotiejui 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Antroji Timotiejui 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Antroji Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Antroji. laiškas Timotiejui 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Antroji. Timotiejui 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Antroji. Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (lit)", () => {
		const samples = [
			"2 laiškas Timotiejui 1:1",
			"2 Timotiejui 1:1",
			"2 Tim 1:1",
			"2. laiškas Timotiejui 1:1",
			"2. Timotiejui 1:1",
			"2. Tim 1:1",
			"Antrasis laiškas Timotiejui 1:1",
			"Antrasis Timotiejui 1:1",
			"Antrasis Tim 1:1",
			"Antrasis. laiškas Timotiejui 1:1",
			"Antrasis. Timotiejui 1:1",
			"Antrasis. Tim 1:1",
			"Antroji laiškas Timotiejui 1:1",
			"Antroji Timotiejui 1:1",
			"Antroji Tim 1:1",
			"Antroji. laiškas Timotiejui 1:1",
			"Antroji. Timotiejui 1:1",
			"Antroji. Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (lit)", () => {
		assert.equal(p.parse("Laiškas Titui 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Titui 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (lit)", () => {
		const samples = [
			"Laiškas Titui 1:1",
			"Titui 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (lit)", () => {
		assert.equal(p.parse("Laiškas Filemonui 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filemonui 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Fm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (lit)", () => {
		const samples = [
			"Laiškas Filemonui 1:1",
			"Filemonui 1:1",
			"Fm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (lit)", () => {
		assert.equal(p.parse("Laiškas Hebrajams 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hebrajams 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hbr 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (lit)", () => {
		const samples = [
			"Laiškas Hebrajams 1:1",
			"Hebrajams 1:1",
			"Hbr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (lit)", () => {
		assert.equal(p.parse("Jokūbo laiškas 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jokūbo 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jok 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (lit)", () => {
		const samples = [
			"Jokūbo laiškas 1:1",
			"Jokūbo 1:1",
			"Jok 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (lit)", () => {
		assert.equal(p.parse("1 Petro laiškas 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Petro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pt 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Petro laiškas 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Petro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pt 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Pirmasis Petro laiškas 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Pirmasis Petro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Pirmasis Pt 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Pirmasis. Petro laiškas 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Pirmasis. Petro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Pirmasis. Pt 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Pirmoji Petro laiškas 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Pirmoji Petro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Pirmoji Pt 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Pirmoji. Petro laiškas 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Pirmoji. Petro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Pirmoji. Pt 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (lit)", () => {
		const samples = [
			"1 Petro laiškas 1:1",
			"1 Petro 1:1",
			"1 Pt 1:1",
			"1. Petro laiškas 1:1",
			"1. Petro 1:1",
			"1. Pt 1:1",
			"Pirmasis Petro laiškas 1:1",
			"Pirmasis Petro 1:1",
			"Pirmasis Pt 1:1",
			"Pirmasis. Petro laiškas 1:1",
			"Pirmasis. Petro 1:1",
			"Pirmasis. Pt 1:1",
			"Pirmoji Petro laiškas 1:1",
			"Pirmoji Petro 1:1",
			"Pirmoji Pt 1:1",
			"Pirmoji. Petro laiškas 1:1",
			"Pirmoji. Petro 1:1",
			"Pirmoji. Pt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (lit)", () => {
		assert.equal(p.parse("2 Petro laiškas 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Petro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pt 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Petro laiškas 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Petro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pt 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Antrasis Petro laiškas 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Antrasis Petro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Antrasis Pt 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Antrasis. Petro laiškas 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Antrasis. Petro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Antrasis. Pt 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Antroji Petro laiškas 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Antroji Petro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Antroji Pt 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Antroji. Petro laiškas 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Antroji. Petro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Antroji. Pt 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (lit)", () => {
		const samples = [
			"2 Petro laiškas 1:1",
			"2 Petro 1:1",
			"2 Pt 1:1",
			"2. Petro laiškas 1:1",
			"2. Petro 1:1",
			"2. Pt 1:1",
			"Antrasis Petro laiškas 1:1",
			"Antrasis Petro 1:1",
			"Antrasis Pt 1:1",
			"Antrasis. Petro laiškas 1:1",
			"Antrasis. Petro 1:1",
			"Antrasis. Pt 1:1",
			"Antroji Petro laiškas 1:1",
			"Antroji Petro 1:1",
			"Antroji Pt 1:1",
			"Antroji. Petro laiškas 1:1",
			"Antroji. Petro 1:1",
			"Antroji. Pt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (lit)", () => {
		assert.equal(p.parse("Judo laiškas 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Judo 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jud 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (lit)", () => {
		const samples = [
			"Judo laiškas 1:1",
			"Judo 1:1",
			"Jud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (lit)", () => {
		assert.equal(p.parse("Tobito 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tob 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (lit)", () => {
		const samples = [
			"Tobito 1:1",
			"Tob 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (lit)", () => {
		assert.equal(p.parse("Juditos 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Jdt 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (lit)", () => {
		const samples = [
			"Juditos 1:1",
			"Jdt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (lit)", () => {
		assert.equal(p.parse("Barucho 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Bar 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (lit)", () => {
		const samples = [
			"Barucho 1:1",
			"Bar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (lit)", () => {
		assert.equal(p.parse("1 Makabiejų 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Mak 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Makabiejų 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Mak 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Pirmasis Makabiejų 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Pirmasis Mak 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Pirmasis. Makabiejų 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Pirmasis. Mak 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Pirmoji Makabiejų 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Pirmoji Mak 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Pirmoji. Makabiejų 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Pirmoji. Mak 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (lit)", () => {
		const samples = [
			"1 Makabiejų 1:1",
			"1 Mak 1:1",
			"1. Makabiejų 1:1",
			"1. Mak 1:1",
			"Pirmasis Makabiejų 1:1",
			"Pirmasis Mak 1:1",
			"Pirmasis. Makabiejų 1:1",
			"Pirmasis. Mak 1:1",
			"Pirmoji Makabiejų 1:1",
			"Pirmoji Mak 1:1",
			"Pirmoji. Makabiejų 1:1",
			"Pirmoji. Mak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (lit)", () => {
		assert.equal(p.parse("2 Makabiejų 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Mak 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Makabiejų 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Mak 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Antrasis Makabiejų 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Antrasis Mak 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Antrasis. Makabiejų 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Antrasis. Mak 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Antroji Makabiejų 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Antroji Mak 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Antroji. Makabiejų 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Antroji. Mak 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (lit)", () => {
		const samples = [
			"2 Makabiejų 1:1",
			"2 Mak 1:1",
			"2. Makabiejų 1:1",
			"2. Mak 1:1",
			"Antrasis Makabiejų 1:1",
			"Antrasis Mak 1:1",
			"Antrasis. Makabiejų 1:1",
			"Antrasis. Mak 1:1",
			"Antroji Makabiejų 1:1",
			"Antroji Mak 1:1",
			"Antroji. Makabiejų 1:1",
			"Antroji. Mak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (lit)", () => {
		assert.equal(p.parse("Danieliaus pranašystė 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Danieliaus 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (lit)", () => {
		const samples = [
			"Danieliaus pranašystė 1:1",
			"Danieliaus 1:1",
			"Dan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book GkEsth (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (lit)", () => {
		assert.equal(p.parse("Esteros (graikiškoji) 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("Est(g) 1:1").osis(), "GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (lit)", () => {
		const samples = [
			"Esteros (graikiškoji) 1:1",
			"Est(g) 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (lit)", () => {
		assert.equal(p.parse("Esteros knyga 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Esteros 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Est 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (lit)", () => {
		const samples = [
			"Esteros knyga 1:1",
			"Esteros 1:1",
			"Est 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle titles (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle titles (lit)", () => {
		assert.equal(p.parse("Ps 3 title, 4:2, 5:title").osis(), "Ps.3.1,Ps.4.2,Ps.5.1");
	});
});
describe("Parser helper should handle book ranges (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (lit)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jono laiškas - Trečiasis Jono laiškas").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jono laiškas – Trečiasis Jono laiškas").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jono laiškas — Trečiasis Jono laiškas").osis(), "1John.1-3John.1");
	});
});
describe("Custom tests (lit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle custom tests", () => {
		assert.equal(p.parse("23 psalmė").osis(), "Ps.23");
		assert.deepEqual(p.parse("23 psalmė").osis_and_indices().map((found) => found.indices), [[0,9]]);
	});
});
