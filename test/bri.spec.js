import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/bri.js";

describe("Localized book Rev (bri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (bri)", () => {
		assert.equal(p.parse("Hwèwulùwèlì 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Hwè 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (bri)", () => {
		const samples = [
			"Hwèwulùwèlì 1:1",
			"Hwè 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (bri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (bri)", () => {
		assert.equal(p.parse("Matiyò 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (bri)", () => {
		const samples = [
			"Matiyò 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (bri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (bri)", () => {
		assert.equal(p.parse("Makòrzì 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mak 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (bri)", () => {
		const samples = [
			"Makòrzì 1:1",
			"Mak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (bri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (bri)", () => {
		assert.equal(p.parse("Lukàrzɛ̀ 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (bri)", () => {
		const samples = [
			"Lukàrzɛ̀ 1:1",
			"Luk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (bri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (bri)", () => {
		assert.equal(p.parse("1Yò 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yòwanìrzɛ̀ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yòwanìrzɛ̀ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (bri)", () => {
		const samples = [
			"1Yò 1:1",
			"1 Yòwanìrzɛ̀ 1:1",
			"1. Yòwanìrzɛ̀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (bri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (bri)", () => {
		assert.equal(p.parse("2Yò 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yòwanìrzɛ̀ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yòwanìrzɛ̀ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (bri)", () => {
		const samples = [
			"2Yò 1:1",
			"2 Yòwanìrzɛ̀ 1:1",
			"2. Yòwanìrzɛ̀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (bri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (bri)", () => {
		assert.equal(p.parse("3 Yòwanìrzɛ̀ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Yò 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (bri)", () => {
		const samples = [
			"3 Yòwanìrzɛ̀ 1:1",
			"3Yò 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (bri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (bri)", () => {
		assert.equal(p.parse("Yòwanìrzɛ̀ 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yòw 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (bri)", () => {
		const samples = [
			"Yòwanìrzɛ̀ 1:1",
			"Yòw 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (bri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (bri)", () => {
		assert.equal(p.parse("Hwègbèèlì 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Hwg 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (bri)", () => {
		const samples = [
			"Hwègbèèlì 1:1",
			"Hwg 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (bri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (bri)", () => {
		assert.equal(p.parse("Ròmànì 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Ròm 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (bri)", () => {
		const samples = [
			"Ròmànì 1:1",
			"Ròm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (bri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (bri)", () => {
		assert.equal(p.parse("1 Kɔ̀rintìyà 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kɔ̀rintìyà 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Kɔ̀ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (bri)", () => {
		const samples = [
			"1 Kɔ̀rintìyà 1:1",
			"1. Kɔ̀rintìyà 1:1",
			"1Kɔ̀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (bri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (bri)", () => {
		assert.equal(p.parse("2 Kɔ̀rintìyà 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kɔ̀rintìyà 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Kɔ̀ 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (bri)", () => {
		const samples = [
			"2 Kɔ̀rintìyà 1:1",
			"2. Kɔ̀rintìyà 1:1",
			"2Kɔ̀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (bri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (bri)", () => {
		assert.equal(p.parse("Kòlòrzìyà 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kòl 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (bri)", () => {
		const samples = [
			"Kòlòrzìyà 1:1",
			"Kòl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (bri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (bri)", () => {
		assert.equal(p.parse("Gàletìyà 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gàl 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (bri)", () => {
		const samples = [
			"Gàletìyà 1:1",
			"Gàl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (bri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (bri)", () => {
		assert.equal(p.parse("Ɛ̀hvìrzìyà 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ɛ̀hv 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (bri)", () => {
		const samples = [
			"Ɛ̀hvìrzìyà 1:1",
			"Ɛ̀hv 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (bri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (bri)", () => {
		assert.equal(p.parse("Hvìlipìyà 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Hvà 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (bri)", () => {
		const samples = [
			"Hvìlipìyà 1:1",
			"Hvà 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (bri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (bri)", () => {
		assert.equal(p.parse("1 Tɛ̀rzàlonìyà 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tɛ̀rzàlonìyà 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Tɛ̀ 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (bri)", () => {
		const samples = [
			"1 Tɛ̀rzàlonìyà 1:1",
			"1. Tɛ̀rzàlonìyà 1:1",
			"1Tɛ̀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (bri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (bri)", () => {
		assert.equal(p.parse("2 Tɛ̀rzàlonìyà 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tɛ̀rzàlonìyà 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Tɛ̀ 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (bri)", () => {
		const samples = [
			"2 Tɛ̀rzàlonìyà 1:1",
			"2. Tɛ̀rzàlonìyà 1:1",
			"2Tɛ̀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (bri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (bri)", () => {
		assert.equal(p.parse("1 Tìmotì 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tìmotì 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tì 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (bri)", () => {
		const samples = [
			"1 Tìmotì 1:1",
			"1. Tìmotì 1:1",
			"1Tì 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (bri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (bri)", () => {
		assert.equal(p.parse("2 Tìmotì 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tìmotì 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tì 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (bri)", () => {
		const samples = [
			"2 Tìmotì 1:1",
			"2. Tìmotì 1:1",
			"2Tì 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (bri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (bri)", () => {
		assert.equal(p.parse("Tàyìtùrzì 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tày 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (bri)", () => {
		const samples = [
			"Tàyìtùrzì 1:1",
			"Tày 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (bri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (bri)", () => {
		assert.equal(p.parse("Hvìlɛ̀mɔ̀nì 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Hvì 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (bri)", () => {
		const samples = [
			"Hvìlɛ̀mɔ̀nì 1:1",
			"Hvì 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (bri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (bri)", () => {
		assert.equal(p.parse("Hibrù 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hib 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (bri)", () => {
		const samples = [
			"Hibrù 1:1",
			"Hib 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (bri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (bri)", () => {
		assert.equal(p.parse("Jèmìrzì 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jèm 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (bri)", () => {
		const samples = [
			"Jèmìrzì 1:1",
			"Jèm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (bri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (bri)", () => {
		assert.equal(p.parse("1 Pètrò 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pètrò 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pè 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (bri)", () => {
		const samples = [
			"1 Pètrò 1:1",
			"1. Pètrò 1:1",
			"1Pè 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (bri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (bri)", () => {
		assert.equal(p.parse("2 Pètrò 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pètrò 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pè 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (bri)", () => {
		const samples = [
			"2 Pètrò 1:1",
			"2. Pètrò 1:1",
			"2Pè 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (bri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (bri)", () => {
		assert.equal(p.parse("Judɛ 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jud 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (bri)", () => {
		const samples = [
			"Judɛ 1:1",
			"Jud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (bri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (bri)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yò - 3 Yòwanìrzɛ̀").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yò – 3 Yòwanìrzɛ̀").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yò — 3 Yòwanìrzɛ̀").osis(), "1John.1-3John.1");
	});
});
