import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/prs.js";

describe("Localized book Gen (prs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (prs)", () => {
		assert.equal(p.parse("پیدایش 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (prs)", () => {
		const samples = [
			"پیدایش 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (prs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (prs)", () => {
		assert.equal(p.parse("خروج 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (prs)", () => {
		const samples = [
			"خروج 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (prs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (prs)", () => {
		assert.equal(p.parse("لاویان 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (prs)", () => {
		const samples = [
			"لاویان 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (prs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (prs)", () => {
		assert.equal(p.parse("اعداد 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (prs)", () => {
		const samples = [
			"اعداد 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (prs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (prs)", () => {
		assert.equal(p.parse("سوگنامه 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (prs)", () => {
		const samples = [
			"سوگنامه 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (prs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (prs)", () => {
		assert.equal(p.parse("مکاشفه 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (prs)", () => {
		const samples = [
			"مکاشفه 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (prs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (prs)", () => {
		assert.equal(p.parse("تثنیه 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (prs)", () => {
		const samples = [
			"تثنیه 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (prs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (prs)", () => {
		assert.equal(p.parse("یوشع 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (prs)", () => {
		const samples = [
			"یوشع 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (prs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (prs)", () => {
		assert.equal(p.parse("داوران 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (prs)", () => {
		const samples = [
			"داوران 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (prs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (prs)", () => {
		assert.equal(p.parse("روت 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (prs)", () => {
		const samples = [
			"روت 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (prs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (prs)", () => {
		assert.equal(p.parse("اشعیا 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (prs)", () => {
		const samples = [
			"اشعیا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (prs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (prs)", () => {
		assert.equal(p.parse("اول سموئیل 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("اول. سموئیل 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (prs)", () => {
		const samples = [
			"اول سموئیل 1:1",
			"اول. سموئیل 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (prs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (prs)", () => {
		assert.equal(p.parse("دوم سموئیل 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("دوم. سموئیل 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (prs)", () => {
		const samples = [
			"دوم سموئیل 1:1",
			"دوم. سموئیل 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (prs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (prs)", () => {
		assert.equal(p.parse("اول پادشاهان 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("اول. پادشاهان 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (prs)", () => {
		const samples = [
			"اول پادشاهان 1:1",
			"اول. پادشاهان 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (prs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (prs)", () => {
		assert.equal(p.parse("دوم پادشاهان 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("دوم. پادشاهان 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (prs)", () => {
		const samples = [
			"دوم پادشاهان 1:1",
			"دوم. پادشاهان 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (prs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (prs)", () => {
		assert.equal(p.parse("اول تواریخ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("اول. تواریخ 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (prs)", () => {
		const samples = [
			"اول تواریخ 1:1",
			"اول. تواریخ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (prs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (prs)", () => {
		assert.equal(p.parse("دوم تواریخ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("دوم. تواریخ 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (prs)", () => {
		const samples = [
			"دوم تواریخ 1:1",
			"دوم. تواریخ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (prs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (prs)", () => {
		assert.equal(p.parse("عِزرا 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (prs)", () => {
		const samples = [
			"عِزرا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (prs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (prs)", () => {
		assert.equal(p.parse("نِحِمیا 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (prs)", () => {
		const samples = [
			"نِحِمیا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (prs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (prs)", () => {
		assert.equal(p.parse("اِستَر 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (prs)", () => {
		const samples = [
			"اِستَر 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (prs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (prs)", () => {
		assert.equal(p.parse("ایوب 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (prs)", () => {
		const samples = [
			"ایوب 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (prs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (prs)", () => {
		assert.equal(p.parse("مزامیر 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("مزمور 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (prs)", () => {
		const samples = [
			"مزامیر 1:1",
			"مزمور 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (prs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (prs)", () => {
		assert.equal(p.parse("امثال سلیمان 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (prs)", () => {
		const samples = [
			"امثال سلیمان 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (prs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (prs)", () => {
		assert.equal(p.parse("جامعه 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (prs)", () => {
		const samples = [
			"جامعه 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (prs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (prs)", () => {
		assert.equal(p.parse("غزلِ غزلها 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (prs)", () => {
		const samples = [
			"غزلِ غزلها 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (prs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (prs)", () => {
		assert.equal(p.parse("ارمیا 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (prs)", () => {
		const samples = [
			"ارمیا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (prs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (prs)", () => {
		assert.equal(p.parse("حِزقیال 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (prs)", () => {
		const samples = [
			"حِزقیال 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (prs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (prs)", () => {
		assert.equal(p.parse("دانیال 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (prs)", () => {
		const samples = [
			"دانیال 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (prs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (prs)", () => {
		assert.equal(p.parse("هوشع 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (prs)", () => {
		const samples = [
			"هوشع 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (prs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (prs)", () => {
		assert.equal(p.parse("یوئیل 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (prs)", () => {
		const samples = [
			"یوئیل 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (prs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (prs)", () => {
		assert.equal(p.parse("عاموس 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (prs)", () => {
		const samples = [
			"عاموس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (prs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (prs)", () => {
		assert.equal(p.parse("عوبَدیا 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (prs)", () => {
		const samples = [
			"عوبَدیا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (prs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (prs)", () => {
		assert.equal(p.parse("یونس 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (prs)", () => {
		const samples = [
			"یونس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (prs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (prs)", () => {
		assert.equal(p.parse("میکاه 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (prs)", () => {
		const samples = [
			"میکاه 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (prs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (prs)", () => {
		assert.equal(p.parse("ناحوم 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (prs)", () => {
		const samples = [
			"ناحوم 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (prs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (prs)", () => {
		assert.equal(p.parse("حبَقوق 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (prs)", () => {
		const samples = [
			"حبَقوق 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (prs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (prs)", () => {
		assert.equal(p.parse("سِفَنیا 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (prs)", () => {
		const samples = [
			"سِفَنیا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (prs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (prs)", () => {
		assert.equal(p.parse("حجی 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (prs)", () => {
		const samples = [
			"حجی 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (prs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (prs)", () => {
		assert.equal(p.parse("زِکَریا 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (prs)", () => {
		const samples = [
			"زِکَریا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (prs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (prs)", () => {
		assert.equal(p.parse("ملاکی 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (prs)", () => {
		const samples = [
			"ملاکی 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (prs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (prs)", () => {
		assert.equal(p.parse("متی 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (prs)", () => {
		const samples = [
			"متی 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (prs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (prs)", () => {
		assert.equal(p.parse("مرقُس 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (prs)", () => {
		const samples = [
			"مرقُس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (prs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (prs)", () => {
		assert.equal(p.parse("لوقا 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (prs)", () => {
		const samples = [
			"لوقا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (prs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (prs)", () => {
		assert.equal(p.parse("اول یوحنا 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("اول. یوحنا 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (prs)", () => {
		const samples = [
			"اول یوحنا 1:1",
			"اول. یوحنا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (prs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (prs)", () => {
		assert.equal(p.parse("دوم یوحنا 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("دوم. یوحنا 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (prs)", () => {
		const samples = [
			"دوم یوحنا 1:1",
			"دوم. یوحنا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (prs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (prs)", () => {
		assert.equal(p.parse("سوم یوحنا 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("سوم. یوحنا 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (prs)", () => {
		const samples = [
			"سوم یوحنا 1:1",
			"سوم. یوحنا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (prs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (prs)", () => {
		assert.equal(p.parse("یوحنا 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (prs)", () => {
		const samples = [
			"یوحنا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (prs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (prs)", () => {
		assert.equal(p.parse("اعمال رسولان 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (prs)", () => {
		const samples = [
			"اعمال رسولان 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (prs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (prs)", () => {
		assert.equal(p.parse("رومیان 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (prs)", () => {
		const samples = [
			"رومیان 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (prs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (prs)", () => {
		assert.equal(p.parse("اول قرنتیان 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("اول. قرنتیان 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (prs)", () => {
		const samples = [
			"اول قرنتیان 1:1",
			"اول. قرنتیان 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (prs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (prs)", () => {
		assert.equal(p.parse("دوم قرنتیان 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("دوم. قرنتیان 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (prs)", () => {
		const samples = [
			"دوم قرنتیان 1:1",
			"دوم. قرنتیان 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (prs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (prs)", () => {
		assert.equal(p.parse("کولسیان 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (prs)", () => {
		const samples = [
			"کولسیان 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (prs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (prs)", () => {
		assert.equal(p.parse("غلاطیان 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (prs)", () => {
		const samples = [
			"غلاطیان 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (prs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (prs)", () => {
		assert.equal(p.parse("اِفِسُسیان 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (prs)", () => {
		const samples = [
			"اِفِسُسیان 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (prs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (prs)", () => {
		assert.equal(p.parse("فیلیپیان 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (prs)", () => {
		const samples = [
			"فیلیپیان 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (prs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (prs)", () => {
		assert.equal(p.parse("اول تسالونیکیان 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("اول. تسالونیکیان 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (prs)", () => {
		const samples = [
			"اول تسالونیکیان 1:1",
			"اول. تسالونیکیان 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (prs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (prs)", () => {
		assert.equal(p.parse("دوم تسالونیکیان 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("دوم. تسالونیکیان 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (prs)", () => {
		const samples = [
			"دوم تسالونیکیان 1:1",
			"دوم. تسالونیکیان 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (prs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (prs)", () => {
		assert.equal(p.parse("اول تیموتاووس 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("اول. تیموتاووس 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (prs)", () => {
		const samples = [
			"اول تیموتاووس 1:1",
			"اول. تیموتاووس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (prs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (prs)", () => {
		assert.equal(p.parse("دوم تیموتاووس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("دوم. تیموتاووس 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (prs)", () => {
		const samples = [
			"دوم تیموتاووس 1:1",
			"دوم. تیموتاووس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (prs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (prs)", () => {
		assert.equal(p.parse("تیطوس 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (prs)", () => {
		const samples = [
			"تیطوس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (prs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (prs)", () => {
		assert.equal(p.parse("فِلیمون 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (prs)", () => {
		const samples = [
			"فِلیمون 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (prs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (prs)", () => {
		assert.equal(p.parse("عبرانیان 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (prs)", () => {
		const samples = [
			"عبرانیان 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (prs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (prs)", () => {
		assert.equal(p.parse("یعقوب 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (prs)", () => {
		const samples = [
			"یعقوب 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (prs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (prs)", () => {
		assert.equal(p.parse("اول پِطرُس 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("اول. پِطرُس 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (prs)", () => {
		const samples = [
			"اول پِطرُس 1:1",
			"اول. پِطرُس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (prs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (prs)", () => {
		assert.equal(p.parse("دوم پِطرُس 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("دوم. پِطرُس 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (prs)", () => {
		const samples = [
			"دوم پِطرُس 1:1",
			"دوم. پِطرُس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (prs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (prs)", () => {
		assert.equal(p.parse("یهودا 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (prs)", () => {
		const samples = [
			"یهودا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (prs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (prs)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("اول یوحنا - سوم یوحنا").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("اول یوحنا – سوم یوحنا").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("اول یوحنا — سوم یوحنا").osis(), "1John.1-3John.1");
	});
});
describe("Custom tests (prs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should read local chapter and verse lists", () => {
		assert.equal(p.parse("یوحنا 3:16، 18؛ 4:1").osis(), "John.3.16,John.3.18,John.4.1");
	});
});
