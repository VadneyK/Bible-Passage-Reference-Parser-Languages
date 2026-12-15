import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/sdh.js";

describe("Localized book Rev (sdh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (sdh)", () => {
		assert.equal(p.parse("وەحی وه یوحەنا 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (sdh)", () => {
		const samples = [
			"وەحی وه یوحەنا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (sdh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (sdh)", () => {
		assert.equal(p.parse("ئنجیل مەتا 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (sdh)", () => {
		const samples = [
			"ئنجیل مەتا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (sdh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (sdh)", () => {
		assert.equal(p.parse("مەرقوس 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (sdh)", () => {
		const samples = [
			"مەرقوس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (sdh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (sdh)", () => {
		assert.equal(p.parse("لوقا 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (sdh)", () => {
		const samples = [
			"لوقا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (sdh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (sdh)", () => {
		assert.equal(p.parse("یەکم یوحەنا 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("یەکم. یوحەنا 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (sdh)", () => {
		const samples = [
			"یەکم یوحەنا 1:1",
			"یەکم. یوحەنا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (sdh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (sdh)", () => {
		assert.equal(p.parse("دویم یوحەنا 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("دویم. یوحەنا 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (sdh)", () => {
		const samples = [
			"دویم یوحەنا 1:1",
			"دویم. یوحەنا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (sdh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (sdh)", () => {
		assert.equal(p.parse("سێیەم یوحەنا 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("سێیەم. یوحەنا 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (sdh)", () => {
		const samples = [
			"سێیەم یوحەنا 1:1",
			"سێیەم. یوحەنا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (sdh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (sdh)", () => {
		assert.equal(p.parse("یوحەنا 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (sdh)", () => {
		const samples = [
			"یوحەنا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (sdh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (sdh)", () => {
		assert.equal(p.parse("کاریل ڕەسولەیل 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (sdh)", () => {
		const samples = [
			"کاریل ڕەسولەیل 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (sdh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (sdh)", () => {
		assert.equal(p.parse("رومیەگان 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (sdh)", () => {
		const samples = [
			"رومیەگان 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (sdh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (sdh)", () => {
		assert.equal(p.parse("یەکم قورنتییل 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("یەکم. قورنتییل 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (sdh)", () => {
		const samples = [
			"یەکم قورنتییل 1:1",
			"یەکم. قورنتییل 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (sdh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (sdh)", () => {
		assert.equal(p.parse("دویم قورنتییل 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("دویم. قورنتییل 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (sdh)", () => {
		const samples = [
			"دویم قورنتییل 1:1",
			"دویم. قورنتییل 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (sdh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (sdh)", () => {
		assert.equal(p.parse("نامه وه کولوسییل 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (sdh)", () => {
		const samples = [
			"نامه وه کولوسییل 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (sdh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (sdh)", () => {
		assert.equal(p.parse("نامه وە غەلاتییل 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (sdh)", () => {
		const samples = [
			"نامه وە غەلاتییل 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (sdh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (sdh)", () => {
		assert.equal(p.parse("ئەفسوسیێل 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (sdh)", () => {
		const samples = [
			"ئەفسوسیێل 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (sdh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (sdh)", () => {
		assert.equal(p.parse("نامەێ فیلیپییل 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (sdh)", () => {
		const samples = [
			"نامەێ فیلیپییل 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (sdh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (sdh)", () => {
		assert.equal(p.parse("یەکم تسالونیکییل 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("یەکم. تسالونیکییل 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (sdh)", () => {
		const samples = [
			"یەکم تسالونیکییل 1:1",
			"یەکم. تسالونیکییل 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (sdh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (sdh)", () => {
		assert.equal(p.parse("دویم تسالونیکییل 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("دویم. تسالونیکییل 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (sdh)", () => {
		const samples = [
			"دویم تسالونیکییل 1:1",
			"دویم. تسالونیکییل 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (sdh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (sdh)", () => {
		assert.equal(p.parse("یەکم نامەێ تیموتاوس 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("یەکم. نامەێ تیموتاوس 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (sdh)", () => {
		const samples = [
			"یەکم نامەێ تیموتاوس 1:1",
			"یەکم. نامەێ تیموتاوس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (sdh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (sdh)", () => {
		assert.equal(p.parse("دویم تیموتاوس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("دویم. تیموتاوس 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (sdh)", () => {
		const samples = [
			"دویم تیموتاوس 1:1",
			"دویم. تیموتاوس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (sdh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (sdh)", () => {
		assert.equal(p.parse("تیتوس 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (sdh)", () => {
		const samples = [
			"تیتوس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (sdh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (sdh)", () => {
		assert.equal(p.parse("نامه وه فیلیمون 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (sdh)", () => {
		const samples = [
			"نامه وه فیلیمون 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (sdh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (sdh)", () => {
		assert.equal(p.parse("عبرانییل 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (sdh)", () => {
		const samples = [
			"عبرانییل 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (sdh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (sdh)", () => {
		assert.equal(p.parse("یاقوب 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (sdh)", () => {
		const samples = [
			"یاقوب 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (sdh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (sdh)", () => {
		assert.equal(p.parse("یەکم پتروس 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("یەکم. پتروس 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (sdh)", () => {
		const samples = [
			"یەکم پتروس 1:1",
			"یەکم. پتروس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (sdh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (sdh)", () => {
		assert.equal(p.parse("دویم پتروس 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("دویم. پتروس 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (sdh)", () => {
		const samples = [
			"دویم پتروس 1:1",
			"دویم. پتروس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (sdh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (sdh)", () => {
		assert.equal(p.parse("یەهودا 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (sdh)", () => {
		const samples = [
			"یەهودا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (sdh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (sdh)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("یەکم یوحەنا - سێیەم یوحەنا").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("یەکم یوحەنا – سێیەم یوحەنا").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("یەکم یوحەنا — سێیەم یوحەنا").osis(), "1John.1-3John.1");
	});
});
