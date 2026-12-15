import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/zul.js";

describe("Localized book Gen (zul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (zul)", () => {
		assert.equal(p.parse("Igenesisi 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Ugenesise 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Igen. 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gen. 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (zul)", () => {
		const samples = [
			"Igenesisi 1:1",
			"Ugenesise 1:1",
			"Igen. 1:1",
			"Gen. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (zul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (zul)", () => {
		assert.equal(p.parse("I-Eksodusi 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("U-Eksodusi 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Ueksodusi 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("I-Eks. 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Eks. 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (zul)", () => {
		const samples = [
			"I-Eksodusi 1:1",
			"U-Eksodusi 1:1",
			"Ueksodusi 1:1",
			"I-Eks. 1:1",
			"Eks. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (zul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (zul)", () => {
		assert.equal(p.parse("Ilevithikhusi 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Ulevitikusi 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Ilev. 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lev. 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (zul)", () => {
		const samples = [
			"Ilevithikhusi 1:1",
			"Ulevitikusi 1:1",
			"Ilev. 1:1",
			"Lev. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (zul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (zul)", () => {
		assert.equal(p.parse("iNumeri 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Unumeri 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Inum. 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Num. 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (zul)", () => {
		const samples = [
			"iNumeri 1:1",
			"Unumeri 1:1",
			"Inum. 1:1",
			"Num. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (zul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (zul)", () => {
		assert.equal(p.parse("IsiLilo 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Isil. 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (zul)", () => {
		const samples = [
			"IsiLilo 1:1",
			"Isil. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (zul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (zul)", () => {
		assert.equal(p.parse("IsAmbulo 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("IsAmb. 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Isam. 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (zul)", () => {
		const samples = [
			"IsAmbulo 1:1",
			"IsAmb. 1:1",
			"Isam. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (zul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (zul)", () => {
		assert.equal(p.parse("Idutheronomi 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Uduteronomi 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Idut. 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Dut. 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (zul)", () => {
		const samples = [
			"Idutheronomi 1:1",
			"Uduteronomi 1:1",
			"Idut. 1:1",
			"Dut. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (zul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (zul)", () => {
		assert.equal(p.parse("Ujoshuwa 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Josh. 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Ujos. 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (zul)", () => {
		const samples = [
			"Ujoshuwa 1:1",
			"Josh. 1:1",
			"Ujos. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (zul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (zul)", () => {
		assert.equal(p.parse("AbAhluleli 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Abehluleli 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("AbAhl. 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Abehl. 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (zul)", () => {
		const samples = [
			"AbAhluleli 1:1",
			"Abehluleli 1:1",
			"AbAhl. 1:1",
			"Abehl. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (zul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (zul)", () => {
		assert.equal(p.parse("uRuthe 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Uruthi 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Ruthe 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Urut. 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (zul)", () => {
		const samples = [
			"uRuthe 1:1",
			"Uruthi 1:1",
			"Ruthe 1:1",
			"Urut. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (zul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (zul)", () => {
		assert.equal(p.parse("U-Isaya 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("U-Izaya 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("U-Iza. 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isaya 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (zul)", () => {
		const samples = [
			"U-Isaya 1:1",
			"U-Izaya 1:1",
			"U-Iza. 1:1",
			"Isaya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (zul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (zul)", () => {
		assert.equal(p.parse("1 Usamuweli 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Samuweli 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Usam. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sam. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Usamuweli 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuweli 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Usam. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sam. 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (zul)", () => {
		const samples = [
			"1 Usamuweli 1:1",
			"1 Samuweli 1:1",
			"1 Usam. 1:1",
			"1 Sam. 1:1",
			"1. Usamuweli 1:1",
			"1. Samuweli 1:1",
			"1. Usam. 1:1",
			"1. Sam. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (zul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (zul)", () => {
		assert.equal(p.parse("2 Usamuweli 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Samuweli 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Usam. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sam. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Usamuweli 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuweli 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Usam. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sam. 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (zul)", () => {
		const samples = [
			"2 Usamuweli 1:1",
			"2 Samuweli 1:1",
			"2 Usam. 1:1",
			"2 Sam. 1:1",
			"2. Usamuweli 1:1",
			"2. Samuweli 1:1",
			"2. Usam. 1:1",
			"2. Sam. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (zul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (zul)", () => {
		assert.equal(p.parse("1 Amakhosi 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 AmaKh. 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Amak. 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Amakhosi 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. AmaKh. 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Amak. 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (zul)", () => {
		const samples = [
			"1 Amakhosi 1:1",
			"1 AmaKh. 1:1",
			"1 Amak. 1:1",
			"1. Amakhosi 1:1",
			"1. AmaKh. 1:1",
			"1. Amak. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (zul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (zul)", () => {
		assert.equal(p.parse("2 Amakhosi 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 AmaKh. 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Amak. 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Amakhosi 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. AmaKh. 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Amak. 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (zul)", () => {
		const samples = [
			"2 Amakhosi 1:1",
			"2 AmaKh. 1:1",
			"2 Amak. 1:1",
			"2. Amakhosi 1:1",
			"2. AmaKh. 1:1",
			"2. Amak. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (zul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (zul)", () => {
		assert.equal(p.parse("1 Izikhronike 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 IziKronike 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 IziKr. 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Izik. 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Izikhronike 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. IziKronike 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. IziKr. 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Izik. 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (zul)", () => {
		const samples = [
			"1 Izikhronike 1:1",
			"1 IziKronike 1:1",
			"1 IziKr. 1:1",
			"1 Izik. 1:1",
			"1. Izikhronike 1:1",
			"1. IziKronike 1:1",
			"1. IziKr. 1:1",
			"1. Izik. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (zul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (zul)", () => {
		assert.equal(p.parse("2 Izikhronike 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 IziKronike 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 IziKr. 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Izik. 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Izikhronike 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. IziKronike 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. IziKr. 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Izik. 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (zul)", () => {
		const samples = [
			"2 Izikhronike 1:1",
			"2 IziKronike 1:1",
			"2 IziKr. 1:1",
			"2 Izik. 1:1",
			"2. Izikhronike 1:1",
			"2. IziKronike 1:1",
			"2. IziKr. 1:1",
			"2. Izik. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (zul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (zul)", () => {
		assert.equal(p.parse("U-Ezr. 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("U-Ezra 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezra 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (zul)", () => {
		const samples = [
			"U-Ezr. 1:1",
			"U-Ezra 1:1",
			"Ezra 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (zul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (zul)", () => {
		assert.equal(p.parse("uNehemiya 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Uneh. 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh. 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (zul)", () => {
		const samples = [
			"uNehemiya 1:1",
			"Uneh. 1:1",
			"Neh. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (zul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (zul)", () => {
		assert.equal(p.parse("U-Esteri 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Esteri 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("U-Est. 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Est. 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (zul)", () => {
		const samples = [
			"U-Esteri 1:1",
			"Esteri 1:1",
			"U-Est. 1:1",
			"Est. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (zul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (zul)", () => {
		assert.equal(p.parse("Ujob. 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Ujobe 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Jobe 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (zul)", () => {
		const samples = [
			"Ujob. 1:1",
			"Ujobe 1:1",
			"Jobe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (zul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (zul)", () => {
		assert.equal(p.parse("AmaHubo 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("AmaH. 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Ihubo 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (zul)", () => {
		const samples = [
			"AmaHubo 1:1",
			"AmaH. 1:1",
			"Ihubo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (zul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (zul)", () => {
		assert.equal(p.parse("Izaga zikaSolomoni 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Izag. 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("IzAga 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("IzA. 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (zul)", () => {
		const samples = [
			"Izaga zikaSolomoni 1:1",
			"Izag. 1:1",
			"IzAga 1:1",
			"IzA. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (zul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (zul)", () => {
		assert.equal(p.parse("UmShumayeli 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Shum. 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Umsh. 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (zul)", () => {
		const samples = [
			"UmShumayeli 1:1",
			"Shum. 1:1",
			"Umsh. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (zul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (zul)", () => {
		assert.equal(p.parse("Isihlabelelelo Sezihlabelelo 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("IsiHlabelelo seziHlabelelo 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("IsiHlab. 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Isihl. 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (zul)", () => {
		const samples = [
			"Isihlabelelelo Sezihlabelelo 1:1",
			"IsiHlabelelo seziHlabelelo 1:1",
			"IsiHlab. 1:1",
			"Isihl. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (zul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (zul)", () => {
		assert.equal(p.parse("Ujeremiya 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Ujer. 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer. 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (zul)", () => {
		const samples = [
			"Ujeremiya 1:1",
			"Ujer. 1:1",
			"Jer. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (zul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (zul)", () => {
		assert.equal(p.parse("Uhezekeli 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Uhez. 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Hez. 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (zul)", () => {
		const samples = [
			"Uhezekeli 1:1",
			"Uhez. 1:1",
			"Hez. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (zul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (zul)", () => {
		assert.equal(p.parse("uDaniyeli 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Udan. 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan. 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (zul)", () => {
		const samples = [
			"uDaniyeli 1:1",
			"Udan. 1:1",
			"Dan. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (zul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (zul)", () => {
		assert.equal(p.parse("uHoseya 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Uhoziya 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hoseya 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Uhoz. 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos. 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (zul)", () => {
		const samples = [
			"uHoseya 1:1",
			"Uhoziya 1:1",
			"Hoseya 1:1",
			"Uhoz. 1:1",
			"Hos. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (zul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (zul)", () => {
		assert.equal(p.parse("Ujoweli 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Joweli 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Ujow. 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (zul)", () => {
		const samples = [
			"Ujoweli 1:1",
			"Joweli 1:1",
			"Ujow. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (zul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (zul)", () => {
		assert.equal(p.parse("U-Amose 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("U-Amo. 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Am. 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (zul)", () => {
		const samples = [
			"U-Amose 1:1",
			"U-Amo. 1:1",
			"Am. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (zul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (zul)", () => {
		assert.equal(p.parse("U-Obhadiya 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("U-Obadiya 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obadiya 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("U-Obh. 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Ob. 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (zul)", () => {
		const samples = [
			"U-Obhadiya 1:1",
			"U-Obadiya 1:1",
			"Obadiya 1:1",
			"U-Obh. 1:1",
			"Ob. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (zul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (zul)", () => {
		assert.equal(p.parse("Ujon. 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("uJona 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jona 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (zul)", () => {
		const samples = [
			"Ujon. 1:1",
			"uJona 1:1",
			"Jona 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (zul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (zul)", () => {
		assert.equal(p.parse("Umikha 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Umik. 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("uMika 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mika 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (zul)", () => {
		const samples = [
			"Umikha 1:1",
			"Umik. 1:1",
			"uMika 1:1",
			"Mika 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (zul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (zul)", () => {
		assert.equal(p.parse("uNahume 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Unahumi 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Unah. 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah. 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (zul)", () => {
		const samples = [
			"uNahume 1:1",
			"Unahumi 1:1",
			"Unah. 1:1",
			"Nah. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (zul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (zul)", () => {
		assert.equal(p.parse("uHabhakuki 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Uhabakuki 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Uhab. 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab. 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (zul)", () => {
		const samples = [
			"uHabhakuki 1:1",
			"Uhabakuki 1:1",
			"Uhab. 1:1",
			"Hab. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (zul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (zul)", () => {
		assert.equal(p.parse("uZefaniya 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Uzef. 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zef. 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (zul)", () => {
		const samples = [
			"uZefaniya 1:1",
			"Uzef. 1:1",
			"Zef. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (zul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (zul)", () => {
		assert.equal(p.parse("uHagayi 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hagayi 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Uhag. 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag. 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (zul)", () => {
		const samples = [
			"uHagayi 1:1",
			"Hagayi 1:1",
			"Uhag. 1:1",
			"Hag. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (zul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (zul)", () => {
		assert.equal(p.parse("Uzakhariya 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Uzakariya 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Uzak. 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zak. 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (zul)", () => {
		const samples = [
			"Uzakhariya 1:1",
			"Uzakariya 1:1",
			"Uzak. 1:1",
			"Zak. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (zul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (zul)", () => {
		assert.equal(p.parse("Umalakhi 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("uMalaki 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Umal. 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal. 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (zul)", () => {
		const samples = [
			"Umalakhi 1:1",
			"uMalaki 1:1",
			"Umal. 1:1",
			"Mal. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (zul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (zul)", () => {
		assert.equal(p.parse("NgokukaMathewu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mathewu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Math. 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat. 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (zul)", () => {
		const samples = [
			"NgokukaMathewu 1:1",
			"Mathewu 1:1",
			"Math. 1:1",
			"Mat. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (zul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (zul)", () => {
		assert.equal(p.parse("NgokukaMakhu 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("NgokukaMarku 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mark. 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Marku 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mak. 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (zul)", () => {
		const samples = [
			"NgokukaMakhu 1:1",
			"NgokukaMarku 1:1",
			"Mark. 1:1",
			"Marku 1:1",
			"Mak. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (zul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (zul)", () => {
		assert.equal(p.parse("NgokukaLuka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk. 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luka 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (zul)", () => {
		const samples = [
			"NgokukaLuka 1:1",
			"Luk. 1:1",
			"Luka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (zul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (zul)", () => {
		assert.equal(p.parse("3 Kajohane 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Joh. 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (zul)", () => {
		const samples = [
			"3 Kajohane 1:1",
			"3 Joh. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (zul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (zul)", () => {
		assert.equal(p.parse("1 KaJohane 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Joh. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. KaJohane 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Joh. 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (zul)", () => {
		const samples = [
			"1 KaJohane 1:1",
			"1 Joh. 1:1",
			"1. KaJohane 1:1",
			"1. Joh. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (zul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (zul)", () => {
		assert.equal(p.parse("2 Kajohane 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Joh. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Kajohane 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Joh. 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (zul)", () => {
		const samples = [
			"2 Kajohane 1:1",
			"2 Joh. 1:1",
			"2. Kajohane 1:1",
			"2. Joh. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (zul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (zul)", () => {
		assert.equal(p.parse("NgokukaJohane 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Johane 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Joh. 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (zul)", () => {
		const samples = [
			"NgokukaJohane 1:1",
			"Johane 1:1",
			"Joh. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (zul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (zul)", () => {
		assert.equal(p.parse("IzEnzo 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Izen. 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("IzE. 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (zul)", () => {
		const samples = [
			"IzEnzo 1:1",
			"Izen. 1:1",
			"IzE. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (zul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (zul)", () => {
		assert.equal(p.parse("Kwabase Roma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("KwabaseRoma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom. 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (zul)", () => {
		const samples = [
			"Kwabase Roma 1:1",
			"KwabaseRoma 1:1",
			"Rom. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (zul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (zul)", () => {
		assert.equal(p.parse("1 KwabaseKhorinte 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kwabasekorinte 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kho. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kor. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. KwabaseKhorinte 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kwabasekorinte 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kho. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kor. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (zul)", () => {
		const samples = [
			"1 KwabaseKhorinte 1:1",
			"1 Kwabasekorinte 1:1",
			"1 Kho. 1:1",
			"1 Kor. 1:1",
			"1. KwabaseKhorinte 1:1",
			"1. Kwabasekorinte 1:1",
			"1. Kho. 1:1",
			"1. Kor. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (zul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (zul)", () => {
		assert.equal(p.parse("2 KwabaseKhorinte 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kwabasekorinte 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kho. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kor. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. KwabaseKhorinte 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kwabasekorinte 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kho. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kor. 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (zul)", () => {
		const samples = [
			"2 KwabaseKhorinte 1:1",
			"2 Kwabasekorinte 1:1",
			"2 Kho. 1:1",
			"2 Kor. 1:1",
			"2. KwabaseKhorinte 1:1",
			"2. Kwabasekorinte 1:1",
			"2. Kho. 1:1",
			"2. Kor. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (zul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (zul)", () => {
		assert.equal(p.parse("KwabaseKholose 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("KwabaseKolose 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Khol. 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol. 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (zul)", () => {
		const samples = [
			"KwabaseKholose 1:1",
			"KwabaseKolose 1:1",
			"Khol. 1:1",
			"Kol. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (zul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (zul)", () => {
		assert.equal(p.parse("KwabaseGalathiya 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal. 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (zul)", () => {
		const samples = [
			"KwabaseGalathiya 1:1",
			"Gal. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (zul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (zul)", () => {
		assert.equal(p.parse("Kwabase-Efesu 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efe. 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ef. 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (zul)", () => {
		const samples = [
			"Kwabase-Efesu 1:1",
			"Efe. 1:1",
			"Ef. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (zul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (zul)", () => {
		assert.equal(p.parse("Kwabase-Filipi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("KwabaseFiliphi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("KwabaseFilipi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fil. 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (zul)", () => {
		const samples = [
			"Kwabase-Filipi 1:1",
			"KwabaseFiliphi 1:1",
			"KwabaseFilipi 1:1",
			"Fil. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (zul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (zul)", () => {
		assert.equal(p.parse("1 KwabaseThesalonikha 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 kwabaseThesalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Thes. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 The. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. KwabaseThesalonikha 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. kwabaseThesalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Thes. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. The. 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (zul)", () => {
		const samples = [
			"1 KwabaseThesalonikha 1:1",
			"1 kwabaseThesalonika 1:1",
			"1 Thes. 1:1",
			"1 The. 1:1",
			"1. KwabaseThesalonikha 1:1",
			"1. kwabaseThesalonika 1:1",
			"1. Thes. 1:1",
			"1. The. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (zul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (zul)", () => {
		assert.equal(p.parse("2 KwabaseThesalonikha 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 kwabaseThesalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Thes. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 The. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. KwabaseThesalonikha 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. kwabaseThesalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Thes. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. The. 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (zul)", () => {
		const samples = [
			"2 KwabaseThesalonikha 1:1",
			"2 kwabaseThesalonika 1:1",
			"2 Thes. 1:1",
			"2 The. 1:1",
			"2. KwabaseThesalonikha 1:1",
			"2. kwabaseThesalonika 1:1",
			"2. Thes. 1:1",
			"2. The. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (zul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (zul)", () => {
		assert.equal(p.parse("1 KuThimothewu 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Thim. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Thi. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. KuThimothewu 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Thim. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Thi. 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (zul)", () => {
		const samples = [
			"1 KuThimothewu 1:1",
			"1 Thim. 1:1",
			"1 Thi. 1:1",
			"1. KuThimothewu 1:1",
			"1. Thim. 1:1",
			"1. Thi. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (zul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (zul)", () => {
		assert.equal(p.parse("2 KuThimothewu 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Thim. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Thi. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. KuThimothewu 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Thim. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Thi. 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (zul)", () => {
		const samples = [
			"2 KuThimothewu 1:1",
			"2 Thim. 1:1",
			"2 Thi. 1:1",
			"2. KuThimothewu 1:1",
			"2. Thim. 1:1",
			"2. Thi. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (zul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (zul)", () => {
		assert.equal(p.parse("KuThithu 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Thith. 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Thit. 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (zul)", () => {
		const samples = [
			"KuThithu 1:1",
			"Thith. 1:1",
			"Thit. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (zul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (zul)", () => {
		assert.equal(p.parse("KuFilemoni 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filem. 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Film. 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (zul)", () => {
		const samples = [
			"KuFilemoni 1:1",
			"Filem. 1:1",
			"Film. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (zul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (zul)", () => {
		assert.equal(p.parse("KumaHebheru 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("KumaHeberu 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb. 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (zul)", () => {
		const samples = [
			"KumaHebheru 1:1",
			"KumaHeberu 1:1",
			"Heb. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (zul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (zul)", () => {
		assert.equal(p.parse("EkaJakobe 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("EkaJokobe 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jak. 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (zul)", () => {
		const samples = [
			"EkaJakobe 1:1",
			"EkaJokobe 1:1",
			"Jak. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (zul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (zul)", () => {
		assert.equal(p.parse("1 KaPhethro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 kaPetru 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pet. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Phe. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. KaPhethro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. kaPetru 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pet. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Phe. 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (zul)", () => {
		const samples = [
			"1 KaPhethro 1:1",
			"1 kaPetru 1:1",
			"1 Pet. 1:1",
			"1 Phe. 1:1",
			"1. KaPhethro 1:1",
			"1. kaPetru 1:1",
			"1. Pet. 1:1",
			"1. Phe. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (zul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (zul)", () => {
		assert.equal(p.parse("2 KaPhethro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 kaPetru 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pet. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Phe. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. KaPhethro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. kaPetru 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pet. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Phe. 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (zul)", () => {
		const samples = [
			"2 KaPhethro 1:1",
			"2 kaPetru 1:1",
			"2 Pet. 1:1",
			"2 Phe. 1:1",
			"2. KaPhethro 1:1",
			"2. kaPetru 1:1",
			"2. Pet. 1:1",
			"2. Phe. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (zul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (zul)", () => {
		assert.equal(p.parse("EkaJuda 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jud. 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Juda 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (zul)", () => {
		const samples = [
			"EkaJuda 1:1",
			"Jud. 1:1",
			"Juda 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (zul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (zul)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 KaJohane - 3 Kajohane").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 KaJohane – 3 Kajohane").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 KaJohane — 3 Kajohane").osis(), "1John.1-3John.1");
	});
});
