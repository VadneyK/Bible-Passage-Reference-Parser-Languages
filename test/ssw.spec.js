import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/ssw.js";

describe("Localized book Gen (ssw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (ssw)", () => {
		assert.equal(p.parse("Genesisi 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gen. 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (ssw)", () => {
		const samples = [
			"Genesisi 1:1",
			"Gen. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (ssw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (ssw)", () => {
		assert.equal(p.parse("Eksodusi 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Eks. 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (ssw)", () => {
		const samples = [
			"Eksodusi 1:1",
			"Eks. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (ssw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (ssw)", () => {
		assert.equal(p.parse("Levithikusi 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lev. 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (ssw)", () => {
		const samples = [
			"Levithikusi 1:1",
			"Lev. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (ssw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (ssw)", () => {
		assert.equal(p.parse("Numeri 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Num. 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (ssw)", () => {
		const samples = [
			"Numeri 1:1",
			"Num. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (ssw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (ssw)", () => {
		assert.equal(p.parse("Sililo 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Sil. 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (ssw)", () => {
		const samples = [
			"Sililo 1:1",
			"Sil. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (ssw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (ssw)", () => {
		assert.equal(p.parse("Sembulo 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Semb. 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (ssw)", () => {
		const samples = [
			"Sembulo 1:1",
			"Semb. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (ssw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (ssw)", () => {
		assert.equal(p.parse("Dutheronomi 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Dut. 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (ssw)", () => {
		const samples = [
			"Dutheronomi 1:1",
			"Dut. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (ssw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (ssw)", () => {
		assert.equal(p.parse("Joshuwa 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Josh. 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (ssw)", () => {
		const samples = [
			"Joshuwa 1:1",
			"Josh. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (ssw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (ssw)", () => {
		assert.equal(p.parse("Tikhulu 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Khu. 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (ssw)", () => {
		const samples = [
			"Tikhulu 1:1",
			"Khu. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (ssw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (ssw)", () => {
		assert.equal(p.parse("Ruthe 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rut. 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (ssw)", () => {
		const samples = [
			"Ruthe 1:1",
			"Rut. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (ssw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (ssw)", () => {
		assert.equal(p.parse("Isaya 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isa. 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (ssw)", () => {
		const samples = [
			"Isaya 1:1",
			"Isa. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (ssw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (ssw)", () => {
		assert.equal(p.parse("1 Samuweli 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sam. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuweli 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sam. 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (ssw)", () => {
		const samples = [
			"1 Samuweli 1:1",
			"1 Sam. 1:1",
			"1. Samuweli 1:1",
			"1. Sam. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (ssw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (ssw)", () => {
		assert.equal(p.parse("2 Samuweli 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sam. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuweli 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sam. 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (ssw)", () => {
		const samples = [
			"2 Samuweli 1:1",
			"2 Sam. 1:1",
			"2. Samuweli 1:1",
			"2. Sam. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (ssw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (ssw)", () => {
		assert.equal(p.parse("1 Emakhosi 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Khos. 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Emakhosi 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Khos. 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (ssw)", () => {
		const samples = [
			"1 Emakhosi 1:1",
			"1 Khos. 1:1",
			"1. Emakhosi 1:1",
			"1. Khos. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (ssw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (ssw)", () => {
		assert.equal(p.parse("2 Emakhosi 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Khos. 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Emakhosi 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Khos. 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (ssw)", () => {
		const samples = [
			"2 Emakhosi 1:1",
			"2 Khos. 1:1",
			"2. Emakhosi 1:1",
			"2. Khos. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (ssw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (ssw)", () => {
		assert.equal(p.parse("1 Tikhronike 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Khr. 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Tikhronike 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Khr. 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (ssw)", () => {
		const samples = [
			"1 Tikhronike 1:1",
			"1 Khr. 1:1",
			"1. Tikhronike 1:1",
			"1. Khr. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (ssw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (ssw)", () => {
		assert.equal(p.parse("2 Tikhronike 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Khr. 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Tikhronike 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Khr. 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (ssw)", () => {
		const samples = [
			"2 Tikhronike 1:1",
			"2 Khr. 1:1",
			"2. Tikhronike 1:1",
			"2. Khr. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (ssw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (ssw)", () => {
		assert.equal(p.parse("Ezra 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (ssw)", () => {
		const samples = [
			"Ezra 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (ssw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (ssw)", () => {
		assert.equal(p.parse("Nehemiya 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh. 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (ssw)", () => {
		const samples = [
			"Nehemiya 1:1",
			"Neh. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (ssw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (ssw)", () => {
		assert.equal(p.parse("Esta 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (ssw)", () => {
		const samples = [
			"Esta 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (ssw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (ssw)", () => {
		assert.equal(p.parse("Jobe 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (ssw)", () => {
		const samples = [
			"Jobe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (ssw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (ssw)", () => {
		assert.equal(p.parse("Tihlabelelo 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Hla. 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (ssw)", () => {
		const samples = [
			"Tihlabelelo 1:1",
			"Hla. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (ssw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (ssw)", () => {
		assert.equal(p.parse("Taga 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (ssw)", () => {
		const samples = [
			"Taga 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (ssw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (ssw)", () => {
		assert.equal(p.parse("UmShumayeli 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Shu. 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (ssw)", () => {
		const samples = [
			"UmShumayeli 1:1",
			"Shu. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (ssw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (ssw)", () => {
		assert.equal(p.parse("Ingoma Yetingoma 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Ngo. 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (ssw)", () => {
		const samples = [
			"Ingoma Yetingoma 1:1",
			"Ngo. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (ssw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (ssw)", () => {
		assert.equal(p.parse("Jeremiya 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer. 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (ssw)", () => {
		const samples = [
			"Jeremiya 1:1",
			"Jer. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (ssw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (ssw)", () => {
		assert.equal(p.parse("Hezekeli 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Hez. 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (ssw)", () => {
		const samples = [
			"Hezekeli 1:1",
			"Hez. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (ssw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (ssw)", () => {
		assert.equal(p.parse("Danyela 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan. 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (ssw)", () => {
		const samples = [
			"Danyela 1:1",
			"Dan. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (ssw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (ssw)", () => {
		assert.equal(p.parse("Hoseya 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos. 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (ssw)", () => {
		const samples = [
			"Hoseya 1:1",
			"Hos. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (ssw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (ssw)", () => {
		assert.equal(p.parse("Joweli 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Jow. 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (ssw)", () => {
		const samples = [
			"Joweli 1:1",
			"Jow. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (ssw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (ssw)", () => {
		assert.equal(p.parse("Amose 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amo. 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (ssw)", () => {
		const samples = [
			"Amose 1:1",
			"Amo. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (ssw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (ssw)", () => {
		assert.equal(p.parse("Obadiya 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Oba. 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (ssw)", () => {
		const samples = [
			"Obadiya 1:1",
			"Oba. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (ssw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (ssw)", () => {
		assert.equal(p.parse("Jona 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (ssw)", () => {
		const samples = [
			"Jona 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (ssw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (ssw)", () => {
		assert.equal(p.parse("Mikha 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mik. 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (ssw)", () => {
		const samples = [
			"Mikha 1:1",
			"Mik. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (ssw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (ssw)", () => {
		assert.equal(p.parse("Nahume 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah. 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (ssw)", () => {
		const samples = [
			"Nahume 1:1",
			"Nah. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (ssw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (ssw)", () => {
		assert.equal(p.parse("Habakhuki 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab. 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (ssw)", () => {
		const samples = [
			"Habakhuki 1:1",
			"Hab. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (ssw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (ssw)", () => {
		assert.equal(p.parse("Zefaniya 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zef. 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (ssw)", () => {
		const samples = [
			"Zefaniya 1:1",
			"Zef. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (ssw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (ssw)", () => {
		assert.equal(p.parse("Hagayi 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag. 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (ssw)", () => {
		const samples = [
			"Hagayi 1:1",
			"Hag. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (ssw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (ssw)", () => {
		assert.equal(p.parse("Zakhariya 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zak. 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (ssw)", () => {
		const samples = [
			"Zakhariya 1:1",
			"Zak. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (ssw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (ssw)", () => {
		assert.equal(p.parse("Malakhi 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal. 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (ssw)", () => {
		const samples = [
			"Malakhi 1:1",
			"Mal. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (ssw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (ssw)", () => {
		assert.equal(p.parse("Matewu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat. 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (ssw)", () => {
		const samples = [
			"Matewu 1:1",
			"Mat. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (ssw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (ssw)", () => {
		assert.equal(p.parse("Makho 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mak. 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (ssw)", () => {
		const samples = [
			"Makho 1:1",
			"Mak. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (ssw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (ssw)", () => {
		assert.equal(p.parse("Lukha 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk. 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (ssw)", () => {
		const samples = [
			"Lukha 1:1",
			"Luk. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (ssw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (ssw)", () => {
		assert.equal(p.parse("1 yaJohane 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Joh. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. yaJohane 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Joh. 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (ssw)", () => {
		const samples = [
			"1 yaJohane 1:1",
			"1 Joh. 1:1",
			"1. yaJohane 1:1",
			"1. Joh. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (ssw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (ssw)", () => {
		assert.equal(p.parse("2 yaJohane 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Joh. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. yaJohane 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Joh. 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (ssw)", () => {
		const samples = [
			"2 yaJohane 1:1",
			"2 Joh. 1:1",
			"2. yaJohane 1:1",
			"2. Joh. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (ssw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (ssw)", () => {
		assert.equal(p.parse("3 yaJohane 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Joh. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. yaJohane 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Joh. 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (ssw)", () => {
		const samples = [
			"3 yaJohane 1:1",
			"3 Joh. 1:1",
			"3. yaJohane 1:1",
			"3. Joh. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (ssw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (ssw)", () => {
		assert.equal(p.parse("Johane 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Joh. 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (ssw)", () => {
		const samples = [
			"Johane 1:1",
			"Joh. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (ssw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (ssw)", () => {
		assert.equal(p.parse("Imisebenti yebaPhostoli 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Imis. 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (ssw)", () => {
		const samples = [
			"Imisebenti yebaPhostoli 1:1",
			"Imis. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (ssw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (ssw)", () => {
		assert.equal(p.parse("KubaseRoma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom. 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (ssw)", () => {
		const samples = [
			"KubaseRoma 1:1",
			"Rom. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (ssw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (ssw)", () => {
		assert.equal(p.parse("1 kubaseKorinthe 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Khor. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. kubaseKorinthe 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Khor. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (ssw)", () => {
		const samples = [
			"1 kubaseKorinthe 1:1",
			"1 Khor. 1:1",
			"1. kubaseKorinthe 1:1",
			"1. Khor. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (ssw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (ssw)", () => {
		assert.equal(p.parse("2 kubaseKorinthe 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Khor. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. kubaseKorinthe 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Khor. 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (ssw)", () => {
		const samples = [
			"2 kubaseKorinthe 1:1",
			"2 Khor. 1:1",
			"2. kubaseKorinthe 1:1",
			"2. Khor. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (ssw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (ssw)", () => {
		assert.equal(p.parse("KubaseKholose 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Khol. 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (ssw)", () => {
		const samples = [
			"KubaseKholose 1:1",
			"Khol. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (ssw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (ssw)", () => {
		assert.equal(p.parse("KubaseGalathiya 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal. 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (ssw)", () => {
		const samples = [
			"KubaseGalathiya 1:1",
			"Gal. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (ssw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (ssw)", () => {
		assert.equal(p.parse("Kubase-Efesu 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ef. 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (ssw)", () => {
		const samples = [
			"Kubase-Efesu 1:1",
			"Ef. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (ssw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (ssw)", () => {
		assert.equal(p.parse("KubaseFiliphi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fil. 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (ssw)", () => {
		const samples = [
			"KubaseFiliphi 1:1",
			"Fil. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (ssw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (ssw)", () => {
		assert.equal(p.parse("1 kubaseThesalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Thes. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. kubaseThesalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Thes. 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (ssw)", () => {
		const samples = [
			"1 kubaseThesalonika 1:1",
			"1 Thes. 1:1",
			"1. kubaseThesalonika 1:1",
			"1. Thes. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (ssw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (ssw)", () => {
		assert.equal(p.parse("2 kubaseThesalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Thes. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. kubaseThesalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Thes. 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (ssw)", () => {
		const samples = [
			"2 kubaseThesalonika 1:1",
			"2 Thes. 1:1",
			"2. kubaseThesalonika 1:1",
			"2. Thes. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (ssw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (ssw)", () => {
		assert.equal(p.parse("1 kuThimothi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Thim. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. kuThimothi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Thim. 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (ssw)", () => {
		const samples = [
			"1 kuThimothi 1:1",
			"1 Thim. 1:1",
			"1. kuThimothi 1:1",
			"1. Thim. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (ssw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (ssw)", () => {
		assert.equal(p.parse("2 kuThimothi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Thim. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. kuThimothi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Thim. 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (ssw)", () => {
		const samples = [
			"2 kuThimothi 1:1",
			"2 Thim. 1:1",
			"2. kuThimothi 1:1",
			"2. Thim. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (ssw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (ssw)", () => {
		assert.equal(p.parse("kuThithusi 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Thit. 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (ssw)", () => {
		const samples = [
			"kuThithusi 1:1",
			"Thit. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (ssw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (ssw)", () => {
		assert.equal(p.parse("KuFilemoni 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Flm. 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (ssw)", () => {
		const samples = [
			"KuFilemoni 1:1",
			"Flm. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (ssw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (ssw)", () => {
		assert.equal(p.parse("KumaHebheru 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb. 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (ssw)", () => {
		const samples = [
			"KumaHebheru 1:1",
			"Heb. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (ssw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (ssw)", () => {
		assert.equal(p.parse("YaJakobe 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jak. 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (ssw)", () => {
		const samples = [
			"YaJakobe 1:1",
			"Jak. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (ssw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (ssw)", () => {
		assert.equal(p.parse("1 yaPhetro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Phet. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. yaPhetro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Phet. 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (ssw)", () => {
		const samples = [
			"1 yaPhetro 1:1",
			"1 Phet. 1:1",
			"1. yaPhetro 1:1",
			"1. Phet. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (ssw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (ssw)", () => {
		assert.equal(p.parse("2 yaPhetro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Phet. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. yaPhetro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Phet. 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (ssw)", () => {
		const samples = [
			"2 yaPhetro 1:1",
			"2 Phet. 1:1",
			"2. yaPhetro 1:1",
			"2. Phet. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (ssw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (ssw)", () => {
		assert.equal(p.parse("YaJuda 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Juda 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (ssw)", () => {
		const samples = [
			"YaJuda 1:1",
			"Juda 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (ssw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (ssw)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 yaJohane - 3 yaJohane").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 yaJohane – 3 yaJohane").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 yaJohane — 3 yaJohane").osis(), "1John.1-3John.1");
	});
});
