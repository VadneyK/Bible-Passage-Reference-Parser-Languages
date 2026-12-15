import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/tui.js";

describe("Localized book Gen (tui)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (tui)", () => {
		assert.equal(p.parse("Ti§i§gi Were 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Tĩĩgi Were 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Ti. 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Tĩĩ 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (tui)", () => {
		const samples = [
			"Ti§i§gi Were 1:1",
			"Tĩĩgi Were 1:1",
			"Ti. 1:1",
			"Tĩĩ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (tui)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (tui)", () => {
		assert.equal(p.parse("Laage Go 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Laa 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("La 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (tui)", () => {
		const samples = [
			"Laage Go 1:1",
			"Laa 1:1",
			"La 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (tui)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (tui)", () => {
		assert.equal(p.parse("Joñre Jar Lefid Wo 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Joŋre Jar Lefid Wo 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Jo. 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lef 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (tui)", () => {
		const samples = [
			"Joñre Jar Lefid Wo 1:1",
			"Joŋre Jar Lefid Wo 1:1",
			"Jo. 1:1",
			"Lef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (tui)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (tui)", () => {
		assert.equal(p.parse("Keege Jar Israyel Wo 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Kee. 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Kee 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (tui)", () => {
		const samples = [
			"Keege Jar Israyel Wo 1:1",
			"Kee. 1:1",
			"Kee 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (tui)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (tui)", () => {
		assert.equal(p.parse("Lawge Mani Jeremi Wo 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Lawge Mani Jermin Wo 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Law. 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Law 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (tui)", () => {
		const samples = [
			"Lawge Mani Jeremi Wo 1:1",
			"Lawge Mani Jermin Wo 1:1",
			"Law. 1:1",
			"Law 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (tui)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (tui)", () => {
		assert.equal(p.parse("Naage Nene 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Naage 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Naa 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (tui)", () => {
		const samples = [
			"Naage Nene 1:1",
			"Naage 1:1",
			"Naa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (tui)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (tui)", () => {
		assert.equal(p.parse("Dogge Jag Liñgi 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Dogge Jag Liŋgi 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Dog. 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Dog 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (tui)", () => {
		const samples = [
			"Dogge Jag Liñgi 1:1",
			"Dogge Jag Liŋgi 1:1",
			"Dog. 1:1",
			"Dog 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (tui)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (tui)", () => {
		assert.equal(p.parse("Josuwe 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Jos. 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Jos 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (tui)", () => {
		const samples = [
			"Josuwe 1:1",
			"Jos. 1:1",
			"Jos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (tui)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (tui)", () => {
		assert.equal(p.parse("Jar Car Kiida Wo 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Kii 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Ja 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (tui)", () => {
		const samples = [
			"Jar Car Kiida Wo 1:1",
			"Kii 1:1",
			"Ja 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (tui)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (tui)", () => {
		assert.equal(p.parse("Rud 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Ru 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (tui)", () => {
		const samples = [
			"Rud 1:1",
			"Ru 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (tui)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (tui)", () => {
		assert.equal(p.parse("Esayi 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Esa. 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Esay 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Esa 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (tui)", () => {
		const samples = [
			"Esayi 1:1",
			"Esa. 1:1",
			"Esay 1:1",
			"Esa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (tui)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (tui)", () => {
		assert.equal(p.parse("1 Samyel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sam. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samyel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sam. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sam 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (tui)", () => {
		const samples = [
			"1 Samyel 1:1",
			"1 Sam. 1:1",
			"1 Sam 1:1",
			"1. Samyel 1:1",
			"1. Sam. 1:1",
			"1. Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (tui)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (tui)", () => {
		assert.equal(p.parse("2 Samyel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sam. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samyel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sam. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sam 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (tui)", () => {
		const samples = [
			"2 Samyel 1:1",
			"2 Sam. 1:1",
			"2 Sam 1:1",
			"2. Samyel 1:1",
			"2. Sam. 1:1",
			"2. Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (tui)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (tui)", () => {
		assert.equal(p.parse("1 Wañre Wo 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Waŋre Wo 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Wañ. 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Waŋ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Wañre Wo 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Waŋre Wo 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Wañ. 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Waŋ 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (tui)", () => {
		const samples = [
			"1 Wañre Wo 1:1",
			"1 Waŋre Wo 1:1",
			"1 Wañ. 1:1",
			"1 Waŋ 1:1",
			"1. Wañre Wo 1:1",
			"1. Waŋre Wo 1:1",
			"1. Wañ. 1:1",
			"1. Waŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (tui)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (tui)", () => {
		assert.equal(p.parse("2 Wañre Wo 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Waŋre Wo 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Wañ. 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Waŋ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Wañre Wo 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Waŋre Wo 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Wañ. 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Waŋ 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (tui)", () => {
		const samples = [
			"2 Wañre Wo 1:1",
			"2 Waŋre Wo 1:1",
			"2 Wañ. 1:1",
			"2 Waŋ 1:1",
			"2. Wañre Wo 1:1",
			"2. Waŋre Wo 1:1",
			"2. Wañ. 1:1",
			"2. Waŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (tui)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (tui)", () => {
		assert.equal(p.parse("1 Kronig 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Kro. 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Kro 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Kronig 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Kro. 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Kro 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (tui)", () => {
		const samples = [
			"1 Kronig 1:1",
			"1 Kro. 1:1",
			"1 Kro 1:1",
			"1. Kronig 1:1",
			"1. Kro. 1:1",
			"1. Kro 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (tui)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (tui)", () => {
		assert.equal(p.parse("2 Kronig 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Kro. 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Kro 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Kronig 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Kro. 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Kro 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (tui)", () => {
		const samples = [
			"2 Kronig 1:1",
			"2 Kro. 1:1",
			"2 Kro 1:1",
			"2. Kronig 1:1",
			"2. Kro. 1:1",
			"2. Kro 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (tui)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (tui)", () => {
		assert.equal(p.parse("Esdras 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Esd. 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Esd 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (tui)", () => {
		const samples = [
			"Esdras 1:1",
			"Esd. 1:1",
			"Esd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (tui)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (tui)", () => {
		assert.equal(p.parse("Nehemi 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Ne 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (tui)", () => {
		const samples = [
			"Nehemi 1:1",
			"Neh 1:1",
			"Ne 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (tui)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (tui)", () => {
		assert.equal(p.parse("Ester 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Est. 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Est 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (tui)", () => {
		const samples = [
			"Ester 1:1",
			"Est. 1:1",
			"Est 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (tui)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (tui)", () => {
		assert.equal(p.parse("Job 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (tui)", () => {
		const samples = [
			"Job 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (tui)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (tui)", () => {
		assert.equal(p.parse("Jag Joçoç Wo 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Jag Jõõ Wo 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Jag. 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Jõõ 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (tui)", () => {
		const samples = [
			"Jag Joçoç Wo 1:1",
			"Jag Jõõ Wo 1:1",
			"Jag. 1:1",
			"Jõõ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (tui)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (tui)", () => {
		assert.equal(p.parse("Eklesiyaste 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ekl 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ek 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (tui)", () => {
		const samples = [
			"Eklesiyaste 1:1",
			"Ekl 1:1",
			"Ek 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (tui)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (tui)", () => {
		assert.equal(p.parse("Siñ ma de dañ siñn wo 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Siŋ Ma De Daŋ Siŋn Wo 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Sds 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Si 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (tui)", () => {
		const samples = [
			"Siñ ma de dañ siñn wo 1:1",
			"Siŋ Ma De Daŋ Siŋn Wo 1:1",
			"Sds 1:1",
			"Si 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (tui)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (tui)", () => {
		assert.equal(p.parse("Siñ Wora 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Siŋ Wora 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Siñ 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Siŋ 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (tui)", () => {
		const samples = [
			"Siñ Wora 1:1",
			"Siŋ Wora 1:1",
			"Siñ 1:1",
			"Siŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (tui)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (tui)", () => {
		assert.equal(p.parse("Jermi 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer. 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (tui)", () => {
		const samples = [
			"Jermi 1:1",
			"Jer. 1:1",
			"Jer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (tui)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (tui)", () => {
		assert.equal(p.parse("Esekiyel 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ese 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Es 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (tui)", () => {
		const samples = [
			"Esekiyel 1:1",
			"Ese 1:1",
			"Es 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (tui)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (tui)", () => {
		assert.equal(p.parse("Danyel 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Da 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (tui)", () => {
		const samples = [
			"Danyel 1:1",
			"Dan 1:1",
			"Da 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (tui)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (tui)", () => {
		assert.equal(p.parse("Ose 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Os 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (tui)", () => {
		const samples = [
			"Ose 1:1",
			"Os 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (tui)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (tui)", () => {
		assert.equal(p.parse("Jowel 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Jow 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (tui)", () => {
		const samples = [
			"Jowel 1:1",
			"Jow 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (tui)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (tui)", () => {
		assert.equal(p.parse("Amos 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amo 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Am 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (tui)", () => {
		const samples = [
			"Amos 1:1",
			"Amo 1:1",
			"Am 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (tui)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (tui)", () => {
		assert.equal(p.parse("Abdiyas 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Abd 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Ab 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (tui)", () => {
		const samples = [
			"Abdiyas 1:1",
			"Abd 1:1",
			"Ab 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (tui)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (tui)", () => {
		assert.equal(p.parse("Jonas 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jon 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jo 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (tui)", () => {
		const samples = [
			"Jonas 1:1",
			"Jon 1:1",
			"Jo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (tui)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (tui)", () => {
		assert.equal(p.parse("Mise 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mis 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mi 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (tui)", () => {
		const samples = [
			"Mise 1:1",
			"Mis 1:1",
			"Mi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (tui)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (tui)", () => {
		assert.equal(p.parse("Nahum 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Na 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (tui)", () => {
		const samples = [
			"Nahum 1:1",
			"Nah 1:1",
			"Na 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (tui)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (tui)", () => {
		assert.equal(p.parse("Habakug 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Ha 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (tui)", () => {
		const samples = [
			"Habakug 1:1",
			"Hab 1:1",
			"Ha 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (tui)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (tui)", () => {
		assert.equal(p.parse("Sofoni 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sof 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("So 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (tui)", () => {
		const samples = [
			"Sofoni 1:1",
			"Sof 1:1",
			"So 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (tui)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (tui)", () => {
		assert.equal(p.parse("Aje 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Aj 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (tui)", () => {
		const samples = [
			"Aje 1:1",
			"Aj 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (tui)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (tui)", () => {
		assert.equal(p.parse("Sakari 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Sak 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Sa 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (tui)", () => {
		const samples = [
			"Sakari 1:1",
			"Sak 1:1",
			"Sa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (tui)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (tui)", () => {
		assert.equal(p.parse("Malasi 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Ma. 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (tui)", () => {
		const samples = [
			"Malasi 1:1",
			"Ma. 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (tui)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (tui)", () => {
		assert.equal(p.parse("Matiye 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat. 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (tui)", () => {
		const samples = [
			"Matiye 1:1",
			"Mat. 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (tui)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (tui)", () => {
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (tui)", () => {
		const samples = [
			"Mark 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (tui)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (tui)", () => {
		assert.equal(p.parse("Lug 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (tui)", () => {
		const samples = [
			"Lug 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (tui)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (tui)", () => {
		assert.equal(p.parse("1 Jañ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Jaŋ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Ja 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jañ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jaŋ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Ja 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (tui)", () => {
		const samples = [
			"1 Jañ 1:1",
			"1 Jaŋ 1:1",
			"1 Ja 1:1",
			"1. Jañ 1:1",
			"1. Jaŋ 1:1",
			"1. Ja 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (tui)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (tui)", () => {
		assert.equal(p.parse("2 Jañ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Jaŋ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Ja 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jañ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jaŋ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Ja 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (tui)", () => {
		const samples = [
			"2 Jañ 1:1",
			"2 Jaŋ 1:1",
			"2 Ja 1:1",
			"2. Jañ 1:1",
			"2. Jaŋ 1:1",
			"2. Ja 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (tui)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (tui)", () => {
		assert.equal(p.parse("3 Jañ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Jaŋ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Ja 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Jañ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Jaŋ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Ja 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (tui)", () => {
		const samples = [
			"3 Jañ 1:1",
			"3 Jaŋ 1:1",
			"3 Ja 1:1",
			"3. Jañ 1:1",
			"3. Jaŋ 1:1",
			"3. Ja 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (tui)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (tui)", () => {
		assert.equal(p.parse("Jañ 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jaŋ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (tui)", () => {
		const samples = [
			"Jañ 1:1",
			"Jaŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (tui)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (tui)", () => {
		assert.equal(p.parse("Joñre 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Joŋre 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Joñ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Joŋ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (tui)", () => {
		const samples = [
			"Joñre 1:1",
			"Joŋre 1:1",
			"Joñ 1:1",
			"Joŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (tui)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (tui)", () => {
		assert.equal(p.parse("Rom Wo 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Ro 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (tui)", () => {
		const samples = [
			"Rom Wo 1:1",
			"Rom 1:1",
			"Ro 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (tui)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (tui)", () => {
		assert.equal(p.parse("1 Korente Wo 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kor. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korente Wo 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kor. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kor 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (tui)", () => {
		const samples = [
			"1 Korente Wo 1:1",
			"1 Kor. 1:1",
			"1 Kor 1:1",
			"1. Korente Wo 1:1",
			"1. Kor. 1:1",
			"1. Kor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (tui)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (tui)", () => {
		assert.equal(p.parse("2 Korente Wo 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kor. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korente Wo 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kor. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kor 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (tui)", () => {
		const samples = [
			"2 Korente Wo 1:1",
			"2 Kor. 1:1",
			"2 Kor 1:1",
			"2. Korente Wo 1:1",
			"2. Kor. 1:1",
			"2. Kor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (tui)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (tui)", () => {
		assert.equal(p.parse("Kolos Wo 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Ko 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (tui)", () => {
		const samples = [
			"Kolos Wo 1:1",
			"Kol 1:1",
			"Ko 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (tui)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (tui)", () => {
		assert.equal(p.parse("Galad Wo 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Ga 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (tui)", () => {
		const samples = [
			"Galad Wo 1:1",
			"Gal 1:1",
			"Ga 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (tui)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (tui)", () => {
		assert.equal(p.parse("Efes Wo 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efe 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ef 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (tui)", () => {
		const samples = [
			"Efes Wo 1:1",
			"Efe 1:1",
			"Ef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (tui)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (tui)", () => {
		assert.equal(p.parse("Filip Wo 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fil. 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Flp 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (tui)", () => {
		const samples = [
			"Filip Wo 1:1",
			"Fil. 1:1",
			"Flp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (tui)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (tui)", () => {
		assert.equal(p.parse("1 Tesalonig Wo 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Te 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesalonig Wo 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Te 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (tui)", () => {
		const samples = [
			"1 Tesalonig Wo 1:1",
			"1 Tes 1:1",
			"1 Te 1:1",
			"1. Tesalonig Wo 1:1",
			"1. Tes 1:1",
			"1. Te 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (tui)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (tui)", () => {
		assert.equal(p.parse("2 Tesalonig Wo 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Te 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesalonig Wo 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Te 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (tui)", () => {
		const samples = [
			"2 Tesalonig Wo 1:1",
			"2 Tes 1:1",
			"2 Te 1:1",
			"2. Tesalonig Wo 1:1",
			"2. Tes 1:1",
			"2. Te 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (tui)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (tui)", () => {
		assert.equal(p.parse("1 Timote 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Ti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timote 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Ti 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (tui)", () => {
		const samples = [
			"1 Timote 1:1",
			"1 Tim 1:1",
			"1 Ti 1:1",
			"1. Timote 1:1",
			"1. Tim 1:1",
			"1. Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (tui)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (tui)", () => {
		assert.equal(p.parse("2 Timote 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Ti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timote 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Ti 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (tui)", () => {
		const samples = [
			"2 Timote 1:1",
			"2 Tim 1:1",
			"2 Ti 1:1",
			"2. Timote 1:1",
			"2. Tim 1:1",
			"2. Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (tui)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (tui)", () => {
		assert.equal(p.parse("Tid 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Ti 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (tui)", () => {
		const samples = [
			"Tid 1:1",
			"Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (tui)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (tui)", () => {
		assert.equal(p.parse("Filemoñ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filemoŋ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Flm 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Fi 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (tui)", () => {
		const samples = [
			"Filemoñ 1:1",
			"Filemoŋ 1:1",
			"Flm 1:1",
			"Fi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (tui)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (tui)", () => {
		assert.equal(p.parse("Hebre Wo 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("He 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (tui)", () => {
		const samples = [
			"Hebre Wo 1:1",
			"Heb 1:1",
			"He 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (tui)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (tui)", () => {
		assert.equal(p.parse("Jag 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (tui)", () => {
		const samples = [
			"Jag 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (tui)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (tui)", () => {
		assert.equal(p.parse("1 Piyer 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pi. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pi 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Piyer 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pi. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pi 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (tui)", () => {
		const samples = [
			"1 Piyer 1:1",
			"1 Pi. 1:1",
			"1 Pi 1:1",
			"1. Piyer 1:1",
			"1. Pi. 1:1",
			"1. Pi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (tui)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (tui)", () => {
		assert.equal(p.parse("2 Piyer 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pi. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pi 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Piyer 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pi. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pi 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (tui)", () => {
		const samples = [
			"2 Piyer 1:1",
			"2 Pi. 1:1",
			"2 Pi 1:1",
			"2. Piyer 1:1",
			"2. Pi. 1:1",
			"2. Pi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (tui)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (tui)", () => {
		assert.equal(p.parse("Jud 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (tui)", () => {
		const samples = [
			"Jud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (tui)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (tui)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jañ - 3 Jañ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jañ – 3 Jañ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jañ — 3 Jañ").osis(), "1John.1-3John.1");
	});
});
