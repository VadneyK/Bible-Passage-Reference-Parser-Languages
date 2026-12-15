import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/nsm.js";

describe("Localized book Gen (nsm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (nsm)", () => {
		assert.equal(p.parse("Bothubo 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Bothu 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Bot 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (nsm)", () => {
		const samples = [
			"Bothubo 1:1",
			"Bothu 1:1",
			"Bot 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (nsm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (nsm)", () => {
		assert.equal(p.parse("Ipekulu 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Ipe 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (nsm)", () => {
		const samples = [
			"Ipekulu 1:1",
			"Ipe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (nsm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (nsm)", () => {
		assert.equal(p.parse("Achinemi 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Achine 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Achi 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (nsm)", () => {
		const samples = [
			"Achinemi 1:1",
			"Achine 1:1",
			"Achi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (nsm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (nsm)", () => {
		assert.equal(p.parse("Akikihi 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Akiki 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Aki 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (nsm)", () => {
		const samples = [
			"Akikihi 1:1",
			"Akiki 1:1",
			"Aki 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (nsm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (nsm)", () => {
		assert.equal(p.parse("Akumlo 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Akm 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (nsm)", () => {
		const samples = [
			"Akumlo 1:1",
			"Akm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (nsm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (nsm)", () => {
		assert.equal(p.parse("Piyekusu 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Piyeküsü 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Piye 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (nsm)", () => {
		const samples = [
			"Piyekusu 1:1",
			"Piyeküsü 1:1",
			"Piye 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (nsm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (nsm)", () => {
		assert.equal(p.parse("Zahkiniu 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Zakiniu 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Zaki 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Zak 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (nsm)", () => {
		const samples = [
			"Zahkiniu 1:1",
			"Zakiniu 1:1",
			"Zaki 1:1",
			"Zak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (nsm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (nsm)", () => {
		assert.equal(p.parse("Joshua 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Joshu 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Josh 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (nsm)", () => {
		const samples = [
			"Joshua 1:1",
			"Joshu 1:1",
			"Josh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (nsm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (nsm)", () => {
		assert.equal(p.parse("Xakuthami 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Xaküthami 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Xaku 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Xak 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (nsm)", () => {
		const samples = [
			"Xakuthami 1:1",
			"Xaküthami 1:1",
			"Xaku 1:1",
			"Xak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (nsm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (nsm)", () => {
		assert.equal(p.parse("Ruth 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rut 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (nsm)", () => {
		const samples = [
			"Ruth 1:1",
			"Rut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (nsm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (nsm)", () => {
		assert.equal(p.parse("Isaiah 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isaya 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isa 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (nsm)", () => {
		const samples = [
			"Isaiah 1:1",
			"Isaya 1:1",
			"Isa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (nsm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (nsm)", () => {
		assert.equal(p.parse("1 Samu 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samu 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Samuel Atughiu 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Samuel Atüghüu 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sa 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (nsm)", () => {
		const samples = [
			"1 Samu 1:1",
			"1. Samu 1:1",
			"Samuel Atughiu 1:1",
			"Samuel Atüghüu 1:1",
			"1Sa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (nsm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (nsm)", () => {
		assert.equal(p.parse("2 Samu 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samu 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Samuel Akiniu 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sa 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (nsm)", () => {
		const samples = [
			"2 Samu 1:1",
			"2. Samu 1:1",
			"Samuel Akiniu 1:1",
			"2Sa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (nsm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (nsm)", () => {
		assert.equal(p.parse("1 Kuka 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Kuka 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Kukami Atughiu 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Kükami Atüghüu 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Kük 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (nsm)", () => {
		const samples = [
			"1 Kuka 1:1",
			"1. Kuka 1:1",
			"Kukami Atughiu 1:1",
			"Kükami Atüghüu 1:1",
			"1Kük 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (nsm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (nsm)", () => {
		assert.equal(p.parse("2 Kuka 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Kuka 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Kukami Akiniu 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Kükami Akiniu 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Kük 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (nsm)", () => {
		const samples = [
			"2 Kuka 1:1",
			"2. Kuka 1:1",
			"Kukami Akiniu 1:1",
			"Kükami Akiniu 1:1",
			"2Kük 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (nsm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (nsm)", () => {
		assert.equal(p.parse("1 Yeki 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Yeki 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Yekikithi Atughiu 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Yekikithi Atüghüu 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Yek 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (nsm)", () => {
		const samples = [
			"1 Yeki 1:1",
			"1. Yeki 1:1",
			"Yekikithi Atughiu 1:1",
			"Yekikithi Atüghüu 1:1",
			"1Yek 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (nsm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (nsm)", () => {
		assert.equal(p.parse("2 Yeki 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Yeki 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Yekikithi Akiniu 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Yek 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (nsm)", () => {
		const samples = [
			"2 Yeki 1:1",
			"2. Yeki 1:1",
			"Yekikithi Akiniu 1:1",
			"2Yek 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (nsm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (nsm)", () => {
		assert.equal(p.parse("Ezra 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezr 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (nsm)", () => {
		const samples = [
			"Ezra 1:1",
			"Ezr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (nsm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (nsm)", () => {
		assert.equal(p.parse("Nehemiah 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nehemia 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nehe 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (nsm)", () => {
		const samples = [
			"Nehemiah 1:1",
			"Nehemia 1:1",
			"Nehe 1:1",
			"Neh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (nsm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (nsm)", () => {
		assert.equal(p.parse("Esther 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Est 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (nsm)", () => {
		const samples = [
			"Esther 1:1",
			"Est 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (nsm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (nsm)", () => {
		assert.equal(p.parse("Job 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (nsm)", () => {
		const samples = [
			"Job 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (nsm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (nsm)", () => {
		assert.equal(p.parse("Leshele 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Leshe 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Lesh 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (nsm)", () => {
		const samples = [
			"Leshele 1:1",
			"Leshe 1:1",
			"Lesh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (nsm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (nsm)", () => {
		assert.equal(p.parse("Ahole 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Aho 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (nsm)", () => {
		const samples = [
			"Ahole 1:1",
			"Aho 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (nsm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (nsm)", () => {
		assert.equal(p.parse("Yetsapiu 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Yetsa 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Yets 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (nsm)", () => {
		const samples = [
			"Yetsapiu 1:1",
			"Yetsa 1:1",
			"Yets 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (nsm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (nsm)", () => {
		assert.equal(p.parse("Ale Kimchi 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Akimchi 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Ale 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (nsm)", () => {
		const samples = [
			"Ale Kimchi 1:1",
			"Akimchi 1:1",
			"Ale 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (nsm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (nsm)", () => {
		assert.equal(p.parse("Jeremiah 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jeremiya 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jere 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (nsm)", () => {
		const samples = [
			"Jeremiah 1:1",
			"Jeremiya 1:1",
			"Jere 1:1",
			"Jer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (nsm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (nsm)", () => {
		assert.equal(p.parse("Ezekiel 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezekel 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezek 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezk 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (nsm)", () => {
		const samples = [
			"Ezekiel 1:1",
			"Ezekel 1:1",
			"Ezek 1:1",
			"Ezk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (nsm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (nsm)", () => {
		assert.equal(p.parse("Daniel 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Danel 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dane 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (nsm)", () => {
		const samples = [
			"Daniel 1:1",
			"Danel 1:1",
			"Dane 1:1",
			"Dan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (nsm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (nsm)", () => {
		assert.equal(p.parse("Hosiya 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hosea 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hosi 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (nsm)", () => {
		const samples = [
			"Hosiya 1:1",
			"Hosea 1:1",
			"Hosi 1:1",
			"Hos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (nsm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (nsm)", () => {
		assert.equal(p.parse("Joyil 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Joel 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (nsm)", () => {
		const samples = [
			"Joyil 1:1",
			"Joel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (nsm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (nsm)", () => {
		assert.equal(p.parse("Amos 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amus 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Am 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (nsm)", () => {
		const samples = [
			"Amos 1:1",
			"Amus 1:1",
			"Am 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (nsm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (nsm)", () => {
		assert.equal(p.parse("Obadiah 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obadia 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obadi 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Ob 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (nsm)", () => {
		const samples = [
			"Obadiah 1:1",
			"Obadia 1:1",
			"Obadi 1:1",
			"Ob 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (nsm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (nsm)", () => {
		assert.equal(p.parse("Jonah 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jona 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jna 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (nsm)", () => {
		const samples = [
			"Jonah 1:1",
			"Jona 1:1",
			"Jna 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (nsm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (nsm)", () => {
		assert.equal(p.parse("Micah 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mika 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mic 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (nsm)", () => {
		const samples = [
			"Micah 1:1",
			"Mika 1:1",
			"Mic 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (nsm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (nsm)", () => {
		assert.equal(p.parse("Nahum 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nahu 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (nsm)", () => {
		const samples = [
			"Nahum 1:1",
			"Nahu 1:1",
			"Nah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (nsm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (nsm)", () => {
		assert.equal(p.parse("Habakkuk 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Habakuk 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Haba 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (nsm)", () => {
		const samples = [
			"Habakkuk 1:1",
			"Habakuk 1:1",
			"Haba 1:1",
			"Hab 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (nsm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (nsm)", () => {
		assert.equal(p.parse("Zephaniah 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zefania 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zefa 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zep 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (nsm)", () => {
		const samples = [
			"Zephaniah 1:1",
			"Zefania 1:1",
			"Zefa 1:1",
			"Zep 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (nsm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (nsm)", () => {
		assert.equal(p.parse("Hagayi 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Haggai 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Haga 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (nsm)", () => {
		const samples = [
			"Hagayi 1:1",
			"Haggai 1:1",
			"Haga 1:1",
			"Hag 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (nsm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (nsm)", () => {
		assert.equal(p.parse("Zechariah 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zekharia 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zekha 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zec 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (nsm)", () => {
		const samples = [
			"Zechariah 1:1",
			"Zekharia 1:1",
			"Zekha 1:1",
			"Zec 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (nsm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (nsm)", () => {
		assert.equal(p.parse("Malachi 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Malaki 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mala 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (nsm)", () => {
		const samples = [
			"Malachi 1:1",
			"Malaki 1:1",
			"Mala 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (nsm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (nsm)", () => {
		assert.equal(p.parse("Matthew 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mathi 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matt. 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mt 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (nsm)", () => {
		const samples = [
			"Matthew 1:1",
			"Mathi 1:1",
			"Matt. 1:1",
			"Mt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (nsm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (nsm)", () => {
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mk 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (nsm)", () => {
		const samples = [
			"Mark 1:1",
			"Mk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (nsm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (nsm)", () => {
		assert.equal(p.parse("Luke 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (nsm)", () => {
		const samples = [
			"Luke 1:1",
			"Luk 1:1",
			"Lk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (nsm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (nsm)", () => {
		assert.equal(p.parse("1Jn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Johan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 John 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Jn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Johan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. John 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jn 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (nsm)", () => {
		const samples = [
			"1Jn 1:1",
			"1 Johan 1:1",
			"1 John 1:1",
			"1 Jn 1:1",
			"1. Johan 1:1",
			"1. John 1:1",
			"1. Jn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (nsm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (nsm)", () => {
		assert.equal(p.parse("2Jn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Johan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 John 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Jn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Johan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. John 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jn 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (nsm)", () => {
		const samples = [
			"2Jn 1:1",
			"2 Johan 1:1",
			"2 John 1:1",
			"2 Jn 1:1",
			"2. Johan 1:1",
			"2. John 1:1",
			"2. Jn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (nsm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (nsm)", () => {
		assert.equal(p.parse("3 Johan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 John 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Jn 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Jn 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (nsm)", () => {
		const samples = [
			"3 Johan 1:1",
			"3 John 1:1",
			"3 Jn 1:1",
			"3Jn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (nsm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (nsm)", () => {
		assert.equal(p.parse("Johan 1:1").osis(), "John.1.1");
		assert.equal(p.parse("John 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jhn 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jn 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (nsm)", () => {
		const samples = [
			"Johan 1:1",
			"John 1:1",
			"Jhn 1:1",
			"Jn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (nsm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (nsm)", () => {
		assert.equal(p.parse("Apostolmi 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Aposto 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Apos 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Apo 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (nsm)", () => {
		const samples = [
			"Apostolmi 1:1",
			"Aposto 1:1",
			"Apos 1:1",
			"Apo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (nsm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (nsm)", () => {
		assert.equal(p.parse("Rommi 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (nsm)", () => {
		const samples = [
			"Rommi 1:1",
			"Rom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (nsm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (nsm)", () => {
		assert.equal(p.parse("1 Korinthiami 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kor. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kori 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korinthiami 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kor. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kori 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Ko 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (nsm)", () => {
		const samples = [
			"1 Korinthiami 1:1",
			"1 Kor. 1:1",
			"1 Kori 1:1",
			"1. Korinthiami 1:1",
			"1. Kor. 1:1",
			"1. Kori 1:1",
			"1Ko 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (nsm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (nsm)", () => {
		assert.equal(p.parse("2 Korinthiami 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kor. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kori 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korinthiami 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kor. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kori 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Ko 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (nsm)", () => {
		const samples = [
			"2 Korinthiami 1:1",
			"2 Kor. 1:1",
			"2 Kori 1:1",
			"2. Korinthiami 1:1",
			"2. Kor. 1:1",
			"2. Kori 1:1",
			"2Ko 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (nsm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (nsm)", () => {
		assert.equal(p.parse("Kolosiami 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kolo 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (nsm)", () => {
		const samples = [
			"Kolosiami 1:1",
			"Kolo 1:1",
			"Kol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (nsm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (nsm)", () => {
		assert.equal(p.parse("Galatiami 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gala 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (nsm)", () => {
		const samples = [
			"Galatiami 1:1",
			"Gala 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (nsm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (nsm)", () => {
		assert.equal(p.parse("Ephesiami 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efesiami 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efesi 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efe 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Eph 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (nsm)", () => {
		const samples = [
			"Ephesiami 1:1",
			"Efesiami 1:1",
			"Efesi 1:1",
			"Efe 1:1",
			"Eph 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (nsm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (nsm)", () => {
		assert.equal(p.parse("Filipiami 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Phil. 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fili 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Php 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (nsm)", () => {
		const samples = [
			"Filipiami 1:1",
			"Phil. 1:1",
			"Fili 1:1",
			"Php 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (nsm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (nsm)", () => {
		assert.equal(p.parse("1 Thessaloniami 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Thesaloniami 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Thes. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Thesa 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Thessaloniami 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Thesaloniami 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Thes. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Thesa 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Th 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (nsm)", () => {
		const samples = [
			"1 Thessaloniami 1:1",
			"1 Thesaloniami 1:1",
			"1 Thes. 1:1",
			"1 Thesa 1:1",
			"1. Thessaloniami 1:1",
			"1. Thesaloniami 1:1",
			"1. Thes. 1:1",
			"1. Thesa 1:1",
			"1Th 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (nsm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (nsm)", () => {
		assert.equal(p.parse("2 Thessaloniami 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Thesaloniami 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Thes. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Thesa 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Thessaloniami 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Thesaloniami 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Thes. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Thesa 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Th 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (nsm)", () => {
		const samples = [
			"2 Thessaloniami 1:1",
			"2 Thesaloniami 1:1",
			"2 Thes. 1:1",
			"2 Thesa 1:1",
			"2. Thessaloniami 1:1",
			"2. Thesaloniami 1:1",
			"2. Thes. 1:1",
			"2. Thesa 1:1",
			"2Th 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (nsm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (nsm)", () => {
		assert.equal(p.parse("1 Timothi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timothy 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timothi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timothy 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Ti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tm 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (nsm)", () => {
		const samples = [
			"1 Timothi 1:1",
			"1 Timothy 1:1",
			"1 Tim. 1:1",
			"1 Timo 1:1",
			"1. Timothi 1:1",
			"1. Timothy 1:1",
			"1. Tim. 1:1",
			"1. Timo 1:1",
			"1Ti 1:1",
			"1Tm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (nsm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (nsm)", () => {
		assert.equal(p.parse("2 Timothi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timothy 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timothi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timothy 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Ti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tm 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (nsm)", () => {
		const samples = [
			"2 Timothi 1:1",
			"2 Timothy 1:1",
			"2 Tim. 1:1",
			"2 Timo 1:1",
			"2. Timothi 1:1",
			"2. Timothy 1:1",
			"2. Tim. 1:1",
			"2. Timo 1:1",
			"2Ti 1:1",
			"2Tm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (nsm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (nsm)", () => {
		assert.equal(p.parse("Titus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tito 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (nsm)", () => {
		const samples = [
			"Titus 1:1",
			"Tito 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (nsm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (nsm)", () => {
		assert.equal(p.parse("Philemon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filemon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("File 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Phm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (nsm)", () => {
		const samples = [
			"Philemon 1:1",
			"Filemon 1:1",
			"File 1:1",
			"Phm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (nsm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (nsm)", () => {
		assert.equal(p.parse("Ibrimi 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb. 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ibri 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ibr 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (nsm)", () => {
		const samples = [
			"Ibrimi 1:1",
			"Heb. 1:1",
			"Ibri 1:1",
			"Heb 1:1",
			"Ibr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (nsm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (nsm)", () => {
		assert.equal(p.parse("James 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jems 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jas 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (nsm)", () => {
		const samples = [
			"James 1:1",
			"Jems 1:1",
			"Jas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (nsm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (nsm)", () => {
		assert.equal(p.parse("1 Peter 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pitor 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pit 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Peter 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pitor 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pit 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pe 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (nsm)", () => {
		const samples = [
			"1 Peter 1:1",
			"1 Pitor 1:1",
			"1 Pit 1:1",
			"1. Peter 1:1",
			"1. Pitor 1:1",
			"1. Pit 1:1",
			"1Pe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (nsm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (nsm)", () => {
		assert.equal(p.parse("2 Peter 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pitor 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pit 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Peter 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pitor 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pit 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pe 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (nsm)", () => {
		const samples = [
			"2 Peter 1:1",
			"2 Pitor 1:1",
			"2 Pit 1:1",
			"2. Peter 1:1",
			"2. Pitor 1:1",
			"2. Pit 1:1",
			"2Pe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (nsm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (nsm)", () => {
		assert.equal(p.parse("Juda 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jude 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jud 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (nsm)", () => {
		const samples = [
			"Juda 1:1",
			"Jude 1:1",
			"Jud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (nsm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (nsm)", () => {
		assert.equal(p.parse("Titus 1:1 - 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Titus 1:1 – 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Titus 1:1 — 2").osis(), "Titus.1.1-Titus.1.2");
	});
});
describe("Parser helper should handle chapters (nsm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (nsm)", () => {
		assert.equal(p.parse("Titus 1:1, chapter 2").osis(), "Titus.1.1,Titus.2");
	});
});
describe("Parser helper should handle book ranges (nsm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (nsm)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Jn - 3 Johan").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Jn – 3 Johan").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Jn — 3 Johan").osis(), "1John.1-3John.1");
	});
});
