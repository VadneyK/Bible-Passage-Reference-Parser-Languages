import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/pes.js";

describe("Localized book Gen (pes)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (pes)", () => {
		assert.equal(p.parse("پیدایش 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (pes)", () => {
		const samples = [
			"پیدایش 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (pes)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (pes)", () => {
		assert.equal(p.parse("خروج 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (pes)", () => {
		const samples = [
			"خروج 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (pes)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (pes)", () => {
		assert.equal(p.parse("لاویان 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (pes)", () => {
		const samples = [
			"لاویان 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (pes)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (pes)", () => {
		assert.equal(p.parse("اعداد 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (pes)", () => {
		const samples = [
			"اعداد 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (pes)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (pes)", () => {
		assert.equal(p.parse("مراثی اِرمیا 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("سوگ‌نامه 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("سوگنامه 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("مراثی 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (pes)", () => {
		const samples = [
			"مراثی اِرمیا 1:1",
			"سوگ‌نامه 1:1",
			"سوگنامه 1:1",
			"مراثی 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (pes)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (pes)", () => {
		assert.equal(p.parse("مکاشفهٔ یوحنا 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("مکاشفۀ یوحنا 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("مکاشفه 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (pes)", () => {
		const samples = [
			"مکاشفهٔ یوحنا 1:1",
			"مکاشفۀ یوحنا 1:1",
			"مکاشفه 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (pes)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (pes)", () => {
		assert.equal(p.parse("تثنیه 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (pes)", () => {
		const samples = [
			"تثنیه 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (pes)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (pes)", () => {
		assert.equal(p.parse("یوشع 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (pes)", () => {
		const samples = [
			"یوشع 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (pes)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (pes)", () => {
		assert.equal(p.parse("داوران 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (pes)", () => {
		const samples = [
			"داوران 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (pes)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (pes)", () => {
		assert.equal(p.parse("روت 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (pes)", () => {
		const samples = [
			"روت 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (pes)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (pes)", () => {
		assert.equal(p.parse("اِشعیا 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("اشعیا 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (pes)", () => {
		const samples = [
			"اِشعیا 1:1",
			"اشعیا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (pes)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (pes)", () => {
		assert.equal(p.parse("اول سموئیل 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("اول. سموئیل 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("اوّل سموئیل 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("اوّل. سموئیل 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("۱سموئیل 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (pes)", () => {
		const samples = [
			"اول سموئیل 1:1",
			"اول. سموئیل 1:1",
			"اوّل سموئیل 1:1",
			"اوّل. سموئیل 1:1",
			"۱سموئیل 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (pes)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (pes)", () => {
		assert.equal(p.parse("دوم سموئیل 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("دوم. سموئیل 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("دوّم سموئیل 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("دوّم. سموئیل 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("۲سموئیل 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (pes)", () => {
		const samples = [
			"دوم سموئیل 1:1",
			"دوم. سموئیل 1:1",
			"دوّم سموئیل 1:1",
			"دوّم. سموئیل 1:1",
			"۲سموئیل 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (pes)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (pes)", () => {
		assert.equal(p.parse("اول پادشاهان 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("اول. پادشاهان 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("اوّل پادشاهان 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("اوّل. پادشاهان 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("۱پادشاهان 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (pes)", () => {
		const samples = [
			"اول پادشاهان 1:1",
			"اول. پادشاهان 1:1",
			"اوّل پادشاهان 1:1",
			"اوّل. پادشاهان 1:1",
			"۱پادشاهان 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (pes)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (pes)", () => {
		assert.equal(p.parse("دوم پادشاهان 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("دوم. پادشاهان 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("دوّم پادشاهان 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("دوّم. پادشاهان 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("۲پادشاهان 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (pes)", () => {
		const samples = [
			"دوم پادشاهان 1:1",
			"دوم. پادشاهان 1:1",
			"دوّم پادشاهان 1:1",
			"دوّم. پادشاهان 1:1",
			"۲پادشاهان 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (pes)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (pes)", () => {
		assert.equal(p.parse("اول تواریخ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("اول. تواریخ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("اوّل تواریخ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("اوّل. تواریخ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("۱تواریخ 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (pes)", () => {
		const samples = [
			"اول تواریخ 1:1",
			"اول. تواریخ 1:1",
			"اوّل تواریخ 1:1",
			"اوّل. تواریخ 1:1",
			"۱تواریخ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (pes)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (pes)", () => {
		assert.equal(p.parse("دوم تواریخ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("دوم. تواریخ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("دوّم تواریخ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("دوّم. تواریخ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("۲تواریخ 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (pes)", () => {
		const samples = [
			"دوم تواریخ 1:1",
			"دوم. تواریخ 1:1",
			"دوّم تواریخ 1:1",
			"دوّم. تواریخ 1:1",
			"۲تواریخ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (pes)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (pes)", () => {
		assert.equal(p.parse("عِزرا 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("عزرا 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (pes)", () => {
		const samples = [
			"عِزرا 1:1",
			"عزرا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (pes)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (pes)", () => {
		assert.equal(p.parse("نِحِمیا 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("نحمیا 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (pes)", () => {
		const samples = [
			"نِحِمیا 1:1",
			"نحمیا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (pes)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (pes)", () => {
		assert.equal(p.parse("استِر 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("اِستر 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("استر 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (pes)", () => {
		const samples = [
			"استِر 1:1",
			"اِستر 1:1",
			"استر 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (pes)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (pes)", () => {
		assert.equal(p.parse("ایّوب 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("ایوب 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (pes)", () => {
		const samples = [
			"ایّوب 1:1",
			"ایوب 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (pes)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (pes)", () => {
		assert.equal(p.parse("مزامیر 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("مزمور 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (pes)", () => {
		const samples = [
			"مزامیر 1:1",
			"مزمور 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (pes)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (pes)", () => {
		assert.equal(p.parse("امثال 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (pes)", () => {
		const samples = [
			"امثال 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (pes)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (pes)", () => {
		assert.equal(p.parse("جامعه 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (pes)", () => {
		const samples = [
			"جامعه 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (pes)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (pes)", () => {
		assert.equal(p.parse("غزل غزل‌ها 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("غزل‌غزل‌ها 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("غزل غزلها 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("غزلها 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (pes)", () => {
		const samples = [
			"غزل غزل‌ها 1:1",
			"غزل‌غزل‌ها 1:1",
			"غزل غزلها 1:1",
			"غزلها 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (pes)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (pes)", () => {
		assert.equal(p.parse("اِرمیا 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("ارمیا 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (pes)", () => {
		const samples = [
			"اِرمیا 1:1",
			"ارمیا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (pes)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (pes)", () => {
		assert.equal(p.parse("حِزِقیال 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("حِزقیال 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("حزقیال 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (pes)", () => {
		const samples = [
			"حِزِقیال 1:1",
			"حِزقیال 1:1",
			"حزقیال 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (pes)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (pes)", () => {
		assert.equal(p.parse("دانیال 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (pes)", () => {
		const samples = [
			"دانیال 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (pes)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (pes)", () => {
		assert.equal(p.parse("هوشع 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (pes)", () => {
		const samples = [
			"هوشع 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (pes)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (pes)", () => {
		assert.equal(p.parse("یوئیل 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (pes)", () => {
		const samples = [
			"یوئیل 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (pes)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (pes)", () => {
		assert.equal(p.parse("عاموس نبی 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("عاموس 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (pes)", () => {
		const samples = [
			"عاموس نبی 1:1",
			"عاموس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (pes)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (pes)", () => {
		assert.equal(p.parse("عوبَدیا 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("عوبدیا 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (pes)", () => {
		const samples = [
			"عوبَدیا 1:1",
			"عوبدیا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (pes)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (pes)", () => {
		assert.equal(p.parse("یونس 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (pes)", () => {
		const samples = [
			"یونس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (pes)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (pes)", () => {
		assert.equal(p.parse("میکاه 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("میکا 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (pes)", () => {
		const samples = [
			"میکاه 1:1",
			"میکا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (pes)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (pes)", () => {
		assert.equal(p.parse("ناحوم 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (pes)", () => {
		const samples = [
			"ناحوم 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (pes)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (pes)", () => {
		assert.equal(p.parse("حَبَقوق 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("حبقوق 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (pes)", () => {
		const samples = [
			"حَبَقوق 1:1",
			"حبقوق 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (pes)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (pes)", () => {
		assert.equal(p.parse("صَفَنیا 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("صفنیا 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (pes)", () => {
		const samples = [
			"صَفَنیا 1:1",
			"صفنیا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (pes)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (pes)", () => {
		assert.equal(p.parse("حَجّای 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("حَجَّی 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("حجی 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (pes)", () => {
		const samples = [
			"حَجّای 1:1",
			"حَجَّی 1:1",
			"حجی 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (pes)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (pes)", () => {
		assert.equal(p.parse("زَکریا 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("زکریا 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (pes)", () => {
		const samples = [
			"زَکریا 1:1",
			"زکریا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (pes)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (pes)", () => {
		assert.equal(p.parse("مَلاکی 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("ملاکی 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (pes)", () => {
		const samples = [
			"مَلاکی 1:1",
			"ملاکی 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (pes)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (pes)", () => {
		assert.equal(p.parse("مَتّی 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("متّی 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("متی 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (pes)", () => {
		const samples = [
			"مَتّی 1:1",
			"متّی 1:1",
			"متی 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (pes)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (pes)", () => {
		assert.equal(p.parse("مَرقُس 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("مرقس 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (pes)", () => {
		const samples = [
			"مَرقُس 1:1",
			"مرقس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (pes)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (pes)", () => {
		assert.equal(p.parse("لوقا 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (pes)", () => {
		const samples = [
			"لوقا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (pes)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (pes)", () => {
		assert.equal(p.parse("۱یوحنا 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("اول یوحنا 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("اول. یوحنا 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("اوّل یوحنا 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("اوّل. یوحنا 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (pes)", () => {
		const samples = [
			"۱یوحنا 1:1",
			"اول یوحنا 1:1",
			"اول. یوحنا 1:1",
			"اوّل یوحنا 1:1",
			"اوّل. یوحنا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (pes)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (pes)", () => {
		assert.equal(p.parse("۲یوحنا 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("دوم یوحنا 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("دوم. یوحنا 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("دوّم یوحنا 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("دوّم. یوحنا 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (pes)", () => {
		const samples = [
			"۲یوحنا 1:1",
			"دوم یوحنا 1:1",
			"دوم. یوحنا 1:1",
			"دوّم یوحنا 1:1",
			"دوّم. یوحنا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (pes)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (pes)", () => {
		assert.equal(p.parse("سوّم یوحنا 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("سوم یوحنا 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("۳یوحنا 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (pes)", () => {
		const samples = [
			"سوّم یوحنا 1:1",
			"سوم یوحنا 1:1",
			"۳یوحنا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (pes)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (pes)", () => {
		assert.equal(p.parse("یوحنا 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (pes)", () => {
		const samples = [
			"یوحنا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (pes)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (pes)", () => {
		assert.equal(p.parse("کارهای رسولان 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("اعمال رسولان 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("اعمال 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (pes)", () => {
		const samples = [
			"کارهای رسولان 1:1",
			"اعمال رسولان 1:1",
			"اعمال 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (pes)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (pes)", () => {
		assert.equal(p.parse("رومیان 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (pes)", () => {
		const samples = [
			"رومیان 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (pes)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (pes)", () => {
		assert.equal(p.parse("اول قرنتیان 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("اول. قرنتیان 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("اوّل قرنتیان 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("اوّل. قرنتیان 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("۱قرنتیان 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (pes)", () => {
		const samples = [
			"اول قرنتیان 1:1",
			"اول. قرنتیان 1:1",
			"اوّل قرنتیان 1:1",
			"اوّل. قرنتیان 1:1",
			"۱قرنتیان 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (pes)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (pes)", () => {
		assert.equal(p.parse("دوم قرنتیان 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("دوم. قرنتیان 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("دوّم قرنتیان 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("دوّم. قرنتیان 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("۲قرنتیان 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (pes)", () => {
		const samples = [
			"دوم قرنتیان 1:1",
			"دوم. قرنتیان 1:1",
			"دوّم قرنتیان 1:1",
			"دوّم. قرنتیان 1:1",
			"۲قرنتیان 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (pes)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (pes)", () => {
		assert.equal(p.parse("کولُسیان 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("کولسیان 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (pes)", () => {
		const samples = [
			"کولُسیان 1:1",
			"کولسیان 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (pes)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (pes)", () => {
		assert.equal(p.parse("غلاطیان 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (pes)", () => {
		const samples = [
			"غلاطیان 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (pes)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (pes)", () => {
		assert.equal(p.parse("اَفِسُسیان 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("اَفِسسیان 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("افسسیان 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (pes)", () => {
		const samples = [
			"اَفِسُسیان 1:1",
			"اَفِسسیان 1:1",
			"افسسیان 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (pes)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (pes)", () => {
		assert.equal(p.parse("فیلیپیان 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("فلیپیان 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (pes)", () => {
		const samples = [
			"فیلیپیان 1:1",
			"فلیپیان 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (pes)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (pes)", () => {
		assert.equal(p.parse("اول تسالونیکیان 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("اول. تسالونیکیان 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("اوّل تسالونیکیان 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("اوّل. تسالونیکیان 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("۱تسالونیکیان 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("۱تسالونیکان 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (pes)", () => {
		const samples = [
			"اول تسالونیکیان 1:1",
			"اول. تسالونیکیان 1:1",
			"اوّل تسالونیکیان 1:1",
			"اوّل. تسالونیکیان 1:1",
			"۱تسالونیکیان 1:1",
			"۱تسالونیکان 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (pes)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (pes)", () => {
		assert.equal(p.parse("دوم تسالونیکیان 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("دوم. تسالونیکیان 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("دوّم تسالونیکیان 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("دوّم. تسالونیکیان 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("۲تسالونیکیان 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (pes)", () => {
		const samples = [
			"دوم تسالونیکیان 1:1",
			"دوم. تسالونیکیان 1:1",
			"دوّم تسالونیکیان 1:1",
			"دوّم. تسالونیکیان 1:1",
			"۲تسالونیکیان 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (pes)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (pes)", () => {
		assert.equal(p.parse("اول تیموتائوس 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("اول تیموتاؤس 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("اول. تیموتائوس 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("اول. تیموتاؤس 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("اوّل تیموتائوس 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("اوّل تیموتاؤس 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("اوّل. تیموتائوس 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("اوّل. تیموتاؤس 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("۱تیموتائوس 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (pes)", () => {
		const samples = [
			"اول تیموتائوس 1:1",
			"اول تیموتاؤس 1:1",
			"اول. تیموتائوس 1:1",
			"اول. تیموتاؤس 1:1",
			"اوّل تیموتائوس 1:1",
			"اوّل تیموتاؤس 1:1",
			"اوّل. تیموتائوس 1:1",
			"اوّل. تیموتاؤس 1:1",
			"۱تیموتائوس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (pes)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (pes)", () => {
		assert.equal(p.parse("دوم تیموتائوس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("دوم تیموتاؤس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("دوم. تیموتائوس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("دوم. تیموتاؤس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("دوّم تیموتائوس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("دوّم تیموتاؤس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("دوّم. تیموتائوس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("دوّم. تیموتاؤس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("۲تیموتائوس 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (pes)", () => {
		const samples = [
			"دوم تیموتائوس 1:1",
			"دوم تیموتاؤس 1:1",
			"دوم. تیموتائوس 1:1",
			"دوم. تیموتاؤس 1:1",
			"دوّم تیموتائوس 1:1",
			"دوّم تیموتاؤس 1:1",
			"دوّم. تیموتائوس 1:1",
			"دوّم. تیموتاؤس 1:1",
			"۲تیموتائوس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (pes)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (pes)", () => {
		assert.equal(p.parse("تیتوس 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("تیطُس 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("تیطس 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (pes)", () => {
		const samples = [
			"تیتوس 1:1",
			"تیطُس 1:1",
			"تیطس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (pes)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (pes)", () => {
		assert.equal(p.parse("فِلیمُون 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("فیلیمون 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("فلیمون 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (pes)", () => {
		const samples = [
			"فِلیمُون 1:1",
			"فیلیمون 1:1",
			"فلیمون 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (pes)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (pes)", () => {
		assert.equal(p.parse("عبرانیان 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (pes)", () => {
		const samples = [
			"عبرانیان 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (pes)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (pes)", () => {
		assert.equal(p.parse("یعقوب 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (pes)", () => {
		const samples = [
			"یعقوب 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (pes)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (pes)", () => {
		assert.equal(p.parse("اول پطرس 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("اول. پطرس 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("اوّل پطرس 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("اوّل. پطرس 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("۱پطرس 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (pes)", () => {
		const samples = [
			"اول پطرس 1:1",
			"اول. پطرس 1:1",
			"اوّل پطرس 1:1",
			"اوّل. پطرس 1:1",
			"۱پطرس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (pes)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (pes)", () => {
		assert.equal(p.parse("دوم پطرس 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("دوم. پطرس 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("دوّم پطرس 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("دوّم. پطرس 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("۲پطرس 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (pes)", () => {
		const samples = [
			"دوم پطرس 1:1",
			"دوم. پطرس 1:1",
			"دوّم پطرس 1:1",
			"دوّم. پطرس 1:1",
			"۲پطرس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (pes)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (pes)", () => {
		assert.equal(p.parse("یهودا 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (pes)", () => {
		const samples = [
			"یهودا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (pes)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (pes)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("۱یوحنا - سوّم یوحنا").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("۱یوحنا – سوّم یوحنا").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("۱یوحنا — سوّم یوحنا").osis(), "1John.1-3John.1");
	});
});
describe("Custom tests (pes)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should read local chapter and verse lists", () => {
		assert.equal(p.parse("یوحنا 3:16، 18؛ 4:1").osis(), "John.3.16,John.3.18,John.4.1");
	});
});
