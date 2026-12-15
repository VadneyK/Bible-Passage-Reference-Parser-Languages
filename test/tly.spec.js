import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/tly.js";

describe("Localized book Rev (tly)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (tly)", () => {
		assert.equal(p.parse("یوحنا موکاشیفَه 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (tly)", () => {
		const samples = [
			"یوحنا موکاشیفَه 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (tly)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (tly)", () => {
		assert.equal(p.parse("مَتّی 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (tly)", () => {
		const samples = [
			"مَتّی 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (tly)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (tly)", () => {
		assert.equal(p.parse("مَرقُس 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (tly)", () => {
		const samples = [
			"مَرقُس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (tly)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (tly)", () => {
		assert.equal(p.parse("انجیل لوقا 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (tly)", () => {
		const samples = [
			"انجیل لوقا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (tly)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (tly)", () => {
		assert.equal(p.parse("یوحنا اوّلین نامَه 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (tly)", () => {
		const samples = [
			"یوحنا اوّلین نامَه 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (tly)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (tly)", () => {
		assert.equal(p.parse("یوحنا دوّمین نامَه 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (tly)", () => {
		const samples = [
			"یوحنا دوّمین نامَه 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (tly)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (tly)", () => {
		assert.equal(p.parse("یوحنا سوّمین نامَه 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (tly)", () => {
		const samples = [
			"یوحنا سوّمین نامَه 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (tly)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (tly)", () => {
		assert.equal(p.parse("یوحنا 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (tly)", () => {
		const samples = [
			"یوحنا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (tly)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (tly)", () => {
		assert.equal(p.parse("رَسولون اَعمال 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (tly)", () => {
		const samples = [
			"رَسولون اَعمال 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (tly)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (tly)", () => {
		assert.equal(p.parse("رومی کلیسارا نامه 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (tly)", () => {
		const samples = [
			"رومی کلیسارا نامه 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (tly)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (tly)", () => {
		assert.equal(p.parse("اوّلین نامَه قورَنتیانیرا 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("اوّلین. نامَه قورَنتیانیرا 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (tly)", () => {
		const samples = [
			"اوّلین نامَه قورَنتیانیرا 1:1",
			"اوّلین. نامَه قورَنتیانیرا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (tly)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (tly)", () => {
		assert.equal(p.parse("دوومین نامه قرنتیانیرا 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (tly)", () => {
		const samples = [
			"دوومین نامه قرنتیانیرا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (tly)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (tly)", () => {
		assert.equal(p.parse("نامَه کُولُسی کلیسا را 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (tly)", () => {
		const samples = [
			"نامَه کُولُسی کلیسا را 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (tly)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (tly)", () => {
		assert.equal(p.parse("نامه غلاطیَه کلیسارا 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (tly)", () => {
		const samples = [
			"نامه غلاطیَه کلیسارا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (tly)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (tly)", () => {
		assert.equal(p.parse("نامَه اَفسوسی کلیسارا 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (tly)", () => {
		const samples = [
			"نامَه اَفسوسی کلیسارا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (tly)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (tly)", () => {
		assert.equal(p.parse("نامَه فیلیپی کلیسا را 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (tly)", () => {
		const samples = [
			"نامَه فیلیپی کلیسا را 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (tly)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (tly)", () => {
		assert.equal(p.parse("دوّمین نامَه تَسالونیکی کلیسا را 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (tly)", () => {
		const samples = [
			"دوّمین نامَه تَسالونیکی کلیسا را 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (tly)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (tly)", () => {
		assert.equal(p.parse("اوّلین نامَه تَسالونیکی کلیسا را 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("اوّلین. نامَه تَسالونیکی کلیسا را 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (tly)", () => {
		const samples = [
			"اوّلین نامَه تَسالونیکی کلیسا را 1:1",
			"اوّلین. نامَه تَسالونیکی کلیسا را 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (tly)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (tly)", () => {
		assert.equal(p.parse("دِوُّمین نامَه تیموتائوسیرا 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (tly)", () => {
		const samples = [
			"دِوُّمین نامَه تیموتائوسیرا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (tly)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (tly)", () => {
		assert.equal(p.parse("اوّلین نامَه تیموتائوسیرا 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("اوّلین. نامَه تیموتائوسیرا 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (tly)", () => {
		const samples = [
			"اوّلین نامَه تیموتائوسیرا 1:1",
			"اوّلین. نامَه تیموتائوسیرا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (tly)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (tly)", () => {
		assert.equal(p.parse("نامَه تیتوسیرا 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (tly)", () => {
		const samples = [
			"نامَه تیتوسیرا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (tly)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (tly)", () => {
		assert.equal(p.parse("نامَه فیلیمونیرا 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (tly)", () => {
		const samples = [
			"نامَه فیلیمونیرا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (tly)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (tly)", () => {
		assert.equal(p.parse("نامَه، عِبرانیه نَتاجَه مسیحیونرا 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (tly)", () => {
		const samples = [
			"نامَه، عِبرانیه نَتاجَه مسیحیونرا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (tly)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (tly)", () => {
		assert.equal(p.parse("یعقوبی نامَه 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (tly)", () => {
		const samples = [
			"یعقوبی نامَه 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (tly)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (tly)", () => {
		assert.equal(p.parse("پطروسی اوّلین نامَه 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (tly)", () => {
		const samples = [
			"پطروسی اوّلین نامَه 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (tly)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (tly)", () => {
		assert.equal(p.parse("پطروسی دومین نامه 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (tly)", () => {
		const samples = [
			"پطروسی دومین نامه 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (tly)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (tly)", () => {
		assert.equal(p.parse("یهودا نامه 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (tly)", () => {
		const samples = [
			"یهودا نامه 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (tly)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (tly)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("یوحنا اوّلین نامَه - یوحنا سوّمین نامَه").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("یوحنا اوّلین نامَه – یوحنا سوّمین نامَه").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("یوحنا اوّلین نامَه — یوحنا سوّمین نامَه").osis(), "1John.1-3John.1");
	});
});
