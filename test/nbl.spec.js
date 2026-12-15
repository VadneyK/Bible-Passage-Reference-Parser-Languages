import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/nbl.js";

describe("Localized book Gen (nbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (nbl)", () => {
		assert.equal(p.parse("kuGenesisi 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Ugenesisi 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (nbl)", () => {
		const samples = [
			"kuGenesisi 1:1",
			"Ugenesisi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (nbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (nbl)", () => {
		assert.equal(p.parse("ku-Eksodusi 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("U-Eksodusi 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (nbl)", () => {
		const samples = [
			"ku-Eksodusi 1:1",
			"U-Eksodusi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (nbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (nbl)", () => {
		assert.equal(p.parse("kuLevitikusi|nakuLevitikusi 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Ulevitikusi 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (nbl)", () => {
		const samples = [
			"kuLevitikusi|nakuLevitikusi 1:1",
			"Ulevitikusi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (nbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (nbl)", () => {
		assert.equal(p.parse("kuNumerina|kuNumeri 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Unumeri 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (nbl)", () => {
		const samples = [
			"kuNumerina|kuNumeri 1:1",
			"Unumeri 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (nbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (nbl)", () => {
		assert.equal(p.parse("IsiLilo 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (nbl)", () => {
		const samples = [
			"IsiLilo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (nbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (nbl)", () => {
		assert.equal(p.parse("IsAmbulo 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (nbl)", () => {
		const samples = [
			"IsAmbulo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (nbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (nbl)", () => {
		assert.equal(p.parse("kuDuteronomi|nakuDuteronomi 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Uduteronomi 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (nbl)", () => {
		const samples = [
			"kuDuteronomi|nakuDuteronomi 1:1",
			"Uduteronomi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (nbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (nbl)", () => {
		assert.equal(p.parse("kuJotjhuwa|nezikuJotjhuwa 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Ujotjhuwa 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (nbl)", () => {
		const samples = [
			"kuJotjhuwa|nezikuJotjhuwa 1:1",
			"Ujotjhuwa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (nbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (nbl)", () => {
		assert.equal(p.parse("abaKhokheli|nakubaKhokheli 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Abakhokheli 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (nbl)", () => {
		const samples = [
			"abaKhokheli|nakubaKhokheli 1:1",
			"Abakhokheli 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (nbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (nbl)", () => {
		assert.equal(p.parse("kuRute 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("uRute 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (nbl)", () => {
		const samples = [
			"kuRute 1:1",
			"uRute 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (nbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (nbl)", () => {
		assert.equal(p.parse("U-Isaya 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (nbl)", () => {
		const samples = [
			"U-Isaya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (nbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (nbl)", () => {
		assert.equal(p.parse("1 Samyela|naku-1 Samyela 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Usamyela 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samyela|naku-1 Samyela 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Usamyela 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("ku-1 Samyela|naku-1 Samyela 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("ku-1 Usamyela 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("ku-1. Samyela|naku-1 Samyela 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("ku-1. Usamyela 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (nbl)", () => {
		const samples = [
			"1 Samyela|naku-1 Samyela 1:1",
			"1 Usamyela 1:1",
			"1. Samyela|naku-1 Samyela 1:1",
			"1. Usamyela 1:1",
			"ku-1 Samyela|naku-1 Samyela 1:1",
			"ku-1 Usamyela 1:1",
			"ku-1. Samyela|naku-1 Samyela 1:1",
			"ku-1. Usamyela 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (nbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (nbl)", () => {
		assert.equal(p.parse("2 Samyela|naku-2 Samyela 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Usamyela 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samyela|naku-2 Samyela 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Usamyela 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("ku-2 Samyela|naku-2 Samyela 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("ku-2 Usamyela 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("ku-2. Samyela|naku-2 Samyela 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("ku-2. Usamyela 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (nbl)", () => {
		const samples = [
			"2 Samyela|naku-2 Samyela 1:1",
			"2 Usamyela 1:1",
			"2. Samyela|naku-2 Samyela 1:1",
			"2. Usamyela 1:1",
			"ku-2 Samyela|naku-2 Samyela 1:1",
			"ku-2 Usamyela 1:1",
			"ku-2. Samyela|naku-2 Samyela 1:1",
			"ku-2. Usamyela 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (nbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (nbl)", () => {
		assert.equal(p.parse("1 amaKhosi|naku-1 amaKhosi 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Amakhosi 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. amaKhosi|naku-1 amaKhosi 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Amakhosi 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("ku-1 amaKhosi|naku-1 amaKhosi 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("ku-1 Amakhosi 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("ku-1. amaKhosi|naku-1 amaKhosi 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("ku-1. Amakhosi 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (nbl)", () => {
		const samples = [
			"1 amaKhosi|naku-1 amaKhosi 1:1",
			"1 Amakhosi 1:1",
			"1. amaKhosi|naku-1 amaKhosi 1:1",
			"1. Amakhosi 1:1",
			"ku-1 amaKhosi|naku-1 amaKhosi 1:1",
			"ku-1 Amakhosi 1:1",
			"ku-1. amaKhosi|naku-1 amaKhosi 1:1",
			"ku-1. Amakhosi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (nbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (nbl)", () => {
		assert.equal(p.parse("2 amaKhosi|naku-2 amaKhosi 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Amakhosi 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. amaKhosi|naku-2 amaKhosi 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Amakhosi 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("ku-2 amaKhosi|naku-2 amaKhosi 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("ku-2 Amakhosi 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("ku-2. amaKhosi|naku-2 amaKhosi 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("ku-2. Amakhosi 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (nbl)", () => {
		const samples = [
			"2 amaKhosi|naku-2 amaKhosi 1:1",
			"2 Amakhosi 1:1",
			"2. amaKhosi|naku-2 amaKhosi 1:1",
			"2. Amakhosi 1:1",
			"ku-2 amaKhosi|naku-2 amaKhosi 1:1",
			"ku-2 Amakhosi 1:1",
			"ku-2. amaKhosi|naku-2 amaKhosi 1:1",
			"ku-2. Amakhosi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (nbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (nbl)", () => {
		assert.equal(p.parse("1 iinKronike 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Iinkronike 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. iinKronike 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Iinkronike 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("ku-1 iinKronike 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("ku-1 Iinkronike 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("ku-1. iinKronike 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("ku-1. Iinkronike 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (nbl)", () => {
		const samples = [
			"1 iinKronike 1:1",
			"1 Iinkronike 1:1",
			"1. iinKronike 1:1",
			"1. Iinkronike 1:1",
			"ku-1 iinKronike 1:1",
			"ku-1 Iinkronike 1:1",
			"ku-1. iinKronike 1:1",
			"ku-1. Iinkronike 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (nbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (nbl)", () => {
		assert.equal(p.parse("2 iinKronike 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Iinkronike 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. iinKronike 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Iinkronike 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("ku-2 iinKronike 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("ku-2 Iinkronike 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("ku-2. iinKronike 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("ku-2. Iinkronike 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (nbl)", () => {
		const samples = [
			"2 iinKronike 1:1",
			"2 Iinkronike 1:1",
			"2. iinKronike 1:1",
			"2. Iinkronike 1:1",
			"ku-2 iinKronike 1:1",
			"ku-2 Iinkronike 1:1",
			"ku-2. iinKronike 1:1",
			"ku-2. Iinkronike 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (nbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (nbl)", () => {
		assert.equal(p.parse("U-Ezra 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (nbl)", () => {
		const samples = [
			"U-Ezra 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (nbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (nbl)", () => {
		assert.equal(p.parse("Unerhemiya 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (nbl)", () => {
		const samples = [
			"Unerhemiya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (nbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (nbl)", () => {
		assert.equal(p.parse("ku-Esta 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("U-Esta 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (nbl)", () => {
		const samples = [
			"ku-Esta 1:1",
			"U-Esta 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (nbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (nbl)", () => {
		assert.equal(p.parse("kuJobho|nakuJobho 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Ujobho 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (nbl)", () => {
		const samples = [
			"kuJobho|nakuJobho 1:1",
			"Ujobho 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (nbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (nbl)", () => {
		assert.equal(p.parse("iRhubo|iRhubo|aseRhubeni|bekuliRhubo 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Amarhubo 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (nbl)", () => {
		const samples = [
			"iRhubo|iRhubo|aseRhubeni|bekuliRhubo 1:1",
			"Amarhubo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (nbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (nbl)", () => {
		assert.equal(p.parse("IzAga 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (nbl)", () => {
		const samples = [
			"IzAga 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (nbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (nbl)", () => {
		assert.equal(p.parse("Umtjhumayeli 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (nbl)", () => {
		const samples = [
			"Umtjhumayeli 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (nbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (nbl)", () => {
		assert.equal(p.parse("Ingoma Yeengoma 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (nbl)", () => {
		const samples = [
			"Ingoma Yeengoma 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (nbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (nbl)", () => {
		assert.equal(p.parse("kuJoromiya 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Ujoromiya 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (nbl)", () => {
		const samples = [
			"kuJoromiya 1:1",
			"Ujoromiya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (nbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (nbl)", () => {
		assert.equal(p.parse("Uhezekiyeli 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (nbl)", () => {
		const samples = [
			"Uhezekiyeli 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (nbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (nbl)", () => {
		assert.equal(p.parse("Udanyela 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (nbl)", () => {
		const samples = [
			"Udanyela 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (nbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (nbl)", () => {
		assert.equal(p.parse("kuHosiya 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Uhosiya 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (nbl)", () => {
		const samples = [
			"kuHosiya 1:1",
			"Uhosiya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (nbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (nbl)", () => {
		assert.equal(p.parse("Ujuweli 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (nbl)", () => {
		const samples = [
			"Ujuweli 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (nbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (nbl)", () => {
		assert.equal(p.parse("U-Amosi 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (nbl)", () => {
		const samples = [
			"U-Amosi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (nbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (nbl)", () => {
		assert.equal(p.parse("U-Obadiya 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (nbl)", () => {
		const samples = [
			"U-Obadiya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (nbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (nbl)", () => {
		assert.equal(p.parse("uJona 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (nbl)", () => {
		const samples = [
			"uJona 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (nbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (nbl)", () => {
		assert.equal(p.parse("kuMikha 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Umikha 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (nbl)", () => {
		const samples = [
			"kuMikha 1:1",
			"Umikha 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (nbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (nbl)", () => {
		assert.equal(p.parse("Unarhume 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (nbl)", () => {
		const samples = [
			"Unarhume 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (nbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (nbl)", () => {
		assert.equal(p.parse("Urhabakhukhu 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (nbl)", () => {
		const samples = [
			"Urhabakhukhu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (nbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (nbl)", () => {
		assert.equal(p.parse("uZefaniya 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (nbl)", () => {
		const samples = [
			"uZefaniya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (nbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (nbl)", () => {
		assert.equal(p.parse("uHagayi 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (nbl)", () => {
		const samples = [
			"uHagayi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (nbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (nbl)", () => {
		assert.equal(p.parse("kuZakariya 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Uzakariya 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (nbl)", () => {
		const samples = [
			"kuZakariya 1:1",
			"Uzakariya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (nbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (nbl)", () => {
		assert.equal(p.parse("uMalaki 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (nbl)", () => {
		const samples = [
			"uMalaki 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (nbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (nbl)", () => {
		assert.equal(p.parse("kuMatewu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Umatewu 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (nbl)", () => {
		const samples = [
			"kuMatewu 1:1",
			"Umatewu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (nbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (nbl)", () => {
		assert.equal(p.parse("Umarkosi 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (nbl)", () => {
		const samples = [
			"Umarkosi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (nbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (nbl)", () => {
		assert.equal(p.parse("Ulukasi 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("kuLuka 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (nbl)", () => {
		const samples = [
			"Ulukasi 1:1",
			"kuLuka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (nbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (nbl)", () => {
		assert.equal(p.parse("1 Ujwanisi 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Ujwanisi 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("ku-1 Ujwanisi 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("ku-1. Ujwanisi 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (nbl)", () => {
		const samples = [
			"1 Ujwanisi 1:1",
			"1. Ujwanisi 1:1",
			"ku-1 Ujwanisi 1:1",
			"ku-1. Ujwanisi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (nbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (nbl)", () => {
		assert.equal(p.parse("2 Ujwanisi 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Ujwanisi 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("ku-2 Ujwanisi 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("ku-2. Ujwanisi 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (nbl)", () => {
		const samples = [
			"2 Ujwanisi 1:1",
			"2. Ujwanisi 1:1",
			"ku-2 Ujwanisi 1:1",
			"ku-2. Ujwanisi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (nbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (nbl)", () => {
		assert.equal(p.parse("3 Ujwanisi 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Ujwanisi 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (nbl)", () => {
		const samples = [
			"3 Ujwanisi 1:1",
			"3. Ujwanisi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (nbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (nbl)", () => {
		assert.equal(p.parse("Ujwanisi 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (nbl)", () => {
		const samples = [
			"Ujwanisi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (nbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (nbl)", () => {
		assert.equal(p.parse("Izenzo Zabapostoli 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("neZenzo 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (nbl)", () => {
		const samples = [
			"Izenzo Zabapostoli 1:1",
			"neZenzo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (nbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (nbl)", () => {
		assert.equal(p.parse("Kweberoma 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (nbl)", () => {
		const samples = [
			"Kweberoma 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (nbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (nbl)", () => {
		assert.equal(p.parse("1 Kwebekorinte 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 KwebeKorinte 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kwebekorinte 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. KwebeKorinte 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("ku-1 Kwebekorinte 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("ku-1 KwebeKorinte 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("ku-1. Kwebekorinte 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("ku-1. KwebeKorinte 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (nbl)", () => {
		const samples = [
			"1 Kwebekorinte 1:1",
			"1 KwebeKorinte 1:1",
			"1. Kwebekorinte 1:1",
			"1. KwebeKorinte 1:1",
			"ku-1 Kwebekorinte 1:1",
			"ku-1 KwebeKorinte 1:1",
			"ku-1. Kwebekorinte 1:1",
			"ku-1. KwebeKorinte 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (nbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (nbl)", () => {
		assert.equal(p.parse("2 Kwebekorinte 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kwebekorinte 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("ku-2 Kwebekorinte 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("ku-2. Kwebekorinte 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (nbl)", () => {
		const samples = [
			"2 Kwebekorinte 1:1",
			"2. Kwebekorinte 1:1",
			"ku-2 Kwebekorinte 1:1",
			"ku-2. Kwebekorinte 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (nbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (nbl)", () => {
		assert.equal(p.parse("Kwebekolose 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (nbl)", () => {
		const samples = [
			"Kwebekolose 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (nbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (nbl)", () => {
		assert.equal(p.parse("Kwebegalatiya 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (nbl)", () => {
		const samples = [
			"Kwebegalatiya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (nbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (nbl)", () => {
		assert.equal(p.parse("Kwebe-efesu 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (nbl)", () => {
		const samples = [
			"Kwebe-efesu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (nbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (nbl)", () => {
		assert.equal(p.parse("Kwebefilipi 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (nbl)", () => {
		const samples = [
			"Kwebefilipi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (nbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (nbl)", () => {
		assert.equal(p.parse("1 Kwebethesalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Kwebethesalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("ku-1 Kwebethesalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("ku-1. Kwebethesalonika 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (nbl)", () => {
		const samples = [
			"1 Kwebethesalonika 1:1",
			"1. Kwebethesalonika 1:1",
			"ku-1 Kwebethesalonika 1:1",
			"ku-1. Kwebethesalonika 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (nbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (nbl)", () => {
		assert.equal(p.parse("2 Kwebethesalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Kwebethesalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("ku-2 Kwebethesalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("ku-2. Kwebethesalonika 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (nbl)", () => {
		const samples = [
			"2 Kwebethesalonika 1:1",
			"2. Kwebethesalonika 1:1",
			"ku-2 Kwebethesalonika 1:1",
			"ku-2. Kwebethesalonika 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (nbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (nbl)", () => {
		assert.equal(p.parse("1 Uthimothi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Uthimothi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("ku-1 Uthimothi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("ku-1. Uthimothi 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (nbl)", () => {
		const samples = [
			"1 Uthimothi 1:1",
			"1. Uthimothi 1:1",
			"ku-1 Uthimothi 1:1",
			"ku-1. Uthimothi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (nbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (nbl)", () => {
		assert.equal(p.parse("2 Uthimothi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Uthimothi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("ku-2 Uthimothi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("ku-2. Uthimothi 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (nbl)", () => {
		const samples = [
			"2 Uthimothi 1:1",
			"2. Uthimothi 1:1",
			"ku-2 Uthimothi 1:1",
			"ku-2. Uthimothi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (nbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (nbl)", () => {
		assert.equal(p.parse("Utitosi 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (nbl)", () => {
		const samples = [
			"Utitosi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (nbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (nbl)", () => {
		assert.equal(p.parse("Ufilimoni 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (nbl)", () => {
		const samples = [
			"Ufilimoni 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (nbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (nbl)", () => {
		assert.equal(p.parse("KumaHebheru 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("AmaHebheru 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (nbl)", () => {
		const samples = [
			"KumaHebheru 1:1",
			"AmaHebheru 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (nbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (nbl)", () => {
		assert.equal(p.parse("Ujakopo 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (nbl)", () => {
		const samples = [
			"Ujakopo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (nbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (nbl)", () => {
		assert.equal(p.parse("1 Upitrosi 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Upitrosi 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("ku-1 Upitrosi 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("ku-1. Upitrosi 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (nbl)", () => {
		const samples = [
			"1 Upitrosi 1:1",
			"1. Upitrosi 1:1",
			"ku-1 Upitrosi 1:1",
			"ku-1. Upitrosi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (nbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (nbl)", () => {
		assert.equal(p.parse("2 Upitrosi 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Upitrosi 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("ku-2 Upitrosi 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("ku-2. Upitrosi 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (nbl)", () => {
		const samples = [
			"2 Upitrosi 1:1",
			"2. Upitrosi 1:1",
			"ku-2 Upitrosi 1:1",
			"ku-2. Upitrosi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (nbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (nbl)", () => {
		assert.equal(p.parse("uJuda 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (nbl)", () => {
		const samples = [
			"uJuda 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (nbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (nbl)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Ujwanisi - 3 Ujwanisi").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Ujwanisi – 3 Ujwanisi").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Ujwanisi — 3 Ujwanisi").osis(), "1John.1-3John.1");
	});
});
