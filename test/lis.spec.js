import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/lis.js";

describe("Localized book Gen (lis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (lis)", () => {
		assert.equal(p.parse("yi ce yi wu To L 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("wu 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (lis)", () => {
		const samples = [
			"yi ce yi wu To L 1:1",
			"wu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (lis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (lis)", () => {
		assert.equal(p.parse("do je To L 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("do 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (lis)", () => {
		const samples = [
			"do je To L 1:1",
			"do 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (lis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (lis)", () => {
		assert.equal(p.parse("lE-yi To L 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("lE 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (lis)", () => {
		const samples = [
			"lE-yi To L 1:1",
			"lE 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (lis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (lis)", () => {
		assert.equal(p.parse("p xy U To L 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("U 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (lis)", () => {
		const samples = [
			"p xy U To L 1:1",
			"U 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (lis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (lis)", () => {
		assert.equal(p.parse("a CyH jE To L 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (lis)", () => {
		const samples = [
			"a CyH jE To L 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (lis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (lis)", () => {
		assert.equal(p.parse("mo gL du To L 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Mo 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (lis)", () => {
		const samples = [
			"mo gL du To L 1:1",
			"Mo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (lis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (lis)", () => {
		assert.equal(p.parse("jU k bA m. To L 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("jU 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (lis)", () => {
		const samples = [
			"jU k bA m. To L 1:1",
			"jU 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (lis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (lis)", () => {
		assert.equal(p.parse("yo-xu To L 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("xu 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (lis)", () => {
		const samples = [
			"yo-xu To L 1:1",
			"xu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (lis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (lis)", () => {
		assert.equal(p.parse("bA mu xy, P To L 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("bA 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (lis)", () => {
		const samples = [
			"bA mu xy, P To L 1:1",
			"bA 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (lis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (lis)", () => {
		assert.equal(p.parse("Ru-te To L 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Ru 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (lis)", () => {
		const samples = [
			"Ru-te To L 1:1",
			"Ru 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (lis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (lis)", () => {
		assert.equal(p.parse("yi-s-y To L 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("s 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (lis)", () => {
		const samples = [
			"yi-s-y To L 1:1",
			"s 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (lis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (lis)", () => {
		assert.equal(p.parse("1 w ti To L 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 w 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. w ti To L 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. w 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (lis)", () => {
		const samples = [
			"1 w ti To L 1:1",
			"1 w 1:1",
			"1. w ti To L 1:1",
			"1. w 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (lis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (lis)", () => {
		assert.equal(p.parse("2 w ti To L 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 w 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. w ti To L 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. w 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (lis)", () => {
		const samples = [
			"2 w ti To L 1:1",
			"2 w 1:1",
			"2. w ti To L 1:1",
			"2. w 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (lis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (lis)", () => {
		assert.equal(p.parse("E,-sL-l To L 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("sL 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (lis)", () => {
		const samples = [
			"E,-sL-l To L 1:1",
			"sL 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (lis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (lis)", () => {
		assert.equal(p.parse("ni-y-m-y To L 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Ni 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (lis)", () => {
		const samples = [
			"ni-y-m-y To L 1:1",
			"Ni 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (lis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (lis)", () => {
		assert.equal(p.parse("E-sl-te To L 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("E 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (lis)", () => {
		const samples = [
			"E-sl-te To L 1:1",
			"E 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (lis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (lis)", () => {
		assert.equal(p.parse("yo-be To L 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("be 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (lis)", () => {
		const samples = [
			"yo-be To L 1:1",
			"be 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (lis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (lis)", () => {
		assert.equal(p.parse("Vo jE To L 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("jE 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (lis)", () => {
		const samples = [
			"Vo jE To L 1:1",
			"jE 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (lis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (lis)", () => {
		assert.equal(p.parse("m. mi c P To L 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("c 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (lis)", () => {
		const samples = [
			"m. mi c P To L 1:1",
			"c 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (lis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (lis)", () => {
		assert.equal(p.parse("1 c mi To L 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 mi 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. c mi To L 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. mi 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (lis)", () => {
		const samples = [
			"1 c mi To L 1:1",
			"1 mi 1:1",
			"1. c mi To L 1:1",
			"1. mi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (lis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (lis)", () => {
		assert.equal(p.parse("2 c mi To L 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 mi 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. c mi To L 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. mi 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (lis)", () => {
		const samples = [
			"2 c mi To L 1:1",
			"2 mi 1:1",
			"2. c mi To L 1:1",
			"2. mi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (lis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (lis)", () => {
		assert.equal(p.parse("so-lo-mo mu gw To L 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("So 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (lis)", () => {
		const samples = [
			"so-lo-mo mu gw To L 1:1",
			"So 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (lis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (lis)", () => {
		assert.equal(p.parse("mu gw To L 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("gw 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (lis)", () => {
		const samples = [
			"mu gw To L 1:1",
			"gw 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (lis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (lis)", () => {
		assert.equal(p.parse("1 s-mu-ye To L 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 mu 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. s-mu-ye To L 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. mu 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (lis)", () => {
		const samples = [
			"1 s-mu-ye To L 1:1",
			"1 mu 1:1",
			"1. s-mu-ye To L 1:1",
			"1. mu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (lis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (lis)", () => {
		assert.equal(p.parse("2 s-mu-ye To L 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 mu 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. s-mu-ye To L 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. mu 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (lis)", () => {
		const samples = [
			"2 s-mu-ye To L 1:1",
			"2 mu 1:1",
			"2. s-mu-ye To L 1:1",
			"2. mu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (lis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (lis)", () => {
		assert.equal(p.parse("ye-li-mi To L 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Ye 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (lis)", () => {
		const samples = [
			"ye-li-mi To L 1:1",
			"Ye 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (lis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (lis)", () => {
		assert.equal(p.parse("yi-xi-ce To L 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("ce 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (lis)", () => {
		const samples = [
			"yi-xi-ce To L 1:1",
			"ce 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (lis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (lis)", () => {
		assert.equal(p.parse("d-ni-le To L 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("d 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (lis)", () => {
		const samples = [
			"d-ni-le To L 1:1",
			"d 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (lis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (lis)", () => {
		assert.equal(p.parse("ho-xi-y To L 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Ho 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (lis)", () => {
		const samples = [
			"ho-xi-y To L 1:1",
			"Ho 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (lis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (lis)", () => {
		assert.equal(p.parse("a-mo-si To L 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("a 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (lis)", () => {
		const samples = [
			"a-mo-si To L 1:1",
			"a 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (lis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (lis)", () => {
		assert.equal(p.parse("o-bD-d-y; To L 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("o 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (lis)", () => {
		const samples = [
			"o-bD-d-y; To L 1:1",
			"o 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (lis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (lis)", () => {
		assert.equal(p.parse("yo,-n To L 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("n 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (lis)", () => {
		const samples = [
			"yo,-n To L 1:1",
			"n 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (lis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (lis)", () => {
		assert.equal(p.parse("Mi-kd: To L 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (lis)", () => {
		const samples = [
			"Mi-kd: To L 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (lis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (lis)", () => {
		assert.equal(p.parse("ne-yu-mD To L 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Ne 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (lis)", () => {
		const samples = [
			"ne-yu-mD To L 1:1",
			"Ne 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (lis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (lis)", () => {
		assert.equal(p.parse("H-b-kl To L 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("h 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (lis)", () => {
		const samples = [
			"H-b-kl To L 1:1",
			"h 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (lis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (lis)", () => {
		assert.equal(p.parse("Rd-j-n-y; To L 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("J 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (lis)", () => {
		const samples = [
			"Rd-j-n-y; To L 1:1",
			"J 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (lis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (lis)", () => {
		assert.equal(p.parse("h-kD To L 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (lis)", () => {
		const samples = [
			"h-kD To L 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (lis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (lis)", () => {
		assert.equal(p.parse("s-cy-li-y To L 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (lis)", () => {
		const samples = [
			"s-cy-li-y To L 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (lis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (lis)", () => {
		assert.equal(p.parse("MA-lD-kd To L 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("mA 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (lis)", () => {
		const samples = [
			"MA-lD-kd To L 1:1",
			"mA 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (lis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (lis)", () => {
		assert.equal(p.parse("m-Ti To L 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("m 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (lis)", () => {
		const samples = [
			"m-Ti To L 1:1",
			"m 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (lis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (lis)", () => {
		assert.equal(p.parse("m-Ko To L 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (lis)", () => {
		const samples = [
			"m-Ko To L 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (lis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (lis)", () => {
		assert.equal(p.parse("lu-K To L 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lu 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (lis)", () => {
		const samples = [
			"lu-K To L 1:1",
			"Lu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (lis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (lis)", () => {
		assert.equal(p.parse("1 yo-v To L 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yo 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. yo-v To L 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yo 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (lis)", () => {
		const samples = [
			"1 yo-v To L 1:1",
			"1 Yo 1:1",
			"1. yo-v To L 1:1",
			"1. Yo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (lis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (lis)", () => {
		assert.equal(p.parse("2 yo-v To L 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yo 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. yo-v To L 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yo 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (lis)", () => {
		const samples = [
			"2 yo-v To L 1:1",
			"2 Yo 1:1",
			"2. yo-v To L 1:1",
			"2. Yo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (lis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (lis)", () => {
		assert.equal(p.parse("3 yo-v To L 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yo 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. yo-v To L 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yo 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (lis)", () => {
		const samples = [
			"3 yo-v To L 1:1",
			"3 Yo 1:1",
			"3. yo-v To L 1:1",
			"3. Yo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (lis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (lis)", () => {
		assert.equal(p.parse("yo-v To L 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yo 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (lis)", () => {
		const samples = [
			"yo-v To L 1:1",
			"Yo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (lis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (lis)", () => {
		assert.equal(p.parse("fi du To L 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("fi 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (lis)", () => {
		const samples = [
			"fi du To L 1:1",
			"fi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (lis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (lis)", () => {
		assert.equal(p.parse("ro-m To L 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Ro 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (lis)", () => {
		const samples = [
			"ro-m To L 1:1",
			"Ro 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (lis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (lis)", () => {
		assert.equal(p.parse("1 Ko-lE-Tu To L 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 lE 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Ko-lE-Tu To L 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. lE 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (lis)", () => {
		const samples = [
			"1 Ko-lE-Tu To L 1:1",
			"1 lE 1:1",
			"1. Ko-lE-Tu To L 1:1",
			"1. lE 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (lis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (lis)", () => {
		assert.equal(p.parse("2 Ko-lE-Tu To L 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 lE 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Ko-lE-Tu To L 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. lE 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (lis)", () => {
		const samples = [
			"2 Ko-lE-Tu To L 1:1",
			"2 lE 1:1",
			"2. Ko-lE-Tu To L 1:1",
			"2. lE 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (lis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (lis)", () => {
		assert.equal(p.parse("ko-lo-xi To L 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (lis)", () => {
		const samples = [
			"ko-lo-xi To L 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (lis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (lis)", () => {
		assert.equal(p.parse("g-l-Ti-y To L 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("g 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (lis)", () => {
		const samples = [
			"g-l-Ti-y To L 1:1",
			"g 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (lis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (lis)", () => {
		assert.equal(p.parse("yi-Ju-so To L 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("yi 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (lis)", () => {
		const samples = [
			"yi-Ju-so To L 1:1",
			"yi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (lis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (lis)", () => {
		assert.equal(p.parse("Pi-li-Pi To L 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("li 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (lis)", () => {
		const samples = [
			"Pi-li-Pi To L 1:1",
			"li 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (lis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (lis)", () => {
		assert.equal(p.parse("1 Te-s-lo-ni-y To L 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Te 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Te-s-lo-ni-y To L 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Te 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (lis)", () => {
		const samples = [
			"1 Te-s-lo-ni-y To L 1:1",
			"1 Te 1:1",
			"1. Te-s-lo-ni-y To L 1:1",
			"1. Te 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (lis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (lis)", () => {
		assert.equal(p.parse("2 Te-s-lo-ni-y To L 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Te 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Te-s-lo-ni-y To L 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Te 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (lis)", () => {
		const samples = [
			"2 Te-s-lo-ni-y To L 1:1",
			"2 Te 1:1",
			"2. Te-s-lo-ni-y To L 1:1",
			"2. Te 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (lis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (lis)", () => {
		assert.equal(p.parse("1 Ti-mo-Ti-wu To L 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Ti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Ti-mo-Ti-wu To L 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Ti 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (lis)", () => {
		const samples = [
			"1 Ti-mo-Ti-wu To L 1:1",
			"1 Ti 1:1",
			"1. Ti-mo-Ti-wu To L 1:1",
			"1. Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (lis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (lis)", () => {
		assert.equal(p.parse("2 Ti-mo-Ti-wu To L 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Ti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Ti-mo-Ti-wu To L 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Ti 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (lis)", () => {
		const samples = [
			"2 Ti-mo-Ti-wu To L 1:1",
			"2 Ti 1:1",
			"2. Ti-mo-Ti-wu To L 1:1",
			"2. Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (lis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (lis)", () => {
		assert.equal(p.parse("Pi-li-mD To L 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("mD 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (lis)", () => {
		const samples = [
			"Pi-li-mD To L 1:1",
			"mD 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (lis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (lis)", () => {
		assert.equal(p.parse("vi-bE-ru To L 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("vi 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (lis)", () => {
		const samples = [
			"vi-bE-ru To L 1:1",
			"vi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (lis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (lis)", () => {
		assert.equal(p.parse("y-ku To L 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("y 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (lis)", () => {
		const samples = [
			"y-ku To L 1:1",
			"y 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (lis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (lis)", () => {
		assert.equal(p.parse("1 Pi-te To L 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pi 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pi-te To L 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pi 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (lis)", () => {
		const samples = [
			"1 Pi-te To L 1:1",
			"1 Pi 1:1",
			"1. Pi-te To L 1:1",
			"1. Pi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (lis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (lis)", () => {
		assert.equal(p.parse("2 Pi-te To L 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pi 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pi-te To L 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pi 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (lis)", () => {
		const samples = [
			"2 Pi-te To L 1:1",
			"2 Pi 1:1",
			"2. Pi-te To L 1:1",
			"2. Pi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (lis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (lis)", () => {
		assert.equal(p.parse("yu-t To L 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yu 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (lis)", () => {
		const samples = [
			"yu-t To L 1:1",
			"Yu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (lis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (lis)", () => {
		assert.equal(p.parse("yo-L To L 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("L 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (lis)", () => {
		const samples = [
			"yo-L To L 1:1",
			"L 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (lis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (lis)", () => {
		assert.equal(p.parse("Ti-to To L 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("To 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (lis)", () => {
		const samples = [
			"Ti-to To L 1:1",
			"To 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam,Zech (lis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam,Zech (lis)", () => {
		assert.equal(p.parse("Cy 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("cy 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam,Zech (lis)", () => {
		const samples = [
			"Cy 1:1",
			"cy 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic,Hag (lis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic,Hag (lis)", () => {
		assert.equal(p.parse("Kd 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("kD 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic,Hag (lis)", () => {
		const samples = [
			"Kd 1:1",
			"kD 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark,Col (lis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark,Col (lis)", () => {
		assert.equal(p.parse("Ko 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark,Col (lis)", () => {
		const samples = [
			"Ko 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (lis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (lis)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 yo-v To L - 3 yo-v To L").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 yo-v To L – 3 yo-v To L").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 yo-v To L — 3 yo-v To L").osis(), "1John.1-3John.1");
	});
});
describe("Custom tests (lis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should match a full name before a short name inside it", () => {
		assert.equal(p.parse("yo-L To L 1:1").osis(), "Joel.1.1");
		assert.deepEqual(p.parse("yo-L To L 1:1").osis_and_indices().map((found) => found.indices), [[0,13]]);
		assert.equal(p.parse("Ti-to To L 1:1").osis(), "Titus.1.1");
		assert.deepEqual(p.parse("Ti-to To L 1:1").osis_and_indices().map((found) => found.indices), [[0,14]]);
		assert.equal(p.parse("yo-v To L 1:1").osis(), "John.1.1");
		assert.deepEqual(p.parse("yo-v To L 1:1").osis_and_indices().map((found) => found.indices), [[0,13]]);
	});
});
