import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/otr.js";

describe("Localized book Rev (otr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (otr)", () => {
		assert.equal(p.parse("ŋuɽun ŋun ŋaŋinu 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (otr)", () => {
		const samples = [
			"ŋuɽun ŋun ŋaŋinu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (otr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (otr)", () => {
		assert.equal(p.parse("maṯa 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("mṯ. 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (otr)", () => {
		const samples = [
			"maṯa 1:1",
			"mṯ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (otr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (otr)", () => {
		assert.equal(p.parse("Markus 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("mks. 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (otr)", () => {
		const samples = [
			"Markus 1:1",
			"mks. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (otr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (otr)", () => {
		assert.equal(p.parse("Luka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lk. 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (otr)", () => {
		const samples = [
			"Luka 1:1",
			"Lk. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (otr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (otr)", () => {
		assert.equal(p.parse("3 yuwana 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (otr)", () => {
		const samples = [
			"3 yuwana 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (otr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (otr)", () => {
		assert.equal(p.parse("1 Yuwana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yuwana 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (otr)", () => {
		const samples = [
			"1 Yuwana 1:1",
			"1. Yuwana 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (otr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (otr)", () => {
		assert.equal(p.parse("2 yuwana 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. yuwana 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (otr)", () => {
		const samples = [
			"2 yuwana 1:1",
			"2. yuwana 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (otr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (otr)", () => {
		assert.equal(p.parse("Yuwana 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ywn. 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (otr)", () => {
		const samples = [
			"Yuwana 1:1",
			"ywn. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (otr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (otr)", () => {
		assert.equal(p.parse("ŋɩru ŋun ŋapɩlo duwəjo 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (otr)", () => {
		const samples = [
			"ŋɩru ŋun ŋapɩlo duwəjo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (otr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (otr)", () => {
		assert.equal(p.parse("rumiya 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (otr)", () => {
		const samples = [
			"rumiya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (otr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (otr)", () => {
		assert.equal(p.parse("1 kurinṯus 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kur. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. kurinṯus 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kur. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (otr)", () => {
		const samples = [
			"1 kurinṯus 1:1",
			"1 Kur. 1:1",
			"1. kurinṯus 1:1",
			"1. Kur. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (otr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (otr)", () => {
		assert.equal(p.parse("2 kurinṯus 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kur 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. kurinṯus 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kur 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (otr)", () => {
		const samples = [
			"2 kurinṯus 1:1",
			"2 Kur 1:1",
			"2. kurinṯus 1:1",
			"2. Kur 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (otr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (otr)", () => {
		assert.equal(p.parse("Kulusi 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (otr)", () => {
		const samples = [
			"Kulusi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (otr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (otr)", () => {
		assert.equal(p.parse("galaṯia 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (otr)", () => {
		const samples = [
			"galaṯia 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (otr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (otr)", () => {
		assert.equal(p.parse("awisus 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (otr)", () => {
		const samples = [
			"awisus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (otr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (otr)", () => {
		assert.equal(p.parse("bilibi 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (otr)", () => {
		const samples = [
			"bilibi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (otr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (otr)", () => {
		assert.equal(p.parse("1 ṯasaluniki 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. ṯasaluniki 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (otr)", () => {
		const samples = [
			"1 ṯasaluniki 1:1",
			"1. ṯasaluniki 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (otr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (otr)", () => {
		assert.equal(p.parse("2 ṯasaluniki 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. ṯasaluniki 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (otr)", () => {
		const samples = [
			"2 ṯasaluniki 1:1",
			"2. ṯasaluniki 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (otr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (otr)", () => {
		assert.equal(p.parse("1 ṯimuṯawus 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. ṯimuṯawus 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (otr)", () => {
		const samples = [
			"1 ṯimuṯawus 1:1",
			"1. ṯimuṯawus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (otr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (otr)", () => {
		assert.equal(p.parse("2 ṯimuṯawus 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. ṯimuṯawus 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (otr)", () => {
		const samples = [
			"2 ṯimuṯawus 1:1",
			"2. ṯimuṯawus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (otr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (otr)", () => {
		assert.equal(p.parse("ṯitusŋ 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (otr)", () => {
		const samples = [
			"ṯitusŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (otr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (otr)", () => {
		assert.equal(p.parse("Bilimun 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (otr)", () => {
		const samples = [
			"Bilimun 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (otr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (otr)", () => {
		assert.equal(p.parse("lɩbrani 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (otr)", () => {
		const samples = [
			"lɩbrani 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (otr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (otr)", () => {
		assert.equal(p.parse("Yagub 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (otr)", () => {
		const samples = [
			"Yagub 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (otr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (otr)", () => {
		assert.equal(p.parse("1 Buṯrus 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Buṯrus 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (otr)", () => {
		const samples = [
			"1 Buṯrus 1:1",
			"1. Buṯrus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (otr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (otr)", () => {
		assert.equal(p.parse("2 Buṯrus 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Buṯrus 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (otr)", () => {
		const samples = [
			"2 Buṯrus 1:1",
			"2. Buṯrus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (otr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (otr)", () => {
		assert.equal(p.parse("yauḏa 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (otr)", () => {
		const samples = [
			"yauḏa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (otr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (otr)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yuwana - 3 yuwana").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yuwana – 3 yuwana").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yuwana — 3 yuwana").osis(), "1John.1-3John.1");
	});
});
