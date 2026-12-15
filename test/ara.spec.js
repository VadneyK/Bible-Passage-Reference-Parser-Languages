import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/ara.js";

describe("Localized book 2Kgs (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (ara)", () => {
		assert.equal(p.parse("الملوك الثاني 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("سفر الملوك الثاني 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("الممالك الرابع 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("ﺍﻟﻤﻠﻮﻙ ﺍﻟﺜﺎﻧﻲ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 الملوك 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 مل 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Kgs 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (ara)", () => {
		const samples = [
			"الملوك الثاني 1:1",
			"سفر الملوك الثاني 1:1",
			"الممالك الرابع 1:1",
			"ﺍﻟﻤﻠﻮﻙ ﺍﻟﺜﺎﻧﻲ 1:1",
			"2 الملوك 1:1",
			"2 مل 1:1",
			"2Kgs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (ara)", () => {
		assert.equal(p.parse("نشيد الأنشاد 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("سفر نشيد الأنشاد 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("نشيد الأناشيد 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("ﻧﺸﻴﺪ ﺍﻷﻧﺸﺎ 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Song 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("نش 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (ara)", () => {
		const samples = [
			"نشيد الأنشاد 1:1",
			"سفر نشيد الأنشاد 1:1",
			"نشيد الأناشيد 1:1",
			"ﻧﺸﻴﺪ ﺍﻷﻧﺸﺎ 1:1",
			"Song 1:1",
			"نش 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (ara)", () => {
		assert.equal(p.parse("رومية 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("رسالة بولس الرسول إلى أهل رومية 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("الرسالة إلى أهل رومية 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("رسالة روما 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("ﺭﻭﻣﻴﺔ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("روم 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("رو 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (ara)", () => {
		const samples = [
			"رومية 1:1",
			"رسالة بولس الرسول إلى أهل رومية 1:1",
			"الرسالة إلى أهل رومية 1:1",
			"رسالة روما 1:1",
			"ﺭﻭﻣﻴﺔ 1:1",
			"Rom 1:1",
			"روم 1:1",
			"رو 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (ara)", () => {
		assert.equal(p.parse("غلاطية 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("رسالة بولس الرسول إلى أهل غلاطية 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("الرسالة إلى أهل غلاطية 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("رسالة غلاطية 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("ﻏﻼﻃﻲ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("غل 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (ara)", () => {
		const samples = [
			"غلاطية 1:1",
			"رسالة بولس الرسول إلى أهل غلاطية 1:1",
			"الرسالة إلى أهل غلاطية 1:1",
			"رسالة غلاطية 1:1",
			"ﻏﻼﻃﻲ 1:1",
			"Gal 1:1",
			"غل 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (ara)", () => {
		assert.equal(p.parse("أفسس 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("رسالة بولس الرسول إلى أهل أفسس 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("الرسالة إلى أهل أفسس 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("رسالة أفسس 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ﺃﻓﺴﺲ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Eph 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("أف 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (ara)", () => {
		const samples = [
			"أفسس 1:1",
			"رسالة بولس الرسول إلى أهل أفسس 1:1",
			"الرسالة إلى أهل أفسس 1:1",
			"رسالة أفسس 1:1",
			"ﺃﻓﺴﺲ 1:1",
			"Eph 1:1",
			"أف 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (ara)", () => {
		assert.equal(p.parse("فيلبي 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("رسالة بولس الرسول إلى أهل فيلبي 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("الرسالة إلى أهل فيلبي 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("رسالة فيلبي 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ﻓﻴﻠﻴﺒﻲ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Phil 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("فل 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("في 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (ara)", () => {
		const samples = [
			"فيلبي 1:1",
			"رسالة بولس الرسول إلى أهل فيلبي 1:1",
			"الرسالة إلى أهل فيلبي 1:1",
			"رسالة فيلبي 1:1",
			"ﻓﻴﻠﻴﺒﻲ 1:1",
			"Phil 1:1",
			"فل 1:1",
			"في 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (ara)", () => {
		assert.equal(p.parse("كولوسي 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("رسالة بولس الرسول إلى أهل كولوسي 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("الرسالة إلى أهل كولوسي 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("رسالة كولوسي 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("ﻛﻮﻟﻮﺳﻲ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Col 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("قول 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("كو 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (ara)", () => {
		const samples = [
			"كولوسي 1:1",
			"رسالة بولس الرسول إلى أهل كولوسي 1:1",
			"الرسالة إلى أهل كولوسي 1:1",
			"رسالة كولوسي 1:1",
			"ﻛﻮﻟﻮﺳﻲ 1:1",
			"Col 1:1",
			"قول 1:1",
			"كو 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (ara)", () => {
		assert.equal(p.parse("تسالونيكي الأولى 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("رسالة بولس الرسول الأولى إلى أهل تسالونيكي 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("الرسالة الأولى إلى أهل تسالونيكي 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("رسالة تسالونيكي الأولى 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("ﺍﻻﻭﻝ ﺗﺴﺎﻟﻮﻧﻴﻜﻲ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Thess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 تس 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (ara)", () => {
		const samples = [
			"تسالونيكي الأولى 1:1",
			"رسالة بولس الرسول الأولى إلى أهل تسالونيكي 1:1",
			"الرسالة الأولى إلى أهل تسالونيكي 1:1",
			"رسالة تسالونيكي الأولى 1:1",
			"ﺍﻻﻭﻝ ﺗﺴﺎﻟﻮﻧﻴﻜﻲ 1:1",
			"1Thess 1:1",
			"1 تس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (ara)", () => {
		assert.equal(p.parse("تسالونيكي الثانية 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("رسالة بولس الرسول الثانية إلى أهل تسالونيكي 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("الرسالة الثانية إلى أهل تسالونيكي 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("رسالة تسالونيكي الثانية 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("ﺍﻟﺜﺎﻧﻴﺔ ﺗﺴﺎﻟﻮﻧﻴﻜﻲ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Thess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 تس 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (ara)", () => {
		const samples = [
			"تسالونيكي الثانية 1:1",
			"رسالة بولس الرسول الثانية إلى أهل تسالونيكي 1:1",
			"الرسالة الثانية إلى أهل تسالونيكي 1:1",
			"رسالة تسالونيكي الثانية 1:1",
			"ﺍﻟﺜﺎﻧﻴﺔ ﺗﺴﺎﻟﻮﻧﻴﻜﻲ 1:1",
			"2Thess 1:1",
			"2 تس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gen (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (ara)", () => {
		assert.equal(p.parse("سفر التكوين 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("التكوين 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("ﺗﻜﻮﻳﻦ 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gen 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("تك 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (ara)", () => {
		const samples = [
			"سفر التكوين 1:1",
			"التكوين 1:1",
			"ﺗﻜﻮﻳﻦ 1:1",
			"Gen 1:1",
			"تك 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (ara)", () => {
		assert.equal(p.parse("سفر الخروج 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("الخروج 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Exod 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("خر 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (ara)", () => {
		const samples = [
			"سفر الخروج 1:1",
			"الخروج 1:1",
			"Exod 1:1",
			"خر 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bel (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bel (ara)", () => {
		assert.equal(p.parse("بل والتنين 1:1").osis(), "Bel.1.1");
		assert.equal(p.parse("Bel 1:1").osis(), "Bel.1.1");
	});
	it("should report the position of the whole reference: Bel (ara)", () => {
		const samples = [
			"بل والتنين 1:1",
			"Bel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (ara)", () => {
		assert.equal(p.parse("سفر اللاويين 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("اللاويين 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("الأحبار 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("ﺍﻟﻼﻭﻳﻲ 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lev 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("أح 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("لا 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (ara)", () => {
		const samples = [
			"سفر اللاويين 1:1",
			"اللاويين 1:1",
			"الأحبار 1:1",
			"ﺍﻟﻼﻭﻳﻲ 1:1",
			"Lev 1:1",
			"أح 1:1",
			"لا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (ara)", () => {
		assert.equal(p.parse("سفر العدد 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("العدد 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Num 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("عد 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (ara)", () => {
		const samples = [
			"سفر العدد 1:1",
			"العدد 1:1",
			"Num 1:1",
			"عد 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (ara)", () => {
		assert.equal(p.parse("سفر ابن سيراخ 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("يشوع بن سيراخ 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("سيراخ 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Sir 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("سي 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (ara)", () => {
		const samples = [
			"سفر ابن سيراخ 1:1",
			"يشوع بن سيراخ 1:1",
			"سيراخ 1:1",
			"Sir 1:1",
			"سي 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (ara)", () => {
		assert.equal(p.parse("حكمة سليمان 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("سفر الحكمة 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("الحكمة 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Wis 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("حك 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (ara)", () => {
		const samples = [
			"حكمة سليمان 1:1",
			"سفر الحكمة 1:1",
			"الحكمة 1:1",
			"Wis 1:1",
			"حك 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (ara)", () => {
		assert.equal(p.parse("سفر مراثي إرميا 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("مراثي إرميا 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("المراثي 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Lam 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("مرا 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (ara)", () => {
		const samples = [
			"سفر مراثي إرميا 1:1",
			"مراثي إرميا 1:1",
			"المراثي 1:1",
			"Lam 1:1",
			"مرا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book EpJer (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: EpJer (ara)", () => {
		assert.equal(p.parse("رسالة إرميا 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("EpJer 1:1").osis(), "EpJer.1.1");
	});
	it("should report the position of the whole reference: EpJer (ara)", () => {
		const samples = [
			"رسالة إرميا 1:1",
			"EpJer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrMan (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrMan (ara)", () => {
		assert.equal(p.parse("صلاة منسى 1:1").osis(), "PrMan.1.1");
		assert.equal(p.parse("PrMan 1:1").osis(), "PrMan.1.1");
	});
	it("should report the position of the whole reference: PrMan (ara)", () => {
		const samples = [
			"صلاة منسى 1:1",
			"PrMan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (ara)", () => {
		assert.equal(p.parse("تثنية الإشتراع 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("سفر التثنية 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("تَثنِيَة 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("التثنية 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deut 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("تث 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (ara)", () => {
		const samples = [
			"تثنية الإشتراع 1:1",
			"سفر التثنية 1:1",
			"تَثنِيَة 1:1",
			"التثنية 1:1",
			"Deut 1:1",
			"تث 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (ara)", () => {
		assert.equal(p.parse("سفر يشوع 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Josh 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("يشوع 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("يش 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (ara)", () => {
		const samples = [
			"سفر يشوع 1:1",
			"Josh 1:1",
			"يشوع 1:1",
			"يش 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (ara)", () => {
		assert.equal(p.parse("سفر القضاة 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("القضاة 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Judg 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("قض 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (ara)", () => {
		const samples = [
			"سفر القضاة 1:1",
			"القضاة 1:1",
			"Judg 1:1",
			"قض 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (ara)", () => {
		assert.equal(p.parse("سفر راعوث 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("راعوث 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Ruth 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("را 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (ara)", () => {
		const samples = [
			"سفر راعوث 1:1",
			"راعوث 1:1",
			"Ruth 1:1",
			"را 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Esd (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Esd (ara)", () => {
		assert.equal(p.parse("إسدراس الأول 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1Esd 1:1").osis(), "1Esd.1.1");
	});
	it("should report the position of the whole reference: 1Esd (ara)", () => {
		const samples = [
			"إسدراس الأول 1:1",
			"1Esd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Esd (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Esd (ara)", () => {
		assert.equal(p.parse("إسدراس الثاني 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2Esd 1:1").osis(), "2Esd.1.1");
	});
	it("should report the position of the whole reference: 2Esd (ara)", () => {
		const samples = [
			"إسدراس الثاني 1:1",
			"2Esd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (ara)", () => {
		assert.equal(p.parse("سفر إشعياء 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("إشَعْياء 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("ﺃﺷﻌﻴﺎء 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("إشعيا 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isa 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("اش 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (ara)", () => {
		const samples = [
			"سفر إشعياء 1:1",
			"إشَعْياء 1:1",
			"ﺃﺷﻌﻴﺎء 1:1",
			"إشعيا 1:1",
			"Isa 1:1",
			"اش 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (ara)", () => {
		assert.equal(p.parse("سفر صموئيل الثاني 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("الممالك الثاني 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("صموئيل الثّاني 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("صموئيل الثاني 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 صموئيل 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 صم 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sam 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (ara)", () => {
		const samples = [
			"سفر صموئيل الثاني 1:1",
			"الممالك الثاني 1:1",
			"صموئيل الثّاني 1:1",
			"صموئيل الثاني 1:1",
			"2 صموئيل 1:1",
			"2 صم 1:1",
			"2Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (ara)", () => {
		assert.equal(p.parse("سفر صموئيل الأول 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("الممالك الأول 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("صموئيل الأول 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("ﺻﻤﻮﺋﻴﻞ ﺍﻷﻭﻝ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 صموئيل 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 صم 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sam 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (ara)", () => {
		const samples = [
			"سفر صموئيل الأول 1:1",
			"الممالك الأول 1:1",
			"صموئيل الأول 1:1",
			"ﺻﻤﻮﺋﻴﻞ ﺍﻷﻭﻝ 1:1",
			"1 صموئيل 1:1",
			"1 صم 1:1",
			"1Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (ara)", () => {
		assert.equal(p.parse("سفر الملوك الأول 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("الممالك الثالث 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("الملوك الأول 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("ﺍﻟﻤﻠﻮﻙ ﺍﻷﻭ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 الملوك 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 مل 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Kgs 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (ara)", () => {
		const samples = [
			"سفر الملوك الأول 1:1",
			"الممالك الثالث 1:1",
			"الملوك الأول 1:1",
			"ﺍﻟﻤﻠﻮﻙ ﺍﻷﻭ 1:1",
			"1 الملوك 1:1",
			"1 مل 1:1",
			"1Kgs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (ara)", () => {
		assert.equal(p.parse("سفر أخبار الأيام الثاني 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("أخبار الأيام الثاني 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("ﺃﺧﺒﺎﺭ ﺍﻷﻳﺎﻡ ﺍﻟﺜﺎﻥ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("الأخبار 2 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 أخ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Chr 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (ara)", () => {
		const samples = [
			"سفر أخبار الأيام الثاني 1:1",
			"أخبار الأيام الثاني 1:1",
			"ﺃﺧﺒﺎﺭ ﺍﻷﻳﺎﻡ ﺍﻟﺜﺎﻥ 1:1",
			"الأخبار 2 1:1",
			"2 أخ 1:1",
			"2Chr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (ara)", () => {
		assert.equal(p.parse("سفر أخبار الأيام الأول 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("أخبار الأيام الأول 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("ﺃﺧﺒﺎﺭ ﺍﻷﻳﺎﻡ ﺍﻷ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("الأخبار 1 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 أخ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Chr 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (ara)", () => {
		const samples = [
			"سفر أخبار الأيام الأول 1:1",
			"أخبار الأيام الأول 1:1",
			"ﺃﺧﺒﺎﺭ ﺍﻷﻳﺎﻡ ﺍﻷ 1:1",
			"الأخبار 1 1:1",
			"1 أخ 1:1",
			"1Chr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (ara)", () => {
		assert.equal(p.parse("سفر عزرا 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezra 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("عزرا 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("عـز 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (ara)", () => {
		const samples = [
			"سفر عزرا 1:1",
			"Ezra 1:1",
			"عزرا 1:1",
			"عـز 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (ara)", () => {
		assert.equal(p.parse("سفر نحميا 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("نحميا 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("نح 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (ara)", () => {
		const samples = [
			"سفر نحميا 1:1",
			"نحميا 1:1",
			"Neh 1:1",
			"نح 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book GkEsth (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (ara)", () => {
		assert.equal(p.parse("GkEsth 1:1").osis(), "GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (ara)", () => {
		const samples = [
			"GkEsth 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (ara)", () => {
		assert.equal(p.parse("سفر أستير 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("أستير 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Esth 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("أس 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (ara)", () => {
		const samples = [
			"سفر أستير 1:1",
			"أستير 1:1",
			"Esth 1:1",
			"أس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (ara)", () => {
		assert.equal(p.parse("سفر أيوب 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("أيوب 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Job 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("أي 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (ara)", () => {
		const samples = [
			"سفر أيوب 1:1",
			"أيوب 1:1",
			"Job 1:1",
			"أي 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (ara)", () => {
		assert.equal(p.parse("سفر المزامير 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("المَزمُور 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("المزامير 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("المزمور 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("مزمور 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Ps 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("مز 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (ara)", () => {
		const samples = [
			"سفر المزامير 1:1",
			"المَزمُور 1:1",
			"المزامير 1:1",
			"المزمور 1:1",
			"مزمور 1:1",
			"Ps 1:1",
			"مز 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrAzar (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrAzar (ara)", () => {
		assert.equal(p.parse("صلاة عزريا 1:1").osis(), "PrAzar.1.1");
		assert.equal(p.parse("PrAzar 1:1").osis(), "PrAzar.1.1");
	});
	it("should report the position of the whole reference: PrAzar (ara)", () => {
		const samples = [
			"صلاة عزريا 1:1",
			"PrAzar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (ara)", () => {
		assert.equal(p.parse("سفر الأمثال 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("الأمثال 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("أمثال 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("ﺃﻣﺜﺎﻝ 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Prov 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("مثل 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("ام 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (ara)", () => {
		const samples = [
			"سفر الأمثال 1:1",
			"الأمثال 1:1",
			"أمثال 1:1",
			"ﺃﻣﺜﺎﻝ 1:1",
			"Prov 1:1",
			"مثل 1:1",
			"ام 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (ara)", () => {
		assert.equal(p.parse("سفر الجامعة 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("الجامعة 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eccl 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("جا 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (ara)", () => {
		const samples = [
			"سفر الجامعة 1:1",
			"الجامعة 1:1",
			"Eccl 1:1",
			"جا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book SgThree (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: SgThree (ara)", () => {
		assert.equal(p.parse("أنشودة الأطفال الثلاثة 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("SgThree 1:1").osis(), "SgThree.1.1");
	});
	it("should report the position of the whole reference: SgThree (ara)", () => {
		const samples = [
			"أنشودة الأطفال الثلاثة 1:1",
			"SgThree 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (ara)", () => {
		assert.equal(p.parse("سفر إرميا 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("ﺃﺭﻣﻴﺎء 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("أرميا 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("إرميا 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("ار 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (ara)", () => {
		const samples = [
			"سفر إرميا 1:1",
			"ﺃﺭﻣﻴﺎء 1:1",
			"أرميا 1:1",
			"إرميا 1:1",
			"Jer 1:1",
			"ار 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (ara)", () => {
		assert.equal(p.parse("سفر حزقيال 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("حزقيال 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezek 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("حز 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (ara)", () => {
		const samples = [
			"سفر حزقيال 1:1",
			"حزقيال 1:1",
			"Ezek 1:1",
			"حز 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (ara)", () => {
		assert.equal(p.parse("سفر دانيال 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("دانيال 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("دا 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (ara)", () => {
		const samples = [
			"سفر دانيال 1:1",
			"دانيال 1:1",
			"Dan 1:1",
			"دا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (ara)", () => {
		assert.equal(p.parse("سفر هوشع 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("هوشع 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("هو 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (ara)", () => {
		const samples = [
			"سفر هوشع 1:1",
			"هوشع 1:1",
			"Hos 1:1",
			"هو 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (ara)", () => {
		assert.equal(p.parse("سفر يوئيل 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("يوئيل 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Joel 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("يوء 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (ara)", () => {
		const samples = [
			"سفر يوئيل 1:1",
			"يوئيل 1:1",
			"Joel 1:1",
			"يوء 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (ara)", () => {
		assert.equal(p.parse("سفر عاموس 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("عاموس 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amos 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("عا 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (ara)", () => {
		const samples = [
			"سفر عاموس 1:1",
			"عاموس 1:1",
			"Amos 1:1",
			"عا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (ara)", () => {
		assert.equal(p.parse("سفر عوبديا 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("عوبديا 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obad 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("عو 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (ara)", () => {
		const samples = [
			"سفر عوبديا 1:1",
			"عوبديا 1:1",
			"Obad 1:1",
			"عو 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (ara)", () => {
		assert.equal(p.parse("سفر يونان 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jonah 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("يونان 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("يون 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (ara)", () => {
		const samples = [
			"سفر يونان 1:1",
			"Jonah 1:1",
			"يونان 1:1",
			"يون 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (ara)", () => {
		assert.equal(p.parse("سفر ميخا 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("ميخا 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mic 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("مي 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (ara)", () => {
		const samples = [
			"سفر ميخا 1:1",
			"ميخا 1:1",
			"Mic 1:1",
			"مي 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (ara)", () => {
		assert.equal(p.parse("سفر ناحوم 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("ناحوم 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("نحوم 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("نحو 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("نا 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (ara)", () => {
		const samples = [
			"سفر ناحوم 1:1",
			"ناحوم 1:1",
			"نحوم 1:1",
			"Nah 1:1",
			"نحو 1:1",
			"نا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (ara)", () => {
		assert.equal(p.parse("سفر حبقوق 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("حبقوق 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("حب 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (ara)", () => {
		const samples = [
			"سفر حبقوق 1:1",
			"حبقوق 1:1",
			"Hab 1:1",
			"حب 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (ara)", () => {
		assert.equal(p.parse("سفر صفنيا 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("صفنيا 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zeph 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("صف 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (ara)", () => {
		const samples = [
			"سفر صفنيا 1:1",
			"صفنيا 1:1",
			"Zeph 1:1",
			"صف 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (ara)", () => {
		assert.equal(p.parse("سفر حجي 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("حجَّي 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("حجاي 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("حجي 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("حج 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (ara)", () => {
		const samples = [
			"سفر حجي 1:1",
			"حجَّي 1:1",
			"حجاي 1:1",
			"Hag 1:1",
			"حجي 1:1",
			"حج 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (ara)", () => {
		assert.equal(p.parse("زَكَرِيّا 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("سفر زكريا 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("زكريا 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zech 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("زك 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (ara)", () => {
		const samples = [
			"زَكَرِيّا 1:1",
			"سفر زكريا 1:1",
			"زكريا 1:1",
			"Zech 1:1",
			"زك 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (ara)", () => {
		assert.equal(p.parse("سفر ملاخي 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("ملاخي 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("ملا 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("ﻣﻼﺥ 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("مل 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (ara)", () => {
		const samples = [
			"سفر ملاخي 1:1",
			"ملاخي 1:1",
			"Mal 1:1",
			"ملا 1:1",
			"ﻣﻼﺥ 1:1",
			"مل 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (ara)", () => {
		assert.equal(p.parse("إنجيل متى 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matt 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("متى 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("مت 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (ara)", () => {
		const samples = [
			"إنجيل متى 1:1",
			"Matt 1:1",
			"متى 1:1",
			"مت 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (ara)", () => {
		assert.equal(p.parse("إنجيل مرقس 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("مرقس 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("مر 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (ara)", () => {
		const samples = [
			"إنجيل مرقس 1:1",
			"Mark 1:1",
			"مرقس 1:1",
			"مر 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (ara)", () => {
		assert.equal(p.parse("إنجيل لوقا 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luke 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("لوقا 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("لو 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (ara)", () => {
		const samples = [
			"إنجيل لوقا 1:1",
			"Luke 1:1",
			"لوقا 1:1",
			"لو 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (ara)", () => {
		assert.equal(p.parse("رسالة القديس يوحنا الأولى 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("رسالة يوحنا الأولى 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("رسالة يوحنا 1 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("يوحنا الأولى 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("ﻳﻮﺣﻨﺎ ﺍﻻﻭﻝ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1John 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 يو 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (ara)", () => {
		const samples = [
			"رسالة القديس يوحنا الأولى 1:1",
			"رسالة يوحنا الأولى 1:1",
			"رسالة يوحنا 1 1:1",
			"يوحنا الأولى 1:1",
			"ﻳﻮﺣﻨﺎ ﺍﻻﻭﻝ 1:1",
			"1John 1:1",
			"1 يو 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (ara)", () => {
		assert.equal(p.parse("رسالة القديس يوحنا الثانية 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("رسالة يوحنا الثانية 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("رسالة يوحنا 2 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("يوحنا الثانية 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2John 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 يو 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (ara)", () => {
		const samples = [
			"رسالة القديس يوحنا الثانية 1:1",
			"رسالة يوحنا الثانية 1:1",
			"رسالة يوحنا 2 1:1",
			"يوحنا الثانية 1:1",
			"2John 1:1",
			"2 يو 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (ara)", () => {
		assert.equal(p.parse("رسالة القديس يوحنا الثالثة 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("رسالة يوحنا الثالثة 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("رسالة يوحنا 3 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("يوحنا الثالثة 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3John 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 يو 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (ara)", () => {
		const samples = [
			"رسالة القديس يوحنا الثالثة 1:1",
			"رسالة يوحنا الثالثة 1:1",
			"رسالة يوحنا 3 1:1",
			"يوحنا الثالثة 1:1",
			"3John 1:1",
			"3 يو 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (ara)", () => {
		assert.equal(p.parse("رؤيا يوحنا 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("ﻳﻮﺣﻨﺎ ﺭﺅﻳﺎ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("الرؤيــا 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Rev 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("رؤ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (ara)", () => {
		const samples = [
			"رؤيا يوحنا 1:1",
			"ﻳﻮﺣﻨﺎ ﺭﺅﻳﺎ 1:1",
			"الرؤيــا 1:1",
			"Rev 1:1",
			"رؤ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (ara)", () => {
		assert.equal(p.parse("إنجيل يوحنا 1:1").osis(), "John.1.1");
		assert.equal(p.parse("يوحنا 1:1").osis(), "John.1.1");
		assert.equal(p.parse("John 1:1").osis(), "John.1.1");
		assert.equal(p.parse("يو 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (ara)", () => {
		const samples = [
			"إنجيل يوحنا 1:1",
			"يوحنا 1:1",
			"John 1:1",
			"يو 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (ara)", () => {
		assert.equal(p.parse("سفر أعمال الرسل 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("أعمال الرسل 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("ﺍﻋﻤﺎﻝ ﺍﻟﺮﺳﻞ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Acts 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("اع 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (ara)", () => {
		const samples = [
			"سفر أعمال الرسل 1:1",
			"أعمال الرسل 1:1",
			"ﺍﻋﻤﺎﻝ ﺍﻟﺮﺳﻞ 1:1",
			"Acts 1:1",
			"اع 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (ara)", () => {
		assert.equal(p.parse("رسالة بولس الرسول الثانية إلى أهل كورنثوس 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("الرسالة الثانية إلى أهل كورنثوس 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("كورنثوس الثانية 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 قور 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Cor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2كو 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (ara)", () => {
		const samples = [
			"رسالة بولس الرسول الثانية إلى أهل كورنثوس 1:1",
			"الرسالة الثانية إلى أهل كورنثوس 1:1",
			"كورنثوس الثانية 1:1",
			"2 قور 1:1",
			"2Cor 1:1",
			"2كو 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (ara)", () => {
		assert.equal(p.parse("رسالة بولس الرسول الأولى إلى أهل كورنثوس 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("الرسالة الأولى إلى أهل كورنثوس 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("كورنثوس الأولى 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("ﻛﻮﺭﻧﺜﻮﺱ ﺍﻻﻭﻝ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 قور 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Cor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1كو 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (ara)", () => {
		const samples = [
			"رسالة بولس الرسول الأولى إلى أهل كورنثوس 1:1",
			"الرسالة الأولى إلى أهل كورنثوس 1:1",
			"كورنثوس الأولى 1:1",
			"ﻛﻮﺭﻧﺜﻮﺱ ﺍﻻﻭﻝ 1:1",
			"1 قور 1:1",
			"1Cor 1:1",
			"1كو 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (ara)", () => {
		assert.equal(p.parse("رسالة بولس الرسول الثانية إلى تيموثاوس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("الرسالة الثانية إلى تيموثاوس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("تيموثاوس الثانية 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("ﺍﻟﺜﺎﻧﻴﺔ ﺗﻴﻤﻮﺛﺎﻭﺱ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 طيم 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (ara)", () => {
		const samples = [
			"رسالة بولس الرسول الثانية إلى تيموثاوس 1:1",
			"الرسالة الثانية إلى تيموثاوس 1:1",
			"تيموثاوس الثانية 1:1",
			"ﺍﻟﺜﺎﻧﻴﺔ ﺗﻴﻤﻮﺛﺎﻭﺱ 1:1",
			"2 طيم 1:1",
			"2Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (ara)", () => {
		assert.equal(p.parse("رسالة بولس الرسول الأولى إلى تيموثاوس 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("الرسالة الأولى إلى تيموثاوس 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("تيموثاوس الأولى 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("ﺍﻻﻭﻝ ﺗﻴﻤﻮﺛﺎﻭﺱ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 طيم 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (ara)", () => {
		const samples = [
			"رسالة بولس الرسول الأولى إلى تيموثاوس 1:1",
			"الرسالة الأولى إلى تيموثاوس 1:1",
			"تيموثاوس الأولى 1:1",
			"ﺍﻻﻭﻝ ﺗﻴﻤﻮﺛﺎﻭﺱ 1:1",
			"1 طيم 1:1",
			"1Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (ara)", () => {
		assert.equal(p.parse("رسالة بولس الرسول إلى تيطس 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("الرسالة إلى تيطس 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Titus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("طيطس 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("ﺗﻴﻄﺲ 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("تي 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("طي 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (ara)", () => {
		const samples = [
			"رسالة بولس الرسول إلى تيطس 1:1",
			"الرسالة إلى تيطس 1:1",
			"Titus 1:1",
			"طيطس 1:1",
			"ﺗﻴﻄﺲ 1:1",
			"تي 1:1",
			"طي 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (ara)", () => {
		assert.equal(p.parse("رسالة بولس الرسول إلى فليمون 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("الرسالة إلى فليمون 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("فليمون 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Phlm 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("فيل 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ف 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (ara)", () => {
		const samples = [
			"رسالة بولس الرسول إلى فليمون 1:1",
			"الرسالة إلى فليمون 1:1",
			"فليمون 1:1",
			"Phlm 1:1",
			"فيل 1:1",
			"ف 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (ara)", () => {
		assert.equal(p.parse("الرسالة إلى العبرانيين 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("العبرانيين 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("عب 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (ara)", () => {
		const samples = [
			"الرسالة إلى العبرانيين 1:1",
			"العبرانيين 1:1",
			"Heb 1:1",
			"عب 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (ara)", () => {
		assert.equal(p.parse("رسالة القديس يعقوب 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("رسالة يعقوب 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("يعقوب 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jas 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("يع 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (ara)", () => {
		const samples = [
			"رسالة القديس يعقوب 1:1",
			"رسالة يعقوب 1:1",
			"يعقوب 1:1",
			"Jas 1:1",
			"يع 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (ara)", () => {
		assert.equal(p.parse("رسالة القديس بطرس الثانية 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("رسالة بطرس الثانية 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("بطرس الثانية 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("رسالة بطرس 2 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 بط 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2بط 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (ara)", () => {
		const samples = [
			"رسالة القديس بطرس الثانية 1:1",
			"رسالة بطرس الثانية 1:1",
			"بطرس الثانية 1:1",
			"رسالة بطرس 2 1:1",
			"2 بط 1:1",
			"2Pet 1:1",
			"2بط 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (ara)", () => {
		assert.equal(p.parse("رسالة القديس بطرس الأولى 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("رسالة بطرس الأولى 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("رسالة بطرس 1 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("بطرس الأولى 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 بط 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1بط 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (ara)", () => {
		const samples = [
			"رسالة القديس بطرس الأولى 1:1",
			"رسالة بطرس الأولى 1:1",
			"رسالة بطرس 1 1:1",
			"بطرس الأولى 1:1",
			"1 بط 1:1",
			"1Pet 1:1",
			"1بط 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (ara)", () => {
		assert.equal(p.parse("رسالى القديس يهوذا 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("رسالة يهوذا 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("يهوذا 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jude 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("يهو 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("يه 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (ara)", () => {
		const samples = [
			"رسالى القديس يهوذا 1:1",
			"رسالة يهوذا 1:1",
			"يهوذا 1:1",
			"Jude 1:1",
			"يهو 1:1",
			"يه 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (ara)", () => {
		assert.equal(p.parse("سفر طوبيا 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("طوبيا 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tob 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("طو 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (ara)", () => {
		const samples = [
			"سفر طوبيا 1:1",
			"طوبيا 1:1",
			"Tob 1:1",
			"طو 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (ara)", () => {
		assert.equal(p.parse("سفر يهوديت 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("يهوديت 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Jdt 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("يـه 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (ara)", () => {
		const samples = [
			"سفر يهوديت 1:1",
			"يهوديت 1:1",
			"Jdt 1:1",
			"يـه 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (ara)", () => {
		assert.equal(p.parse("سفر باروخ 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("باروك 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Bar 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("با 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (ara)", () => {
		const samples = [
			"سفر باروخ 1:1",
			"باروك 1:1",
			"Bar 1:1",
			"با 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sus (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sus (ara)", () => {
		assert.equal(p.parse("كتاب سوزانا 1:1").osis(), "Sus.1.1");
		assert.equal(p.parse("سوزانا 1:1").osis(), "Sus.1.1");
		assert.equal(p.parse("Sus 1:1").osis(), "Sus.1.1");
	});
	it("should report the position of the whole reference: Sus (ara)", () => {
		const samples = [
			"كتاب سوزانا 1:1",
			"سوزانا 1:1",
			"Sus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (ara)", () => {
		assert.equal(p.parse("سفر المكابين الثاني 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("المكابين الثاني 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 المكابيين 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2Macc 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 مك 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (ara)", () => {
		const samples = [
			"سفر المكابين الثاني 1:1",
			"المكابين الثاني 1:1",
			"2 المكابيين 1:1",
			"2Macc 1:1",
			"2 مك 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3Macc (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3Macc (ara)", () => {
		assert.equal(p.parse("المكابين الثالث 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3Macc 1:1").osis(), "3Macc.1.1");
	});
	it("should report the position of the whole reference: 3Macc (ara)", () => {
		const samples = [
			"المكابين الثالث 1:1",
			"3Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 4Macc (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 4Macc (ara)", () => {
		assert.equal(p.parse("المكابين الرابع 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4Macc 1:1").osis(), "4Macc.1.1");
	});
	it("should report the position of the whole reference: 4Macc (ara)", () => {
		const samples = [
			"المكابين الرابع 1:1",
			"4Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (ara)", () => {
		assert.equal(p.parse("سفر المكابين الأول 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("المكابين الأول 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 المكابيين 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1Macc 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 مك 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (ara)", () => {
		const samples = [
			"سفر المكابين الأول 1:1",
			"المكابين الأول 1:1",
			"1 المكابيين 1:1",
			"1Macc 1:1",
			"1 مك 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (ara)", () => {
		assert.equal(p.parse("Titus 1:1 to 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Matt 1to2").osis(), "Matt.1-Matt.2");
		assert.equal(p.parse("Phlm 2 to 3").osis(), "Phlm.1.2-Phlm.1.3");
	});
});
describe("Parser helper should handle chapters (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (ara)", () => {
		assert.equal(p.parse("Titus 1:1, فصل 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 فصل 6").osis(), "Matt.3.4,Matt.6");
	});
});
describe("Parser helper should handle verses (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle verses (ara)", () => {
		assert.equal(p.parse("Exod 1:1 آية 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm آية 6").osis(), "Phlm.1.6");
	});
});
describe("Parser helper should handle 'and' (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'and' (ara)", () => {
		assert.equal(p.parse("Exod 1:1 ، 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 ، 6").osis(), "Phlm.1.2,Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 ؛ 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 ؛ 6").osis(), "Phlm.1.2,Phlm.1.6");
	});
});
describe("Parser helper should handle titles (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle titles (ara)", () => {
		assert.equal(p.parse("Ps 3 title, 4:2, 5:title").osis(), "Ps.3.1,Ps.4.2,Ps.5.1");
	});
});
describe("Parser helper should handle 'ff' (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'ff' (ara)", () => {
		assert.equal(p.parse("Rev 3ff, 4:2ff").osis(), "Rev.3-Rev.22,Rev.4.2-Rev.4.11");
	});
});
describe("Parser helper should handle translations (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle translations (ara)", () => {
		assert.deepEqual(p.parse("Lev 1 (ALAB)").osis_and_translations(), [["Lev.1","ALAB"]]);
		assert.deepEqual(p.parse("Lev 1 (VD)").osis_and_translations(), [["Lev.1","VD"]]);
	});
});
describe("Parser helper should handle book ranges (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (ara)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("رسالة القديس يوحنا الأولى to رسالة القديس يوحنا الثالثة").osis(), "1John.1-3John.1");
	});
});
describe("Parser helper should handle boundaries (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle boundaries (ara)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("—Matt—").osis(), "Matt.1-Matt.28");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("“Matt 1:1”").osis(), "Matt.1.1");
	});
});
describe("Custom tests (ara)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should read local chapter and verse lists", () => {
		assert.equal(p.parse("يوحنا 3:16، 18؛ 4:1").osis(), "John.3.16,John.3.18,John.4.1");
	});
});
