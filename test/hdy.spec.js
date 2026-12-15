import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/hdy.js";

describe("Localized book Gen (hdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (hdy)", () => {
		assert.equal(p.parse("Qooccanchi Kitaaba 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Qoc 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (hdy)", () => {
		const samples = [
			"Qooccanchi Kitaaba 1:1",
			"Qoc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (hdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (hdy)", () => {
		assert.equal(p.parse("Dooyyi Kitaaba 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Doy 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (hdy)", () => {
		const samples = [
			"Dooyyi Kitaaba 1:1",
			"Doy 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (hdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (hdy)", () => {
		assert.equal(p.parse("Qeessuwwi Kitaaba 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Qes 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (hdy)", () => {
		const samples = [
			"Qeessuwwi Kitaaba 1:1",
			"Qes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (hdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (hdy)", () => {
		assert.equal(p.parse("Xiqqi Kitaaba 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Xiq 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (hdy)", () => {
		const samples = [
			"Xiqqi Kitaaba 1:1",
			"Xiq 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (hdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (hdy)", () => {
		assert.equal(p.parse("Kichchechchi Kitaaba 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Kich 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (hdy)", () => {
		const samples = [
			"Kichchechchi Kitaaba 1:1",
			"Kich 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (hdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (hdy)", () => {
		assert.equal(p.parse("Yohaannis Kaalta 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Kal 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (hdy)", () => {
		const samples = [
			"Yohaannis Kaalta 1:1",
			"Kal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (hdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (hdy)", () => {
		assert.equal(p.parse("See'l Kitaaba 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Se'l 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (hdy)", () => {
		const samples = [
			"See'l Kitaaba 1:1",
			"Se'l 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (hdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (hdy)", () => {
		assert.equal(p.parse("Iyyaas Kitaaba 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Iya 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (hdy)", () => {
		const samples = [
			"Iyyaas Kitaaba 1:1",
			"Iya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (hdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (hdy)", () => {
		assert.equal(p.parse("Gassaa'n Kitaaba 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Gas 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (hdy)", () => {
		const samples = [
			"Gassaa'n Kitaaba 1:1",
			"Gas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (hdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (hdy)", () => {
		assert.equal(p.parse("Ruut Kitaaba 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rut 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (hdy)", () => {
		const samples = [
			"Ruut Kitaaba 1:1",
			"Rut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (hdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (hdy)", () => {
		assert.equal(p.parse("Issaayyaas Kitaaba 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isa 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (hdy)", () => {
		const samples = [
			"Issaayyaas Kitaaba 1:1",
			"Isa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (hdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (hdy)", () => {
		assert.equal(p.parse("1 Saamu'eel Kitaaba 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Saamu'eel Kitaaba 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sam 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (hdy)", () => {
		const samples = [
			"1 Saamu'eel Kitaaba 1:1",
			"1. Saamu'eel Kitaaba 1:1",
			"1Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (hdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (hdy)", () => {
		assert.equal(p.parse("2 Saamu'eel Kitaaba 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Saamu'eel Kitaaba 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sam 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (hdy)", () => {
		const samples = [
			"2 Saamu'eel Kitaaba 1:1",
			"2. Saamu'eel Kitaaba 1:1",
			"2Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (hdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (hdy)", () => {
		assert.equal(p.parse("1Adlilluwwi kitaaba 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Adl 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (hdy)", () => {
		const samples = [
			"1Adlilluwwi kitaaba 1:1",
			"1Adl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (hdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (hdy)", () => {
		assert.equal(p.parse("2 Adilluwwi Kitaaba 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Adilluwwi Kitaaba 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Adl 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (hdy)", () => {
		const samples = [
			"2 Adilluwwi Kitaaba 1:1",
			"2. Adilluwwi Kitaaba 1:1",
			"2Adl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (hdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (hdy)", () => {
		assert.equal(p.parse("1 Agannuwwi Kitaaba 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Agannuwwi Kitaaba 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Aga 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (hdy)", () => {
		const samples = [
			"1 Agannuwwi Kitaaba 1:1",
			"1. Agannuwwi Kitaaba 1:1",
			"1Aga 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (hdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (hdy)", () => {
		assert.equal(p.parse("2Agannuwwi Kitaaba 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Aga 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (hdy)", () => {
		const samples = [
			"2Agannuwwi Kitaaba 1:1",
			"2Aga 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (hdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (hdy)", () => {
		assert.equal(p.parse("Izir Kitaaba 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Izr 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (hdy)", () => {
		const samples = [
			"Izir Kitaaba 1:1",
			"Izr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (hdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (hdy)", () => {
		assert.equal(p.parse("Nahim Kitaaba 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (hdy)", () => {
		const samples = [
			"Nahim Kitaaba 1:1",
			"Nah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (hdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (hdy)", () => {
		assert.equal(p.parse("Asteer Kitaaba 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Ast 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (hdy)", () => {
		const samples = [
			"Asteer Kitaaba 1:1",
			"Ast 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (hdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (hdy)", () => {
		assert.equal(p.parse("Iyyoob Kitaaba 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Iyb 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (hdy)", () => {
		const samples = [
			"Iyyoob Kitaaba 1:1",
			"Iyb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (hdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (hdy)", () => {
		assert.equal(p.parse("Mazmuu'l Kitaaba 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Maz 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (hdy)", () => {
		const samples = [
			"Mazmuu'l Kitaaba 1:1",
			"Maz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (hdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (hdy)", () => {
		assert.equal(p.parse("Kobi'llishshi Kitaaba 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Kob 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (hdy)", () => {
		const samples = [
			"Kobi'llishshi Kitaaba 1:1",
			"Kob 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (hdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (hdy)", () => {
		assert.equal(p.parse("Hayyo'i Kitaaba 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Hay 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (hdy)", () => {
		const samples = [
			"Hayyo'i Kitaaba 1:1",
			"Hay 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (hdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (hdy)", () => {
		assert.equal(p.parse("Birimmi Kitaaba 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Bir 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (hdy)", () => {
		const samples = [
			"Birimmi Kitaaba 1:1",
			"Bir 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (hdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (hdy)", () => {
		assert.equal(p.parse("Ermiyaas Kitaaba 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Erm 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (hdy)", () => {
		const samples = [
			"Ermiyaas Kitaaba 1:1",
			"Erm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (hdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (hdy)", () => {
		assert.equal(p.parse("Hizqi'eel Kitaaba 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Hiz 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (hdy)", () => {
		const samples = [
			"Hizqi'eel Kitaaba 1:1",
			"Hiz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (hdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (hdy)", () => {
		assert.equal(p.parse("Daani'eel Kitaaba 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (hdy)", () => {
		const samples = [
			"Daani'eel Kitaaba 1:1",
			"Dan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (hdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (hdy)", () => {
		assert.equal(p.parse("Hoose'i Kitaaba 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (hdy)", () => {
		const samples = [
			"Hoose'i Kitaaba 1:1",
			"Hos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (hdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (hdy)", () => {
		assert.equal(p.parse("Iyyoo'eel Kitaaba 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Iyo 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (hdy)", () => {
		const samples = [
			"Iyyoo'eel Kitaaba 1:1",
			"Iyo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (hdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (hdy)", () => {
		assert.equal(p.parse("Amoox Kitaaba 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amo 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (hdy)", () => {
		const samples = [
			"Amoox Kitaaba 1:1",
			"Amo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (hdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (hdy)", () => {
		assert.equal(p.parse("Abdiy kitaaba 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Abd 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (hdy)", () => {
		const samples = [
			"Abdiy kitaaba 1:1",
			"Abd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (hdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (hdy)", () => {
		assert.equal(p.parse("Yoonaas Kitaaba 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Yon 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (hdy)", () => {
		const samples = [
			"Yoonaas Kitaaba 1:1",
			"Yon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (hdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (hdy)", () => {
		assert.equal(p.parse("Mikkiyaas Kitaaba 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("MiK 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (hdy)", () => {
		const samples = [
			"Mikkiyaas Kitaaba 1:1",
			"MiK 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (hdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (hdy)", () => {
		assert.equal(p.parse("Naahoom Kitaaba 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Noh 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (hdy)", () => {
		const samples = [
			"Naahoom Kitaaba 1:1",
			"Noh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (hdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (hdy)", () => {
		assert.equal(p.parse("Inbaaqoom Kitaaba 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Inb 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (hdy)", () => {
		const samples = [
			"Inbaaqoom Kitaaba 1:1",
			"Inb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (hdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (hdy)", () => {
		assert.equal(p.parse("Safooniyaas Kitaaba 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Saf 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (hdy)", () => {
		const samples = [
			"Safooniyaas Kitaaba 1:1",
			"Saf 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (hdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (hdy)", () => {
		assert.equal(p.parse("Hage'i Kitaaba 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (hdy)", () => {
		const samples = [
			"Hage'i Kitaaba 1:1",
			"Hag 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (hdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (hdy)", () => {
		assert.equal(p.parse("Zakkaaryaas Kitaaba 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zak 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (hdy)", () => {
		const samples = [
			"Zakkaaryaas Kitaaba 1:1",
			"Zak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (hdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (hdy)", () => {
		assert.equal(p.parse("Milkiyaas Kitaaba 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mil 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (hdy)", () => {
		const samples = [
			"Milkiyaas Kitaaba 1:1",
			"Mil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (hdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (hdy)", () => {
		assert.equal(p.parse("Maatiwoos Mishiraachcha 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (hdy)", () => {
		const samples = [
			"Maatiwoos Mishiraachcha 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (hdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (hdy)", () => {
		assert.equal(p.parse("Maarqoos Mishiraachcha 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mar 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (hdy)", () => {
		const samples = [
			"Maarqoos Mishiraachcha 1:1",
			"Mar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (hdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (hdy)", () => {
		assert.equal(p.parse("Luqaas Mishiraachcha 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luq 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (hdy)", () => {
		const samples = [
			"Luqaas Mishiraachcha 1:1",
			"Luq 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (hdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (hdy)", () => {
		assert.equal(p.parse("1Yohaannis Asso 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1Yoh 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (hdy)", () => {
		const samples = [
			"1Yohaannis Asso 1:1",
			"1Yoh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (hdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (hdy)", () => {
		assert.equal(p.parse("2Yohaannis Asso 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2Yoh 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (hdy)", () => {
		const samples = [
			"2Yohaannis Asso 1:1",
			"2Yoh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (hdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (hdy)", () => {
		assert.equal(p.parse("3Yohaannis Asso 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Yoh 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (hdy)", () => {
		const samples = [
			"3Yohaannis Asso 1:1",
			"3Yoh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (hdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (hdy)", () => {
		assert.equal(p.parse("Yohaannis Mishiraachcha 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yoh 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (hdy)", () => {
		const samples = [
			"Yohaannis Mishiraachcha 1:1",
			"Yoh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (hdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (hdy)", () => {
		assert.equal(p.parse("Asse'amaa'n Baxo 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Ass 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (hdy)", () => {
		const samples = [
			"Asse'amaa'n Baxo 1:1",
			"Ass 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (hdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (hdy)", () => {
		assert.equal(p.parse("Oroome'i Asso 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Oro 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (hdy)", () => {
		const samples = [
			"Oroome'i Asso 1:1",
			"Oro 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (hdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (hdy)", () => {
		assert.equal(p.parse("1Qorontoos Asso 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Qor 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (hdy)", () => {
		const samples = [
			"1Qorontoos Asso 1:1",
			"1Qor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (hdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (hdy)", () => {
		assert.equal(p.parse("2Qorontoos Asso 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Qor 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (hdy)", () => {
		const samples = [
			"2Qorontoos Asso 1:1",
			"2Qor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (hdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (hdy)", () => {
		assert.equal(p.parse("Qollaasiyaas Asso 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Qol 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (hdy)", () => {
		const samples = [
			"Qollaasiyaas Asso 1:1",
			"Qol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (hdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (hdy)", () => {
		assert.equal(p.parse("Galatiy Asso 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (hdy)", () => {
		const samples = [
			"Galatiy Asso 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (hdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (hdy)", () => {
		assert.equal(p.parse("Efeesoon Asso 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efe 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (hdy)", () => {
		const samples = [
			"Efeesoon Asso 1:1",
			"Efe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (hdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (hdy)", () => {
		assert.equal(p.parse("Filiphphisiyus Asso 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filp 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (hdy)", () => {
		const samples = [
			"Filiphphisiyus Asso 1:1",
			"Filp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (hdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (hdy)", () => {
		assert.equal(p.parse("1Tasalonqe'i Asso 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Tas 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (hdy)", () => {
		const samples = [
			"1Tasalonqe'i Asso 1:1",
			"1Tas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (hdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (hdy)", () => {
		assert.equal(p.parse("2Tasalonqe'i Asso 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Tas 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (hdy)", () => {
		const samples = [
			"2Tasalonqe'i Asso 1:1",
			"2Tas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (hdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (hdy)", () => {
		assert.equal(p.parse("1Ximootoos Asso 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Xim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (hdy)", () => {
		const samples = [
			"1Ximootoos Asso 1:1",
			"1Xim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (hdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (hdy)", () => {
		assert.equal(p.parse("2Ximootoos Asso 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Xim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (hdy)", () => {
		const samples = [
			"2Ximootoos Asso 1:1",
			"2Xim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (hdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (hdy)", () => {
		assert.equal(p.parse("Tiito'i Asso 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (hdy)", () => {
		const samples = [
			"Tiito'i Asso 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (hdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (hdy)", () => {
		assert.equal(p.parse("Filimoon Asso 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Film 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (hdy)", () => {
		const samples = [
			"Filimoon Asso 1:1",
			"Film 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (hdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (hdy)", () => {
		assert.equal(p.parse("Ibro'i Asso 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ibr 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (hdy)", () => {
		const samples = [
			"Ibro'i Asso 1:1",
			"Ibr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (hdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (hdy)", () => {
		assert.equal(p.parse("Yaaqoob Asso 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yaq 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (hdy)", () => {
		const samples = [
			"Yaaqoob Asso 1:1",
			"Yaq 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (hdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (hdy)", () => {
		assert.equal(p.parse("1Pheexiroos Asso 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Phex 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (hdy)", () => {
		const samples = [
			"1Pheexiroos Asso 1:1",
			"1Phex 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (hdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (hdy)", () => {
		assert.equal(p.parse("2Pheexiroos Asso 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Phex 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (hdy)", () => {
		const samples = [
			"2Pheexiroos Asso 1:1",
			"2Phex 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (hdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (hdy)", () => {
		assert.equal(p.parse("Yihud Asso 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yih 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (hdy)", () => {
		const samples = [
			"Yihud Asso 1:1",
			"Yih 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (hdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (hdy)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yohaannis Asso - 3Yohaannis Asso").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yohaannis Asso – 3Yohaannis Asso").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yohaannis Asso — 3Yohaannis Asso").osis(), "1John.1-3John.1");
	});
});
