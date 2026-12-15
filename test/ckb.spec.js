import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/ckb.js";

describe("Localized book Gen (ckb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (ckb)", () => {
		assert.equal(p.parse("پەیدابوون 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (ckb)", () => {
		const samples = [
			"پەیدابوون 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (ckb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (ckb)", () => {
		assert.equal(p.parse("دەرچوون 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (ckb)", () => {
		const samples = [
			"دەرچوون 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (ckb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (ckb)", () => {
		assert.equal(p.parse("لێڤییەکان 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (ckb)", () => {
		const samples = [
			"لێڤییەکان 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (ckb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (ckb)", () => {
		assert.equal(p.parse("سەرژمێری 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (ckb)", () => {
		const samples = [
			"سەرژمێری 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (ckb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (ckb)", () => {
		assert.equal(p.parse("شینەکانی یەرمیا 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (ckb)", () => {
		const samples = [
			"شینەکانی یەرمیا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (ckb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (ckb)", () => {
		assert.equal(p.parse("ئاشکراکردن 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("بینین 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("بی 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (ckb)", () => {
		const samples = [
			"ئاشکراکردن 1:1",
			"بینین 1:1",
			"بی 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (ckb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (ckb)", () => {
		assert.equal(p.parse("دواوتار 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (ckb)", () => {
		const samples = [
			"دواوتار 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (ckb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (ckb)", () => {
		assert.equal(p.parse("یەشوع 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (ckb)", () => {
		const samples = [
			"یەشوع 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (ckb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (ckb)", () => {
		assert.equal(p.parse("ڕابەران 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (ckb)", () => {
		const samples = [
			"ڕابەران 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (ckb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (ckb)", () => {
		assert.equal(p.parse("ڕائووس 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (ckb)", () => {
		const samples = [
			"ڕائووس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (ckb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (ckb)", () => {
		assert.equal(p.parse("ئیشایا 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (ckb)", () => {
		const samples = [
			"ئیشایا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (ckb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (ckb)", () => {
		assert.equal(p.parse("یه‌كه‌م ساموئێل 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("یه‌كه‌م. ساموئێل 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("یەکەم ساموئێل 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("یەکەم. ساموئێل 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (ckb)", () => {
		const samples = [
			"یه‌كه‌م ساموئێل 1:1",
			"یه‌كه‌م. ساموئێل 1:1",
			"یەکەم ساموئێل 1:1",
			"یەکەم. ساموئێل 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (ckb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (ckb)", () => {
		assert.equal(p.parse("دووه‌م ساموئێل 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("دووه‌م. ساموئێل 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("دووەم ساموئێل 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("دووەم. ساموئێل 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (ckb)", () => {
		const samples = [
			"دووه‌م ساموئێل 1:1",
			"دووه‌م. ساموئێل 1:1",
			"دووەم ساموئێل 1:1",
			"دووەم. ساموئێل 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (ckb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (ckb)", () => {
		assert.equal(p.parse("یه‌كه‌م پاشایان 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("یه‌كه‌م. پاشایان 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("یەکەم پاشایان 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("یەکەم. پاشایان 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (ckb)", () => {
		const samples = [
			"یه‌كه‌م پاشایان 1:1",
			"یه‌كه‌م. پاشایان 1:1",
			"یەکەم پاشایان 1:1",
			"یەکەم. پاشایان 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (ckb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (ckb)", () => {
		assert.equal(p.parse("دووه‌م پاشایان 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("دووه‌م. پاشایان 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("دووەم پاشایان 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("دووەم. پاشایان 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (ckb)", () => {
		const samples = [
			"دووه‌م پاشایان 1:1",
			"دووه‌م. پاشایان 1:1",
			"دووەم پاشایان 1:1",
			"دووەم. پاشایان 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (ckb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (ckb)", () => {
		assert.equal(p.parse("یه‌كه‌م پوختەی مێژوو 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("یه‌كه‌م. پوختەی مێژوو 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("یەکەم پوختەی مێژوو 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("یەکەم. پوختەی مێژوو 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (ckb)", () => {
		const samples = [
			"یه‌كه‌م پوختەی مێژوو 1:1",
			"یه‌كه‌م. پوختەی مێژوو 1:1",
			"یەکەم پوختەی مێژوو 1:1",
			"یەکەم. پوختەی مێژوو 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (ckb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (ckb)", () => {
		assert.equal(p.parse("دووه‌م پوختەی مێژوو 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("دووه‌م. پوختەی مێژوو 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("دووەم پوختەی مێژوو 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("دووەم. پوختەی مێژوو 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (ckb)", () => {
		const samples = [
			"دووه‌م پوختەی مێژوو 1:1",
			"دووه‌م. پوختەی مێژوو 1:1",
			"دووەم پوختەی مێژوو 1:1",
			"دووەم. پوختەی مێژوو 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (ckb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (ckb)", () => {
		assert.equal(p.parse("عەزرا 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (ckb)", () => {
		const samples = [
			"عەزرا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (ckb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (ckb)", () => {
		assert.equal(p.parse("نەحەمیا 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (ckb)", () => {
		const samples = [
			"نەحەمیا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (ckb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (ckb)", () => {
		assert.equal(p.parse("ئەستێر 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (ckb)", () => {
		const samples = [
			"ئەستێر 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (ckb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (ckb)", () => {
		assert.equal(p.parse("ئەیوب 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (ckb)", () => {
		const samples = [
			"ئەیوب 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (ckb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (ckb)", () => {
		assert.equal(p.parse("په‌سنییه‌كان 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("زەبوورەکان 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("پس 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (ckb)", () => {
		const samples = [
			"په‌سنییه‌كان 1:1",
			"زەبوورەکان 1:1",
			"پس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (ckb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (ckb)", () => {
		assert.equal(p.parse("پەندەکانی سلێمان 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("پەندەکان 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (ckb)", () => {
		const samples = [
			"پەندەکانی سلێمان 1:1",
			"پەندەکان 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (ckb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (ckb)", () => {
		assert.equal(p.parse("ژیرمەندی 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (ckb)", () => {
		const samples = [
			"ژیرمەندی 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (ckb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (ckb)", () => {
		assert.equal(p.parse("گۆرانی گۆرانییەکان 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (ckb)", () => {
		const samples = [
			"گۆرانی گۆرانییەکان 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (ckb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (ckb)", () => {
		assert.equal(p.parse("یەرمیا 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (ckb)", () => {
		const samples = [
			"یەرمیا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (ckb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (ckb)", () => {
		assert.equal(p.parse("حزقیێل 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (ckb)", () => {
		const samples = [
			"حزقیێل 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (ckb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (ckb)", () => {
		assert.equal(p.parse("دانیال 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (ckb)", () => {
		const samples = [
			"دانیال 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (ckb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (ckb)", () => {
		assert.equal(p.parse("هۆشەع 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (ckb)", () => {
		const samples = [
			"هۆشەع 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (ckb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (ckb)", () => {
		assert.equal(p.parse("یۆئێل 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (ckb)", () => {
		const samples = [
			"یۆئێل 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (ckb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (ckb)", () => {
		assert.equal(p.parse("ئامۆس 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (ckb)", () => {
		const samples = [
			"ئامۆس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (ckb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (ckb)", () => {
		assert.equal(p.parse("عۆبەدیا 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (ckb)", () => {
		const samples = [
			"عۆبەدیا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (ckb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (ckb)", () => {
		assert.equal(p.parse("یونس 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (ckb)", () => {
		const samples = [
			"یونس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (ckb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (ckb)", () => {
		assert.equal(p.parse("میخا 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (ckb)", () => {
		const samples = [
			"میخا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (ckb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (ckb)", () => {
		assert.equal(p.parse("ناحوم 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (ckb)", () => {
		const samples = [
			"ناحوم 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (ckb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (ckb)", () => {
		assert.equal(p.parse("حەبەقوق 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (ckb)", () => {
		const samples = [
			"حەبەقوق 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (ckb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (ckb)", () => {
		assert.equal(p.parse("سەفەنیا 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (ckb)", () => {
		const samples = [
			"سەفەنیا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (ckb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (ckb)", () => {
		assert.equal(p.parse("حەگەی 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (ckb)", () => {
		const samples = [
			"حەگەی 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (ckb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (ckb)", () => {
		assert.equal(p.parse("زەکەریا 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (ckb)", () => {
		const samples = [
			"زەکەریا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (ckb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (ckb)", () => {
		assert.equal(p.parse("مەلاخی 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (ckb)", () => {
		const samples = [
			"مەلاخی 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (ckb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (ckb)", () => {
		assert.equal(p.parse("مه‌تته‌ی 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("مەتا 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("مت 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (ckb)", () => {
		const samples = [
			"مه‌تته‌ی 1:1",
			"مەتا 1:1",
			"مت 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (ckb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (ckb)", () => {
		assert.equal(p.parse("مه‌رقوس 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("مەرقۆس 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("مر 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (ckb)", () => {
		const samples = [
			"مه‌رقوس 1:1",
			"مەرقۆس 1:1",
			"مر 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (ckb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (ckb)", () => {
		assert.equal(p.parse("لۆقا 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("لۆ 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (ckb)", () => {
		const samples = [
			"لۆقا 1:1",
			"لۆ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (ckb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (ckb)", () => {
		assert.equal(p.parse("1یو 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("یه‌كه‌م یوخه‌ننه‌ن 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("یه‌كه‌م یۆحەنا 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("یه‌كه‌م. یوخه‌ننه‌ن 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("یه‌كه‌م. یۆحەنا 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("یەکەم یوخه‌ننه‌ن 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("یەکەم یۆحەنا 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("یەکەم. یوخه‌ننه‌ن 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("یەکەم. یۆحەنا 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (ckb)", () => {
		const samples = [
			"1یو 1:1",
			"یه‌كه‌م یوخه‌ننه‌ن 1:1",
			"یه‌كه‌م یۆحەنا 1:1",
			"یه‌كه‌م. یوخه‌ننه‌ن 1:1",
			"یه‌كه‌م. یۆحەنا 1:1",
			"یەکەم یوخه‌ننه‌ن 1:1",
			"یەکەم یۆحەنا 1:1",
			"یەکەم. یوخه‌ننه‌ن 1:1",
			"یەکەم. یۆحەنا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (ckb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (ckb)", () => {
		assert.equal(p.parse("2یو 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("دووه‌م یوخه‌ننه‌ن 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("دووه‌م یۆحەنا 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("دووه‌م. یوخه‌ننه‌ن 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("دووه‌م. یۆحەنا 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("دووەم یوخه‌ننه‌ن 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("دووەم یۆحەنا 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("دووەم. یوخه‌ننه‌ن 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("دووەم. یۆحەنا 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (ckb)", () => {
		const samples = [
			"2یو 1:1",
			"دووه‌م یوخه‌ننه‌ن 1:1",
			"دووه‌م یۆحەنا 1:1",
			"دووه‌م. یوخه‌ننه‌ن 1:1",
			"دووه‌م. یۆحەنا 1:1",
			"دووەم یوخه‌ننه‌ن 1:1",
			"دووەم یۆحەنا 1:1",
			"دووەم. یوخه‌ننه‌ن 1:1",
			"دووەم. یۆحەنا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (ckb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (ckb)", () => {
		assert.equal(p.parse("سێیه‌م یوخه‌ننه‌ن 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("سێیەم یۆحەنا 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3یو 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (ckb)", () => {
		const samples = [
			"سێیه‌م یوخه‌ننه‌ن 1:1",
			"سێیەم یۆحەنا 1:1",
			"3یو 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (ckb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (ckb)", () => {
		assert.equal(p.parse("یوخه‌ننه‌ن 1:1").osis(), "John.1.1");
		assert.equal(p.parse("یۆحەنا 1:1").osis(), "John.1.1");
		assert.equal(p.parse("یو 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (ckb)", () => {
		const samples = [
			"یوخه‌ننه‌ن 1:1",
			"یۆحەنا 1:1",
			"یو 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (ckb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (ckb)", () => {
		assert.equal(p.parse("كردار 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("کردار 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("كر 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (ckb)", () => {
		const samples = [
			"كردار 1:1",
			"کردار 1:1",
			"كر 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (ckb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (ckb)", () => {
		assert.equal(p.parse("ڕۆما 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("ڕۆ 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (ckb)", () => {
		const samples = [
			"ڕۆما 1:1",
			"ڕۆ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (ckb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (ckb)", () => {
		assert.equal(p.parse("یه‌كه‌م کۆرنسۆس 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("یه‌كه‌م قۆرنتێ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("یه‌كه‌م. کۆرنسۆس 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("یه‌كه‌م. قۆرنتێ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("یەکەم کۆرنسۆس 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("یەکەم قۆرنتێ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("یەکەم. کۆرنسۆس 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("یەکەم. قۆرنتێ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1قۆ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (ckb)", () => {
		const samples = [
			"یه‌كه‌م کۆرنسۆس 1:1",
			"یه‌كه‌م قۆرنتێ 1:1",
			"یه‌كه‌م. کۆرنسۆس 1:1",
			"یه‌كه‌م. قۆرنتێ 1:1",
			"یەکەم کۆرنسۆس 1:1",
			"یەکەم قۆرنتێ 1:1",
			"یەکەم. کۆرنسۆس 1:1",
			"یەکەم. قۆرنتێ 1:1",
			"1قۆ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (ckb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (ckb)", () => {
		assert.equal(p.parse("دووه‌م کۆرنسۆس 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("دووه‌م قۆرنتێ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("دووه‌م. کۆرنسۆس 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("دووه‌م. قۆرنتێ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("دووەم کۆرنسۆس 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("دووەم قۆرنتێ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("دووەم. کۆرنسۆس 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("دووەم. قۆرنتێ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2قۆ 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (ckb)", () => {
		const samples = [
			"دووه‌م کۆرنسۆس 1:1",
			"دووه‌م قۆرنتێ 1:1",
			"دووه‌م. کۆرنسۆس 1:1",
			"دووه‌م. قۆرنتێ 1:1",
			"دووەم کۆرنسۆس 1:1",
			"دووەم قۆرنتێ 1:1",
			"دووەم. کۆرنسۆس 1:1",
			"دووەم. قۆرنتێ 1:1",
			"2قۆ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (ckb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (ckb)", () => {
		assert.equal(p.parse("کۆلۆسی 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("قولسێ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("قل 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (ckb)", () => {
		const samples = [
			"کۆلۆسی 1:1",
			"قولسێ 1:1",
			"قل 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (ckb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (ckb)", () => {
		assert.equal(p.parse("گه‌ڵاتیه‌ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("گەلاتیا 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("گل 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (ckb)", () => {
		const samples = [
			"گه‌ڵاتیه‌ 1:1",
			"گەلاتیا 1:1",
			"گل 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (ckb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (ckb)", () => {
		assert.equal(p.parse("ئه‌پیسۆس 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ئەفەسۆس 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ئپ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (ckb)", () => {
		const samples = [
			"ئه‌پیسۆس 1:1",
			"ئەفەسۆس 1:1",
			"ئپ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (ckb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (ckb)", () => {
		assert.equal(p.parse("پیلیۆس 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("فیلیپی 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("پل 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (ckb)", () => {
		const samples = [
			"پیلیۆس 1:1",
			"فیلیپی 1:1",
			"پل 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (ckb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (ckb)", () => {
		assert.equal(p.parse("یه‌كه‌م تسلۆنیقێ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("یه‌كه‌م سالۆنیکی 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("یه‌كه‌م. تسلۆنیقێ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("یه‌كه‌م. سالۆنیکی 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("یەکەم تسلۆنیقێ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("یەکەم سالۆنیکی 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("یەکەم. تسلۆنیقێ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("یەکەم. سالۆنیکی 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1تق 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (ckb)", () => {
		const samples = [
			"یه‌كه‌م تسلۆنیقێ 1:1",
			"یه‌كه‌م سالۆنیکی 1:1",
			"یه‌كه‌م. تسلۆنیقێ 1:1",
			"یه‌كه‌م. سالۆنیکی 1:1",
			"یەکەم تسلۆنیقێ 1:1",
			"یەکەم سالۆنیکی 1:1",
			"یەکەم. تسلۆنیقێ 1:1",
			"یەکەم. سالۆنیکی 1:1",
			"1تق 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (ckb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (ckb)", () => {
		assert.equal(p.parse("دووه‌م تسلۆنیقێ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("دووه‌م سالۆنیکی 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("دووه‌م. تسلۆنیقێ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("دووه‌م. سالۆنیکی 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("دووەم تسلۆنیقێ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("دووەم سالۆنیکی 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("دووەم. تسلۆنیقێ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("دووەم. سالۆنیکی 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2تق 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (ckb)", () => {
		const samples = [
			"دووه‌م تسلۆنیقێ 1:1",
			"دووه‌م سالۆنیکی 1:1",
			"دووه‌م. تسلۆنیقێ 1:1",
			"دووه‌م. سالۆنیکی 1:1",
			"دووەم تسلۆنیقێ 1:1",
			"دووەم سالۆنیکی 1:1",
			"دووەم. تسلۆنیقێ 1:1",
			"دووەم. سالۆنیکی 1:1",
			"2تق 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (ckb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (ckb)", () => {
		assert.equal(p.parse("یه‌كه‌م تیماتیئوس 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("یه‌كه‌م تیمۆساوس 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("یه‌كه‌م. تیماتیئوس 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("یه‌كه‌م. تیمۆساوس 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("یەکەم تیماتیئوس 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("یەکەم تیمۆساوس 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("یەکەم. تیماتیئوس 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("یەکەم. تیمۆساوس 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1تم 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (ckb)", () => {
		const samples = [
			"یه‌كه‌م تیماتیئوس 1:1",
			"یه‌كه‌م تیمۆساوس 1:1",
			"یه‌كه‌م. تیماتیئوس 1:1",
			"یه‌كه‌م. تیمۆساوس 1:1",
			"یەکەم تیماتیئوس 1:1",
			"یەکەم تیمۆساوس 1:1",
			"یەکەم. تیماتیئوس 1:1",
			"یەکەم. تیمۆساوس 1:1",
			"1تم 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (ckb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (ckb)", () => {
		assert.equal(p.parse("دووه‌م تیماتیئوس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("دووه‌م تیمۆساوس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("دووه‌م. تیماتیئوس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("دووه‌م. تیمۆساوس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("دووەم تیماتیئوس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("دووەم تیمۆساوس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("دووەم. تیماتیئوس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("دووەم. تیمۆساوس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2تم 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (ckb)", () => {
		const samples = [
			"دووه‌م تیماتیئوس 1:1",
			"دووه‌م تیمۆساوس 1:1",
			"دووه‌م. تیماتیئوس 1:1",
			"دووه‌م. تیمۆساوس 1:1",
			"دووەم تیماتیئوس 1:1",
			"دووەم تیمۆساوس 1:1",
			"دووەم. تیماتیئوس 1:1",
			"دووەم. تیمۆساوس 1:1",
			"2تم 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (ckb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (ckb)", () => {
		assert.equal(p.parse("تیتۆس 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("تتوس 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("تت 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (ckb)", () => {
		const samples = [
			"تیتۆس 1:1",
			"تتوس 1:1",
			"تت 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (ckb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (ckb)", () => {
		assert.equal(p.parse("فلیمۆن 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("فل 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (ckb)", () => {
		const samples = [
			"فلیمۆن 1:1",
			"فل 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (ckb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (ckb)", () => {
		assert.equal(p.parse("عیبڕانییه‌كان 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("عیبرانییەکان 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("عب 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (ckb)", () => {
		const samples = [
			"عیبڕانییه‌كان 1:1",
			"عیبرانییەکان 1:1",
			"عب 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (ckb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (ckb)", () => {
		assert.equal(p.parse("یاقوب 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("یاقوو 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("یق 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (ckb)", () => {
		const samples = [
			"یاقوب 1:1",
			"یاقوو 1:1",
			"یق 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (ckb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (ckb)", () => {
		assert.equal(p.parse("یه‌كه‌م په‌تڕۆس 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("یه‌كه‌م پەترۆس 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("یه‌كه‌م. په‌تڕۆس 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("یه‌كه‌م. پەترۆس 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("یەکەم په‌تڕۆس 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("یەکەم پەترۆس 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("یەکەم. په‌تڕۆس 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("یەکەم. پەترۆس 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1پت 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (ckb)", () => {
		const samples = [
			"یه‌كه‌م په‌تڕۆس 1:1",
			"یه‌كه‌م پەترۆس 1:1",
			"یه‌كه‌م. په‌تڕۆس 1:1",
			"یه‌كه‌م. پەترۆس 1:1",
			"یەکەم په‌تڕۆس 1:1",
			"یەکەم پەترۆس 1:1",
			"یەکەم. په‌تڕۆس 1:1",
			"یەکەم. پەترۆس 1:1",
			"1پت 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (ckb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (ckb)", () => {
		assert.equal(p.parse("دووه‌م په‌تڕۆس 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("دووه‌م پەترۆس 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("دووه‌م. په‌تڕۆس 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("دووه‌م. پەترۆس 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("دووەم په‌تڕۆس 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("دووەم پەترۆس 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("دووەم. په‌تڕۆس 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("دووەم. پەترۆس 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2پت 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (ckb)", () => {
		const samples = [
			"دووه‌م په‌تڕۆس 1:1",
			"دووه‌م پەترۆس 1:1",
			"دووه‌م. په‌تڕۆس 1:1",
			"دووه‌م. پەترۆس 1:1",
			"دووەم په‌تڕۆس 1:1",
			"دووەم پەترۆس 1:1",
			"دووەم. په‌تڕۆس 1:1",
			"دووەم. پەترۆس 1:1",
			"2پت 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (ckb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (ckb)", () => {
		assert.equal(p.parse("په‌یامی پارسا ئیهوودا 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("یەهوزا 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("ئه 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (ckb)", () => {
		const samples = [
			"په‌یامی پارسا ئیهوودا 1:1",
			"یەهوزا 1:1",
			"ئه 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (ckb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (ckb)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1یو - سێیه‌م یوخه‌ننه‌ن").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1یو – سێیه‌م یوخه‌ننه‌ن").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1یو — سێیه‌م یوخه‌ننه‌ن").osis(), "1John.1-3John.1");
	});
});
