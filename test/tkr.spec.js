import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/tkr.js";

describe("Localized book Gen (tkr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (tkr)", () => {
		assert.equal(p.parse("Ts'ett. 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Ts'etta 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (tkr)", () => {
		const samples = [
			"Ts'ett. 1:1",
			"Ts'etta 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (tkr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (tkr)", () => {
		assert.equal(p.parse("Qığeepç'iy 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Qığ. 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (tkr)", () => {
		const samples = [
			"Qığeepç'iy 1:1",
			"Qığ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (tkr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (tkr)", () => {
		assert.equal(p.parse("Raq'ambı 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Raq'. 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (tkr)", () => {
		const samples = [
			"Raq'ambı 1:1",
			"Raq'. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (tkr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (tkr)", () => {
		assert.equal(p.parse("Q'aanun q'öb'es 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Q'.q'. 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (tkr)", () => {
		const samples = [
			"Q'aanun q'öb'es 1:1",
			"Q'.q'. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (tkr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (tkr)", () => {
		assert.equal(p.parse("Rt. 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rut 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (tkr)", () => {
		const samples = [
			"Rt. 1:1",
			"Rut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (tkr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (tkr)", () => {
		assert.equal(p.parse("1 Sam. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sam. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1-Samuelin 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (tkr)", () => {
		const samples = [
			"1 Sam. 1:1",
			"1. Sam. 1:1",
			"1-Samuelin 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (tkr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (tkr)", () => {
		assert.equal(p.parse("2 Sam. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sam. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2-Samuelin 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (tkr)", () => {
		const samples = [
			"2 Sam. 1:1",
			"2. Sam. 1:1",
			"2-Samuelin 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (tkr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (tkr)", () => {
		assert.equal(p.parse("1 Paçç. 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Paçç. 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1-Paççahaaşin 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (tkr)", () => {
		const samples = [
			"1 Paçç. 1:1",
			"1. Paçç. 1:1",
			"1-Paççahaaşin 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (tkr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (tkr)", () => {
		assert.equal(p.parse("2 Paçç. 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Paçç. 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2-Paççahaaşin 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (tkr)", () => {
		const samples = [
			"2 Paçç. 1:1",
			"2. Paçç. 1:1",
			"2-Paççahaaşin 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (tkr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (tkr)", () => {
		assert.equal(p.parse("Zabur 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Zab. 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (tkr)", () => {
		const samples = [
			"Zabur 1:1",
			"Zab. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (tkr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (tkr)", () => {
		assert.equal(p.parse("Sıleymanın uvhiybı 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Sıl. 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (tkr)", () => {
		const samples = [
			"Sıleymanın uvhiybı 1:1",
			"Sıl. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (tkr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (tkr)", () => {
		assert.equal(p.parse("Mə'əllim 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Mə'əll. 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (tkr)", () => {
		const samples = [
			"Mə'əllim 1:1",
			"Mə'əll. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (tkr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (tkr)", () => {
		assert.equal(p.parse("Daniyal 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan. 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (tkr)", () => {
		const samples = [
			"Daniyal 1:1",
			"Dan. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (tkr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (tkr)", () => {
		assert.equal(p.parse("Yunus 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Yun. 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (tkr)", () => {
		const samples = [
			"Yunus 1:1",
			"Yun. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (tkr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (tkr)", () => {
		assert.equal(p.parse("Malakiya 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal. 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (tkr)", () => {
		const samples = [
			"Malakiya 1:1",
			"Mal. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (tkr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (tkr)", () => {
		assert.equal(p.parse("Matta 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat. 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (tkr)", () => {
		const samples = [
			"Matta 1:1",
			"Mat. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (tkr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (tkr)", () => {
		assert.equal(p.parse("Luk. 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luka 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (tkr)", () => {
		const samples = [
			"Luk. 1:1",
			"Luka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (tkr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (tkr)", () => {
		assert.equal(p.parse("Yəhye 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yəh. 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (tkr)", () => {
		const samples = [
			"Yəhye 1:1",
			"Yəh. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (tkr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (tkr)", () => {
		assert.equal(p.parse("Cühüt'yaaşis 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Cüh. 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (tkr)", () => {
		const samples = [
			"Cühüt'yaaşis 1:1",
			"Cüh. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (tkr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (tkr)", () => {
		assert.equal(p.parse("Yaaq'ub 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yaaq'. 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (tkr)", () => {
		const samples = [
			"Yaaq'ub 1:1",
			"Yaaq'. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
