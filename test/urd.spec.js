import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/urd.js";

describe("Localized book Gen (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (urd)", () => {
		assert.equal(p.parse("pīdāyiš 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("پَیدایش 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("پيدائش 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("پیدائش 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("پیدایش 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gen 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("پَیدائش 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("पैदाइश 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Paidáish 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Paidāish 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (urd)", () => {
		const samples = [
			"pīdāyiš 1:1",
			"پَیدایش 1:1",
			"پيدائش 1:1",
			"پیدائش 1:1",
			"پیدایش 1:1",
			"Gen 1:1",
			"پَیدائش 1:1",
			"पैदाइश 1:1",
			"Paidáish 1:1",
			"Paidāish 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (urd)", () => {
		assert.equal(p.parse("خُرُوج 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("ḫurūj 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Exod 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("خروج 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("خرُوج 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("ख़ुरूज 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Ḳhurúj 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("ख़ुरु 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Ḳhurūj 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("خُروج 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (urd)", () => {
		const samples = [
			"خُرُوج 1:1",
			"ḫurūj 1:1",
			"Exod 1:1",
			"خروج 1:1",
			"خرُوج 1:1",
			"ख़ुरूज 1:1",
			"Ḳhurúj 1:1",
			"ख़ुरु 1:1",
			"Ḳhurūj 1:1",
			"خُروج 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bel (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bel (urd)", () => {
		assert.equal(p.parse("Bel 1:1").osis(), "Bel.1.1");
	});
	it("should report the position of the whole reference: Bel (urd)", () => {
		const samples = [
			"Bel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (urd)", () => {
		assert.equal(p.parse("iḥbār 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("احبار 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lev 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("अहबार 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Ahbár 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("अह 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Ahbār 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("اَحبار 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (urd)", () => {
		const samples = [
			"iḥbār 1:1",
			"احبار 1:1",
			"Lev 1:1",
			"अहबार 1:1",
			"Ahbár 1:1",
			"अह 1:1",
			"Ahbār 1:1",
			"اَحبار 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (urd)", () => {
		assert.equal(p.parse("gintī 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("گِنتی 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("گنتی 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Num 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("गिनती 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Gintí 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("गिन 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (urd)", () => {
		const samples = [
			"gintī 1:1",
			"گِنتی 1:1",
			"گنتی 1:1",
			"Num 1:1",
			"गिनती 1:1",
			"Gintí 1:1",
			"गिन 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (urd)", () => {
		assert.equal(p.parse("Sir 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (urd)", () => {
		const samples = [
			"Sir 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (urd)", () => {
		assert.equal(p.parse("Wis 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (urd)", () => {
		const samples = [
			"Wis 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (urd)", () => {
		assert.equal(p.parse("نَوحہ 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("nūḥâ 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("نوحہ 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Lam 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("नोहा 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Yarmiyáh ká Nauha 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Nohā 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (urd)", () => {
		const samples = [
			"نَوحہ 1:1",
			"nūḥâ 1:1",
			"نوحہ 1:1",
			"Lam 1:1",
			"नोहा 1:1",
			"Yarmiyáh ká Nauha 1:1",
			"Nohā 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book EpJer (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: EpJer (urd)", () => {
		assert.equal(p.parse("EpJer 1:1").osis(), "EpJer.1.1");
	});
	it("should report the position of the whole reference: EpJer (urd)", () => {
		const samples = [
			"EpJer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (urd)", () => {
		assert.equal(p.parse("yūḥannā ʿārif kā mukāšafâ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("یُو حنّا عارِف کا مُکاشفہ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("یو حنا عارف کا مکاشفہ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("یُوحنا عارف کا مکاشفہ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("مُکاشفہ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("مکاشفہ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Rev 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("मुकाशफ़ा 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Mukáshafa 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("मुका 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Mukāshafā 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("मुकाश्फ़ा 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (urd)", () => {
		const samples = [
			"yūḥannā ʿārif kā mukāšafâ 1:1",
			"یُو حنّا عارِف کا مُکاشفہ 1:1",
			"یو حنا عارف کا مکاشفہ 1:1",
			"یُوحنا عارف کا مکاشفہ 1:1",
			"مُکاشفہ 1:1",
			"مکاشفہ 1:1",
			"Rev 1:1",
			"मुकाशफ़ा 1:1",
			"Mukáshafa 1:1",
			"मुका 1:1",
			"Mukāshafā 1:1",
			"मुकाश्फ़ा 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrMan (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrMan (urd)", () => {
		assert.equal(p.parse("PrMan 1:1").osis(), "PrMan.1.1");
	});
	it("should report the position of the whole reference: PrMan (urd)", () => {
		const samples = [
			"PrMan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (urd)", () => {
		assert.equal(p.parse("istis̱nā 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("اِستِثنا 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("استثناء 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("استثنا 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deut 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("इस्तिसना 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Istisná 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("इस्त 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Istisnā 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (urd)", () => {
		const samples = [
			"istis̱nā 1:1",
			"اِستِثنا 1:1",
			"استثناء 1:1",
			"استثنا 1:1",
			"Deut 1:1",
			"इस्तिसना 1:1",
			"Istisná 1:1",
			"इस्त 1:1",
			"Istisnā 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (urd)", () => {
		assert.equal(p.parse("yašūʿ 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("یشُوع 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Josh 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("یشوع 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("यशुअ 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Yashú‘ 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("यशो 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Yashua 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("یہوشُعؔ 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (urd)", () => {
		const samples = [
			"yašūʿ 1:1",
			"یشُوع 1:1",
			"Josh 1:1",
			"یشوع 1:1",
			"यशुअ 1:1",
			"Yashú‘ 1:1",
			"यशो 1:1",
			"Yashua 1:1",
			"یہوشُعؔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (urd)", () => {
		assert.equal(p.parse("qużāh 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("قُضاۃ 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Judg 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("قضاة 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("قضاہ 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("قضاۃ 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("क़ुज़ात 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Quzát 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("क़ुजा 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Quzāt 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (urd)", () => {
		const samples = [
			"qużāh 1:1",
			"قُضاۃ 1:1",
			"Judg 1:1",
			"قضاة 1:1",
			"قضاہ 1:1",
			"قضاۃ 1:1",
			"क़ुज़ात 1:1",
			"Quzát 1:1",
			"क़ुजा 1:1",
			"Quzāt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (urd)", () => {
		assert.equal(p.parse("Ruth 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("رُوت 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("rūt 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("روت 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("रूत 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rút 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("रुत 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("رُوتؔ 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (urd)", () => {
		const samples = [
			"Ruth 1:1",
			"رُوت 1:1",
			"rūt 1:1",
			"روت 1:1",
			"रूत 1:1",
			"Rút 1:1",
			"रुत 1:1",
			"رُوتؔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Esd (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Esd (urd)", () => {
		assert.equal(p.parse("1Esd 1:1").osis(), "1Esd.1.1");
	});
	it("should report the position of the whole reference: 1Esd (urd)", () => {
		const samples = [
			"1Esd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Esd (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Esd (urd)", () => {
		assert.equal(p.parse("2Esd 1:1").osis(), "2Esd.1.1");
	});
	it("should report the position of the whole reference: 2Esd (urd)", () => {
		const samples = [
			"2Esd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (urd)", () => {
		assert.equal(p.parse("yasaʿyāh 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("یسعیاہ 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("یعسیاہ 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isa 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("यसायाह 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Yasa‘iyáh 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("यसा 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Yasāyāh 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("یَشعیاہ 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (urd)", () => {
		const samples = [
			"yasaʿyāh 1:1",
			"یسعیاہ 1:1",
			"یعسیاہ 1:1",
			"Isa 1:1",
			"यसायाह 1:1",
			"Yasa‘iyáh 1:1",
			"यसा 1:1",
			"Yasāyāh 1:1",
			"یَشعیاہ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (urd)", () => {
		assert.equal(p.parse("اوّل سموئیل 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("اوّل. سموئیل 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("۱ سموئیل 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("۱. سموئیل 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 سموئیل 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. سموئیل 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("اوّل-سموئیل 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("اوّل۔سموایل 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("اوّل.-سموئیل 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("اوّل.۔سموایل 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("۱-سموئیل 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("۱۔سموایل 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("۱.-سموئیل 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("۱.۔سموایل 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1-سموئیل 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1۔سموایل 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1.-سموئیل 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1.۔سموایل 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("اوّل سموئيل 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("اوّل. سموئيل 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("۱ سموئيل 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("۱. سموئيل 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 سموئيل 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. سموئيل 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 samūʾīl 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 समुएल 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Samúel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 समु 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 شموایلؔ 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (urd)", () => {
		const samples = [
			"اوّل سموئیل 1:1",
			"اوّل. سموئیل 1:1",
			"۱ سموئیل 1:1",
			"۱. سموئیل 1:1",
			"1 سموئیل 1:1",
			"1. سموئیل 1:1",
			"اوّل-سموئیل 1:1",
			"اوّل۔سموایل 1:1",
			"اوّل.-سموئیل 1:1",
			"اوّل.۔سموایل 1:1",
			"۱-سموئیل 1:1",
			"۱۔سموایل 1:1",
			"۱.-سموئیل 1:1",
			"۱.۔سموایل 1:1",
			"1-سموئیل 1:1",
			"1۔سموایل 1:1",
			"1.-سموئیل 1:1",
			"1.۔سموایل 1:1",
			"اوّل سموئيل 1:1",
			"اوّل. سموئيل 1:1",
			"۱ سموئيل 1:1",
			"۱. سموئيل 1:1",
			"1 سموئيل 1:1",
			"1. سموئيل 1:1",
			"1 samūʾīl 1:1",
			"1Sam 1:1",
			"1 समुएल 1:1",
			"1 Samúel 1:1",
			"1 समु 1:1",
			"1 Samuel 1:1",
			"1 شموایلؔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (urd)", () => {
		assert.equal(p.parse("دوم سموئیل 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("دوم. سموئیل 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("۲ سموئیل 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("۲. سموئیل 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 سموئیل 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. سموئیل 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("دوم-سموئیل 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("دوم۔سموایل 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("دوم.-سموئیل 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("دوم.۔سموایل 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("۲-سموئیل 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("۲۔سموایل 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("۲.-سموئیل 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("۲.۔سموایل 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2-سموئیل 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2۔سموایل 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2.-سموئیل 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2.۔سموایل 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 samūʾīl 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 समुएल 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Samúel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 समु 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 شموایلؔ 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (urd)", () => {
		const samples = [
			"دوم سموئیل 1:1",
			"دوم. سموئیل 1:1",
			"۲ سموئیل 1:1",
			"۲. سموئیل 1:1",
			"2 سموئیل 1:1",
			"2. سموئیل 1:1",
			"دوم-سموئیل 1:1",
			"دوم۔سموایل 1:1",
			"دوم.-سموئیل 1:1",
			"دوم.۔سموایل 1:1",
			"۲-سموئیل 1:1",
			"۲۔سموایل 1:1",
			"۲.-سموئیل 1:1",
			"۲.۔سموایل 1:1",
			"2-سموئیل 1:1",
			"2۔سموایل 1:1",
			"2.-سموئیل 1:1",
			"2.۔سموایل 1:1",
			"2 samūʾīl 1:1",
			"2Sam 1:1",
			"2 समुएल 1:1",
			"2 Samúel 1:1",
			"2 समु 1:1",
			"2 Samuel 1:1",
			"2 شموایلؔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (urd)", () => {
		assert.equal(p.parse("اوّل سلاطین 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("اوّل. سلاطین 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("۱ سلاطین 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("۱. سلاطین 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 سلاطین 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. سلاطین 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("اوّل-سلاطِین 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("اوّل۔سلاطین 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("اوّل.-سلاطِین 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("اوّل.۔سلاطین 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("۱-سلاطِین 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("۱۔سلاطین 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("۱.-سلاطِین 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("۱.۔سلاطین 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1-سلاطِین 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1۔سلاطین 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1.-سلاطِین 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1.۔سلاطین 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 salāṭīn 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Kgs 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 सलातीन 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Salátín 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 सला 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Salātīn 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (urd)", () => {
		const samples = [
			"اوّل سلاطین 1:1",
			"اوّل. سلاطین 1:1",
			"۱ سلاطین 1:1",
			"۱. سلاطین 1:1",
			"1 سلاطین 1:1",
			"1. سلاطین 1:1",
			"اوّل-سلاطِین 1:1",
			"اوّل۔سلاطین 1:1",
			"اوّل.-سلاطِین 1:1",
			"اوّل.۔سلاطین 1:1",
			"۱-سلاطِین 1:1",
			"۱۔سلاطین 1:1",
			"۱.-سلاطِین 1:1",
			"۱.۔سلاطین 1:1",
			"1-سلاطِین 1:1",
			"1۔سلاطین 1:1",
			"1.-سلاطِین 1:1",
			"1.۔سلاطین 1:1",
			"1 salāṭīn 1:1",
			"1Kgs 1:1",
			"1 सलातीन 1:1",
			"1 Salátín 1:1",
			"1 सला 1:1",
			"1 Salātīn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (urd)", () => {
		assert.equal(p.parse("دوم سلاطین 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("دوم. سلاطین 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("۲ سلاطین 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("۲. سلاطین 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 سلاطین 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. سلاطین 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("دوم-سلاطِین 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("دوم۔سلاطین 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("دوم.-سلاطِین 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("دوم.۔سلاطین 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("۲-سلاطِین 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("۲۔سلاطین 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("۲.-سلاطِین 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("۲.۔سلاطین 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2-سلاطِین 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2۔سلاطین 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2.-سلاطِین 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2.۔سلاطین 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 salāṭīn 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Kgs 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 सलातीन 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Salátín 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 सला 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Salātīn 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (urd)", () => {
		const samples = [
			"دوم سلاطین 1:1",
			"دوم. سلاطین 1:1",
			"۲ سلاطین 1:1",
			"۲. سلاطین 1:1",
			"2 سلاطین 1:1",
			"2. سلاطین 1:1",
			"دوم-سلاطِین 1:1",
			"دوم۔سلاطین 1:1",
			"دوم.-سلاطِین 1:1",
			"دوم.۔سلاطین 1:1",
			"۲-سلاطِین 1:1",
			"۲۔سلاطین 1:1",
			"۲.-سلاطِین 1:1",
			"۲.۔سلاطین 1:1",
			"2-سلاطِین 1:1",
			"2۔سلاطین 1:1",
			"2.-سلاطِین 1:1",
			"2.۔سلاطین 1:1",
			"2 salāṭīn 1:1",
			"2Kgs 1:1",
			"2 सलातीन 1:1",
			"2 Salátín 1:1",
			"2 सला 1:1",
			"2 Salātīn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (urd)", () => {
		assert.equal(p.parse("اوّل۔تواریخ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("اوّل.۔تواریخ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("۱۔تواریخ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("۱.۔تواریخ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1۔تواریخ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1.۔تواریخ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("اوّل تواریخ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("اوّل. تواریخ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("۱ تواریخ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("۱. تواریخ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 تواریخ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. تواریخ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("اوّل-توارِیخ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("اوّل.-توارِیخ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("۱-توارِیخ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("۱.-توارِیخ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1-توارِیخ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1.-توارِیخ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 tavārīḫ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Chr 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 तवारीख़ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Tawáríḳh 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 तवा 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Tawārīḳh 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (urd)", () => {
		const samples = [
			"اوّل۔تواریخ 1:1",
			"اوّل.۔تواریخ 1:1",
			"۱۔تواریخ 1:1",
			"۱.۔تواریخ 1:1",
			"1۔تواریخ 1:1",
			"1.۔تواریخ 1:1",
			"اوّل تواریخ 1:1",
			"اوّل. تواریخ 1:1",
			"۱ تواریخ 1:1",
			"۱. تواریخ 1:1",
			"1 تواریخ 1:1",
			"1. تواریخ 1:1",
			"اوّل-توارِیخ 1:1",
			"اوّل.-توارِیخ 1:1",
			"۱-توارِیخ 1:1",
			"۱.-توارِیخ 1:1",
			"1-توارِیخ 1:1",
			"1.-توارِیخ 1:1",
			"1 tavārīḫ 1:1",
			"1Chr 1:1",
			"1 तवारीख़ 1:1",
			"1 Tawáríḳh 1:1",
			"1 तवा 1:1",
			"1 Tawārīḳh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (urd)", () => {
		assert.equal(p.parse("دوم۔تواریخ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("دوم.۔تواریخ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("۲۔تواریخ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("۲.۔تواریخ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2۔تواریخ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2.۔تواریخ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("دوم تو اریخ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("دوم. تو اریخ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("۲ تو اریخ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("۲. تو اریخ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 تو اریخ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. تو اریخ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("دوم- توارِیخ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("دوم.- توارِیخ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("۲- توارِیخ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("۲.- توارِیخ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2- توارِیخ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2.- توارِیخ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 tavārīḫ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Chr 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 तवारीख़ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Tawáríḳh 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 तवा 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Tawārīḳh 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (urd)", () => {
		const samples = [
			"دوم۔تواریخ 1:1",
			"دوم.۔تواریخ 1:1",
			"۲۔تواریخ 1:1",
			"۲.۔تواریخ 1:1",
			"2۔تواریخ 1:1",
			"2.۔تواریخ 1:1",
			"دوم تو اریخ 1:1",
			"دوم. تو اریخ 1:1",
			"۲ تو اریخ 1:1",
			"۲. تو اریخ 1:1",
			"2 تو اریخ 1:1",
			"2. تو اریخ 1:1",
			"دوم- توارِیخ 1:1",
			"دوم.- توارِیخ 1:1",
			"۲- توارِیخ 1:1",
			"۲.- توارِیخ 1:1",
			"2- توارِیخ 1:1",
			"2.- توارِیخ 1:1",
			"2 tavārīḫ 1:1",
			"2Chr 1:1",
			"2 तवारीख़ 1:1",
			"2 Tawáríḳh 1:1",
			"2 तवा 1:1",
			"2 Tawārīḳh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (urd)", () => {
		assert.equal(p.parse("ʿizrā 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("عز را 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezra 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("عزرا 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("अज़रा 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("‘Azrá 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("एज्रा 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Azrā 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (urd)", () => {
		const samples = [
			"ʿizrā 1:1",
			"عز را 1:1",
			"Ezra 1:1",
			"عزرا 1:1",
			"अज़रा 1:1",
			"‘Azrá 1:1",
			"एज्रा 1:1",
			"Azrā 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (urd)", () => {
		assert.equal(p.parse("niḥimyāh 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("نحمیاہ 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("नहमियाह 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nahamiyáh 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("नहे 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nahmiyāh 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (urd)", () => {
		const samples = [
			"niḥimyāh 1:1",
			"نحمیاہ 1:1",
			"Neh 1:1",
			"नहमियाह 1:1",
			"Nahamiyáh 1:1",
			"नहे 1:1",
			"Nahmiyāh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book GkEsth (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (urd)", () => {
		assert.equal(p.parse("GkEsth 1:1").osis(), "GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (urd)", () => {
		const samples = [
			"GkEsth 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (urd)", () => {
		assert.equal(p.parse("āstar 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("ایستر 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Esth 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("آستر 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("आस्तर 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Ástar 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("आस्त 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("ایسترؔ 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (urd)", () => {
		const samples = [
			"āstar 1:1",
			"ایستر 1:1",
			"Esth 1:1",
			"آستر 1:1",
			"आस्तर 1:1",
			"Ástar 1:1",
			"आस्त 1:1",
			"ایسترؔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (urd)", () => {
		assert.equal(p.parse("ایُّوب 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("ayyūb 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("ایّوب 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("ایوب 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Job 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("अय्यूब 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Aiyúb 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("अय्यू 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (urd)", () => {
		const samples = [
			"ایُّوب 1:1",
			"ayyūb 1:1",
			"ایّوب 1:1",
			"ایوب 1:1",
			"Job 1:1",
			"अय्यूब 1:1",
			"Aiyúb 1:1",
			"अय्यू 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (urd)", () => {
		assert.equal(p.parse("ज़बूर 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Zabúr 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("zabūr 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("زبُور 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("زبور 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("زبُو 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Ps 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (urd)", () => {
		const samples = [
			"ज़बूर 1:1",
			"Zabúr 1:1",
			"zabūr 1:1",
			"زبُور 1:1",
			"زبور 1:1",
			"زبُو 1:1",
			"Ps 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrAzar (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrAzar (urd)", () => {
		assert.equal(p.parse("PrAzar 1:1").osis(), "PrAzar.1.1");
	});
	it("should report the position of the whole reference: PrAzar (urd)", () => {
		const samples = [
			"PrAzar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (urd)", () => {
		assert.equal(p.parse("ams̱āl 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("اَمثال 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("امثال 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Prov 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("अमसाल 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Amsál 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("अम्सा 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Amsāl 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (urd)", () => {
		const samples = [
			"ams̱āl 1:1",
			"اَمثال 1:1",
			"امثال 1:1",
			"Prov 1:1",
			"अमसाल 1:1",
			"Amsál 1:1",
			"अम्सा 1:1",
			"Amsāl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (urd)", () => {
		assert.equal(p.parse("واعِظ 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eccl 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("vāʿẓ 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("واعظ 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("वाइज़ 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Wá‘iz 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Wāiz 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (urd)", () => {
		const samples = [
			"واعِظ 1:1",
			"Eccl 1:1",
			"vāʿẓ 1:1",
			"واعظ 1:1",
			"वाइज़ 1:1",
			"Wá‘iz 1:1",
			"Wāiz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book SgThree (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: SgThree (urd)", () => {
		assert.equal(p.parse("SgThree 1:1").osis(), "SgThree.1.1");
	});
	it("should report the position of the whole reference: SgThree (urd)", () => {
		const samples = [
			"SgThree 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (urd)", () => {
		assert.equal(p.parse("ġazalu l-ġazalāt 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("غزلُ الغزلات 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("غزل الغزلات 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Song 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("ग़ज़लुल-ग़ज़लात 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("G̣azalu’l G̣azalát 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("गज़लुल 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Ġhazalul-ġhazalāt 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (urd)", () => {
		const samples = [
			"ġazalu l-ġazalāt 1:1",
			"غزلُ الغزلات 1:1",
			"غزل الغزلات 1:1",
			"Song 1:1",
			"ग़ज़लुल-ग़ज़लात 1:1",
			"G̣azalu’l G̣azalát 1:1",
			"गज़लुल 1:1",
			"Ġhazalul-ġhazalāt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (urd)", () => {
		assert.equal(p.parse("yirmayāh 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("یرمِیاہ 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("یرمیاہ 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("यरमियाह 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Yarmiyáh 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("यर्म 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Yarmiyāh 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("یرمیاہؔ 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (urd)", () => {
		const samples = [
			"yirmayāh 1:1",
			"یرمِیاہ 1:1",
			"یرمیاہ 1:1",
			"Jer 1:1",
			"यरमियाह 1:1",
			"Yarmiyáh 1:1",
			"यर्म 1:1",
			"Yarmiyāh 1:1",
			"یرمیاہؔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (urd)", () => {
		assert.equal(p.parse("حِزقی ایل 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("ḥiziqīʾīl 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("حزقی ایل 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("حزقیایل 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezek 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("हिज़क़ियेल 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Hizqíel 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("हिज़ि 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Hizqiyel 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (urd)", () => {
		const samples = [
			"حِزقی ایل 1:1",
			"ḥiziqīʾīl 1:1",
			"حزقی ایل 1:1",
			"حزقیایل 1:1",
			"Ezek 1:1",
			"हिज़क़ियेल 1:1",
			"Hizqíel 1:1",
			"हिज़ि 1:1",
			"Hizqiyel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (urd)", () => {
		assert.equal(p.parse("دانی ایل 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("dānīʾīl 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("دانیایل 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("دانیال 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("दानियाल 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dáníel 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("दानि 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dānyāl 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (urd)", () => {
		const samples = [
			"دانی ایل 1:1",
			"dānīʾīl 1:1",
			"دانیایل 1:1",
			"دانیال 1:1",
			"Dan 1:1",
			"दानियाल 1:1",
			"Dáníel 1:1",
			"दानि 1:1",
			"Dānyāl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (urd)", () => {
		assert.equal(p.parse("ہو سیعاہ 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("ہوسیعَِ 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("hūsīʿ 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("ہوسیع 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("ہوسِیعَ 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("होसेअ 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Húsí‘a 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("होसी 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hosea 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("ہوشِیعؔ 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (urd)", () => {
		const samples = [
			"ہو سیعاہ 1:1",
			"ہوسیعَِ 1:1",
			"hūsīʿ 1:1",
			"ہوسیع 1:1",
			"Hos 1:1",
			"ہوسِیعَ 1:1",
			"होसेअ 1:1",
			"Húsí‘a 1:1",
			"होसी 1:1",
			"Hosea 1:1",
			"ہوشِیعؔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (urd)", () => {
		assert.equal(p.parse("یُوایل 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("yōʾīl 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("یوایل 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Joel 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("योएल 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Yúel 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("यूए 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Yoel 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("یُوایلؔ 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (urd)", () => {
		const samples = [
			"یُوایل 1:1",
			"yōʾīl 1:1",
			"یوایل 1:1",
			"Joel 1:1",
			"योएल 1:1",
			"Yúel 1:1",
			"यूए 1:1",
			"Yoel 1:1",
			"یُوایلؔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (urd)", () => {
		assert.equal(p.parse("عامُوس 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("ʿāmōs 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("عاموس 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amos 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("आमूस 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("‘Ámús 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("आमू 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Āmūs 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("عامُوسؔ 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (urd)", () => {
		const samples = [
			"عامُوس 1:1",
			"ʿāmōs 1:1",
			"عاموس 1:1",
			"Amos 1:1",
			"आमूस 1:1",
			"‘Ámús 1:1",
			"आमू 1:1",
			"Āmūs 1:1",
			"عامُوسؔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (urd)", () => {
		assert.equal(p.parse("ʿabadiyāh 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("عبدیاہ 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obad 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("अबदियाह 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("‘Abadiyáh 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("अब्द 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Abadiyāh 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("عبدیاہؔ 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (urd)", () => {
		const samples = [
			"ʿabadiyāh 1:1",
			"عبدیاہ 1:1",
			"Obad 1:1",
			"अबदियाह 1:1",
			"‘Abadiyáh 1:1",
			"अब्द 1:1",
			"Abadiyāh 1:1",
			"عبدیاہؔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (urd)", () => {
		assert.equal(p.parse("یُوناہ 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jonah 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("yūnas 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("یونس 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("यूनुस 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Yúnáh 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("यूना 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Yūnus 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("یُوناہؔ 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (urd)", () => {
		const samples = [
			"یُوناہ 1:1",
			"Jonah 1:1",
			"yūnas 1:1",
			"یونس 1:1",
			"यूनुस 1:1",
			"Yúnáh 1:1",
			"यूना 1:1",
			"Yūnus 1:1",
			"یُوناہؔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (urd)", () => {
		assert.equal(p.parse("مِیکاہ 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("mīkāh 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("میکاہ 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mic 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("मीकाह 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Míkáh 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("मीका 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("میکاہؔ 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (urd)", () => {
		const samples = [
			"مِیکاہ 1:1",
			"mīkāh 1:1",
			"میکاہ 1:1",
			"Mic 1:1",
			"मीकाह 1:1",
			"Míkáh 1:1",
			"मीका 1:1",
			"میکاہؔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (urd)", () => {
		assert.equal(p.parse("نا حُوم 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("ناحُوم 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("nāḥūm 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("ناحوم 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("नाहूम 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Náhúm 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nāhūm 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("ناحُومؔ 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (urd)", () => {
		const samples = [
			"نا حُوم 1:1",
			"ناحُوم 1:1",
			"nāḥūm 1:1",
			"ناحوم 1:1",
			"Nah 1:1",
			"नाहूम 1:1",
			"Náhúm 1:1",
			"Nāhūm 1:1",
			"ناحُومؔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (urd)", () => {
		assert.equal(p.parse("ḥabaqqūq 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("حبقُّوق 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("حبقّوق 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("حبقوق 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("हबक़्क़ूक़ 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Habaqqúq 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("हबक़् 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Habaqqūq 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("حبقُّوقؔ 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (urd)", () => {
		const samples = [
			"ḥabaqqūq 1:1",
			"حبقُّوق 1:1",
			"حبقّوق 1:1",
			"حبقوق 1:1",
			"Hab 1:1",
			"हबक़्क़ूक़ 1:1",
			"Habaqqúq 1:1",
			"हबक़् 1:1",
			"Habaqqūq 1:1",
			"حبقُّوقؔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (urd)", () => {
		assert.equal(p.parse("ṣafaniyāh 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("صفنیاہ 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zeph 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("सफ़नियाह 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Safaniyáh 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("सफ़न 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Safaniyāh 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("صفنیاہؔ 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (urd)", () => {
		const samples = [
			"ṣafaniyāh 1:1",
			"صفنیاہ 1:1",
			"Zeph 1:1",
			"सफ़नियाह 1:1",
			"Safaniyáh 1:1",
			"सफ़न 1:1",
			"Safaniyāh 1:1",
			"صفنیاہؔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (urd)", () => {
		assert.equal(p.parse("ḥajjai 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("حجَّی 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("حجيّ 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("حجی 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("हज्जी 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hajjaí 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hajjī 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("حگّیؔ 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (urd)", () => {
		const samples = [
			"ḥajjai 1:1",
			"حجَّی 1:1",
			"حجيّ 1:1",
			"Hag 1:1",
			"حجی 1:1",
			"हज्जी 1:1",
			"Hajjaí 1:1",
			"Hajjī 1:1",
			"حگّیؔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (urd)", () => {
		assert.equal(p.parse("zakariyāh 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("زکریاہ 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("زکریا 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zech 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("ज़करियाह 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zakariyáh 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("ज़कर 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("زکریاؔہ 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (urd)", () => {
		const samples = [
			"zakariyāh 1:1",
			"زکریاہ 1:1",
			"زکریا 1:1",
			"Zech 1:1",
			"ज़करियाह 1:1",
			"Zakariyáh 1:1",
			"ज़कर 1:1",
			"زکریاؔہ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (urd)", () => {
		assert.equal(p.parse("malākī 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("ملاکی 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("मलाकी 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Malákí 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("मला 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("ملاکیؔ 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (urd)", () => {
		const samples = [
			"malākī 1:1",
			"ملاکی 1:1",
			"Mal 1:1",
			"मलाकी 1:1",
			"Malákí 1:1",
			"मला 1:1",
			"ملاکیؔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (urd)", () => {
		assert.equal(p.parse("mattī kī injīl 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("متّی کی انجیل 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("متی کی انجیل 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matt 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("متّی 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("متی 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("मत्ती 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matí 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("मत्त 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mattī 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (urd)", () => {
		const samples = [
			"mattī kī injīl 1:1",
			"متّی کی انجیل 1:1",
			"متی کی انجیل 1:1",
			"Matt 1:1",
			"متّی 1:1",
			"متی 1:1",
			"मत्ती 1:1",
			"Matí 1:1",
			"मत्त 1:1",
			"Mattī 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (urd)", () => {
		assert.equal(p.parse("marqus kī injīl 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("مرقُس کی انجیل 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("مرقس کی انجیل 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("مرقس 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("मरक़ुस 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Marqus 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("मर 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("مرقُس 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (urd)", () => {
		const samples = [
			"marqus kī injīl 1:1",
			"مرقُس کی انجیل 1:1",
			"مرقس کی انجیل 1:1",
			"Mark 1:1",
			"مرقس 1:1",
			"मरक़ुस 1:1",
			"Marqus 1:1",
			"मर 1:1",
			"مرقُس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (urd)", () => {
		assert.equal(p.parse("لُوقا کی انجیل 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("lūqā kī injīl 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("لوقا کی انجیل 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("لُوقا 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luke 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("لوقا 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("लूक़ा 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lúqá 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("लूका 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lūqā 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (urd)", () => {
		const samples = [
			"لُوقا کی انجیل 1:1",
			"lūqā kī injīl 1:1",
			"لوقا کی انجیل 1:1",
			"لُوقا 1:1",
			"Luke 1:1",
			"لوقا 1:1",
			"लूक़ा 1:1",
			"Lúqá 1:1",
			"लूका 1:1",
			"Lūqā 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (urd)", () => {
		assert.equal(p.parse("اوّل یوحنّا 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("اوّل. یوحنّا 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("۱ یوحنّا 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("۱. یوحنّا 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 یوحنّا 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. یوحنّا 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("اوّل-یُوحنّا 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("اوّل۔یوحنا 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("اوّل.-یُوحنّا 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("اوّل.۔یوحنا 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("۱-یُوحنّا 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("۱۔یوحنا 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("۱.-یُوحنّا 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("۱.۔یوحنا 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1-یُوحنّا 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1۔یوحنا 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1.-یُوحنّا 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1.۔یوحنا 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("yūḥannā kā pahlā ʿām ḫaṭ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("یُوحنّا کا پہلا عام خط 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("یوحنّا کا پہلا عام خط 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("یوحنا کا پہلا عام خط 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1John 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("اوّل یُوحنّا 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("اوّل. یُوحنّا 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("۱ یُوحنّا 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("۱. یُوحنّا 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 یُوحنّا 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. یُوحنّا 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("۱-یوحنا 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 यूहन्ना 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yúhanná 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 यूह 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yūhannā 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (urd)", () => {
		const samples = [
			"اوّل یوحنّا 1:1",
			"اوّل. یوحنّا 1:1",
			"۱ یوحنّا 1:1",
			"۱. یوحنّا 1:1",
			"1 یوحنّا 1:1",
			"1. یوحنّا 1:1",
			"اوّل-یُوحنّا 1:1",
			"اوّل۔یوحنا 1:1",
			"اوّل.-یُوحنّا 1:1",
			"اوّل.۔یوحنا 1:1",
			"۱-یُوحنّا 1:1",
			"۱۔یوحنا 1:1",
			"۱.-یُوحنّا 1:1",
			"۱.۔یوحنا 1:1",
			"1-یُوحنّا 1:1",
			"1۔یوحنا 1:1",
			"1.-یُوحنّا 1:1",
			"1.۔یوحنا 1:1",
			"yūḥannā kā pahlā ʿām ḫaṭ 1:1",
			"یُوحنّا کا پہلا عام خط 1:1",
			"یوحنّا کا پہلا عام خط 1:1",
			"یوحنا کا پہلا عام خط 1:1",
			"1John 1:1",
			"اوّل یُوحنّا 1:1",
			"اوّل. یُوحنّا 1:1",
			"۱ یُوحنّا 1:1",
			"۱. یُوحنّا 1:1",
			"1 یُوحنّا 1:1",
			"1. یُوحنّا 1:1",
			"۱-یوحنا 1:1",
			"1 यूहन्ना 1:1",
			"1 Yúhanná 1:1",
			"1 यूह 1:1",
			"1 Yūhannā 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (urd)", () => {
		assert.equal(p.parse("دوم یوحنّا 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("دوم. یوحنّا 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("۲ یوحنّا 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("۲. یوحنّا 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 یوحنّا 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. یوحنّا 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("دوم-یُوحنّا 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("دوم۔یوحنا 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("دوم.-یُوحنّا 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("دوم.۔یوحنا 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("۲-یُوحنّا 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("۲۔یوحنا 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("۲.-یُوحنّا 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("۲.۔یوحنا 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2-یُوحنّا 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2۔یوحنا 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2.-یُوحنّا 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2.۔یوحنا 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("yūḥannā kā dūsrā ʿām ḫaṭ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("یُوحنّا کا دوسرا عام خط 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("یوحنا کا دوسرا عام خط 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("یوحنّا کا دوسرا خط 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2John 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("دوم یُوحنّا 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("دوم. یُوحنّا 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("۲ یُوحنّا 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("۲. یُوحنّا 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 یُوحنّا 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. یُوحنّا 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("۲-یوحنا 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 यूहन्ना 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yúhanná 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 यूह 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yūhannā 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (urd)", () => {
		const samples = [
			"دوم یوحنّا 1:1",
			"دوم. یوحنّا 1:1",
			"۲ یوحنّا 1:1",
			"۲. یوحنّا 1:1",
			"2 یوحنّا 1:1",
			"2. یوحنّا 1:1",
			"دوم-یُوحنّا 1:1",
			"دوم۔یوحنا 1:1",
			"دوم.-یُوحنّا 1:1",
			"دوم.۔یوحنا 1:1",
			"۲-یُوحنّا 1:1",
			"۲۔یوحنا 1:1",
			"۲.-یُوحنّا 1:1",
			"۲.۔یوحنا 1:1",
			"2-یُوحنّا 1:1",
			"2۔یوحنا 1:1",
			"2.-یُوحنّا 1:1",
			"2.۔یوحنا 1:1",
			"yūḥannā kā dūsrā ʿām ḫaṭ 1:1",
			"یُوحنّا کا دوسرا عام خط 1:1",
			"یوحنا کا دوسرا عام خط 1:1",
			"یوحنّا کا دوسرا خط 1:1",
			"2John 1:1",
			"دوم یُوحنّا 1:1",
			"دوم. یُوحنّا 1:1",
			"۲ یُوحنّا 1:1",
			"۲. یُوحنّا 1:1",
			"2 یُوحنّا 1:1",
			"2. یُوحنّا 1:1",
			"۲-یوحنا 1:1",
			"2 यूहन्ना 1:1",
			"2 Yúhanná 1:1",
			"2 यूह 1:1",
			"2 Yūhannā 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (urd)", () => {
		assert.equal(p.parse("تیسرا یوحنّا 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("تیسرا. یوحنّا 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("۳ یوحنّا 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("۳. یوحنّا 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 یوحنّا 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. یوحنّا 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("تیسرا-یُوحنّا 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("تیسرا۔یوحنا 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("تیسرا.-یُوحنّا 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("تیسرا.۔یوحنا 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("۳-یُوحنّا 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("۳۔یوحنا 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("۳.-یُوحنّا 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("۳.۔یوحنا 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3-یُوحنّا 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3۔یوحنا 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3.-یُوحنّا 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3.۔یوحنا 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("yūḥannā kā tīsrā ʿām ḫaṭ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("یُوحنّا کا تیسرا عام خط 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("یوحنا کا تیسرا عام خط 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("یوحنّا کا تیسرا خط 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3John 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("تیسرا یُوحنّا 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("تیسرا. یُوحنّا 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("۳ یُوحنّا 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("۳. یُوحنّا 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 یُوحنّا 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. یُوحنّا 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("۳-یوحنا 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 यूहन्ना 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yúhanná 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 यूह 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3-Yūhannā 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (urd)", () => {
		const samples = [
			"تیسرا یوحنّا 1:1",
			"تیسرا. یوحنّا 1:1",
			"۳ یوحنّا 1:1",
			"۳. یوحنّا 1:1",
			"3 یوحنّا 1:1",
			"3. یوحنّا 1:1",
			"تیسرا-یُوحنّا 1:1",
			"تیسرا۔یوحنا 1:1",
			"تیسرا.-یُوحنّا 1:1",
			"تیسرا.۔یوحنا 1:1",
			"۳-یُوحنّا 1:1",
			"۳۔یوحنا 1:1",
			"۳.-یُوحنّا 1:1",
			"۳.۔یوحنا 1:1",
			"3-یُوحنّا 1:1",
			"3۔یوحنا 1:1",
			"3.-یُوحنّا 1:1",
			"3.۔یوحنا 1:1",
			"yūḥannā kā tīsrā ʿām ḫaṭ 1:1",
			"یُوحنّا کا تیسرا عام خط 1:1",
			"یوحنا کا تیسرا عام خط 1:1",
			"یوحنّا کا تیسرا خط 1:1",
			"3John 1:1",
			"تیسرا یُوحنّا 1:1",
			"تیسرا. یُوحنّا 1:1",
			"۳ یُوحنّا 1:1",
			"۳. یُوحنّا 1:1",
			"3 یُوحنّا 1:1",
			"3. یُوحنّا 1:1",
			"۳-یوحنا 1:1",
			"3 यूहन्ना 1:1",
			"3 Yúhanná 1:1",
			"3 यूह 1:1",
			"3-Yūhannā 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (urd)", () => {
		assert.equal(p.parse("यूहन्ना 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yúhanná 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yūhannā 1:1").osis(), "John.1.1");
		assert.equal(p.parse("yūḥannā kī injīl 1:1").osis(), "John.1.1");
		assert.equal(p.parse("یُوحنّا کی انجیل 1:1").osis(), "John.1.1");
		assert.equal(p.parse("یوحنا کی انجیل 1:1").osis(), "John.1.1");
		assert.equal(p.parse("یوحنا 1:1").osis(), "John.1.1");
		assert.equal(p.parse("John 1:1").osis(), "John.1.1");
		assert.equal(p.parse("یُوحنّا 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (urd)", () => {
		const samples = [
			"यूहन्ना 1:1",
			"Yúhanná 1:1",
			"Yūhannā 1:1",
			"yūḥannā kī injīl 1:1",
			"یُوحنّا کی انجیل 1:1",
			"یوحنا کی انجیل 1:1",
			"یوحنا 1:1",
			"John 1:1",
			"یُوحنّا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (urd)", () => {
		assert.equal(p.parse("rasūlōṅ ke aʿmāl 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("رسُولوں کے اعمال 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("رسولوں کے اعمال 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("یوحنا کے اعمال 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("اَعمال 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("رسولوں 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("اعمال 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Acts 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("आमाल 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Aʻmál 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("रसूलों 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Āmāl 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (urd)", () => {
		const samples = [
			"rasūlōṅ ke aʿmāl 1:1",
			"رسُولوں کے اعمال 1:1",
			"رسولوں کے اعمال 1:1",
			"یوحنا کے اعمال 1:1",
			"اَعمال 1:1",
			"رسولوں 1:1",
			"اعمال 1:1",
			"Acts 1:1",
			"आमाल 1:1",
			"Aʻmál 1:1",
			"रसूलों 1:1",
			"Āmāl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (urd)", () => {
		assert.equal(p.parse("رومیوں کے نام پولس رسول کا خط 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("rōmiyōṅ ke nām kā ḫaṭ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("رومیوں کے نام کا خط 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("رُومِیوں 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("رومیوں 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("रोमियों 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Romíoṉ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("रोमि 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Romiyoṅ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("رُومیوں 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (urd)", () => {
		const samples = [
			"رومیوں کے نام پولس رسول کا خط 1:1",
			"rōmiyōṅ ke nām kā ḫaṭ 1:1",
			"رومیوں کے نام کا خط 1:1",
			"رُومِیوں 1:1",
			"رومیوں 1:1",
			"Rom 1:1",
			"रोमियों 1:1",
			"Romíoṉ 1:1",
			"रोमि 1:1",
			"Romiyoṅ 1:1",
			"رُومیوں 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (urd)", () => {
		assert.equal(p.parse("اوّل کرنتھِیُوں 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("اوّل کُرنتھِیوں 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("اوّل. کرنتھِیُوں 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("اوّل. کُرنتھِیوں 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("۱ کرنتھِیُوں 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("۱ کُرنتھِیوں 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("۱. کرنتھِیُوں 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("۱. کُرنتھِیوں 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 کرنتھِیُوں 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 کُرنتھِیوں 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. کرنتھِیُوں 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. کُرنتھِیوں 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("اوّل-کُرِنتھِیوں 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("اوّل۔کرنتھیوں 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("اوّل.-کُرِنتھِیوں 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("اوّل.۔کرنتھیوں 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("۱-کُرِنتھِیوں 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("۱۔کرنتھیوں 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("۱.-کُرِنتھِیوں 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("۱.۔کرنتھیوں 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1-کُرِنتھِیوں 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1۔کرنتھیوں 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1.-کُرِنتھِیوں 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1.۔کرنتھیوں 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("کرنتھِیُوں کے نام پولس رسول کا پہلا خط 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("kurintʰiyōṅ ke nām kā pahlā ḫaṭ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("کُرِنتھِیوں کے نام کا پہلا خط 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("کرنتھیوں کے نام کا پہلا خط 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Cor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("۱-کُرِنتِھیوں 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 कुरिंथियों 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kurinthíoṉ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 कुरि 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kurinthiyoṅ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 कुरिन्थियों 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 کُرِنتھِیوں 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (urd)", () => {
		const samples = [
			"اوّل کرنتھِیُوں 1:1",
			"اوّل کُرنتھِیوں 1:1",
			"اوّل. کرنتھِیُوں 1:1",
			"اوّل. کُرنتھِیوں 1:1",
			"۱ کرنتھِیُوں 1:1",
			"۱ کُرنتھِیوں 1:1",
			"۱. کرنتھِیُوں 1:1",
			"۱. کُرنتھِیوں 1:1",
			"1 کرنتھِیُوں 1:1",
			"1 کُرنتھِیوں 1:1",
			"1. کرنتھِیُوں 1:1",
			"1. کُرنتھِیوں 1:1",
			"اوّل-کُرِنتھِیوں 1:1",
			"اوّل۔کرنتھیوں 1:1",
			"اوّل.-کُرِنتھِیوں 1:1",
			"اوّل.۔کرنتھیوں 1:1",
			"۱-کُرِنتھِیوں 1:1",
			"۱۔کرنتھیوں 1:1",
			"۱.-کُرِنتھِیوں 1:1",
			"۱.۔کرنتھیوں 1:1",
			"1-کُرِنتھِیوں 1:1",
			"1۔کرنتھیوں 1:1",
			"1.-کُرِنتھِیوں 1:1",
			"1.۔کرنتھیوں 1:1",
			"کرنتھِیُوں کے نام پولس رسول کا پہلا خط 1:1",
			"kurintʰiyōṅ ke nām kā pahlā ḫaṭ 1:1",
			"کُرِنتھِیوں کے نام کا پہلا خط 1:1",
			"کرنتھیوں کے نام کا پہلا خط 1:1",
			"1Cor 1:1",
			"۱-کُرِنتِھیوں 1:1",
			"1 कुरिंथियों 1:1",
			"1 Kurinthíoṉ 1:1",
			"1 कुरि 1:1",
			"1 Kurinthiyoṅ 1:1",
			"1 कुरिन्थियों 1:1",
			"1 کُرِنتھِیوں 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (urd)", () => {
		assert.equal(p.parse("دوم کرنتھِیُوں 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("دوم کُرنتھِیوں 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("دوم. کرنتھِیُوں 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("دوم. کُرنتھِیوں 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("۲ کرنتھِیُوں 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("۲ کُرنتھِیوں 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("۲. کرنتھِیُوں 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("۲. کُرنتھِیوں 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 کرنتھِیُوں 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 کُرنتھِیوں 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. کرنتھِیُوں 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. کُرنتھِیوں 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("دوم-کُرِنتھِیوں 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("دوم۔کرنتھیوں 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("دوم.-کُرِنتھِیوں 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("دوم.۔کرنتھیوں 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("۲-کُرِنتھِیوں 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("۲۔کرنتھیوں 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("۲.-کُرِنتھِیوں 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("۲.۔کرنتھیوں 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2-کُرِنتھِیوں 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2۔کرنتھیوں 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2.-کُرِنتھِیوں 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2.۔کرنتھیوں 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("دوم کرنتھیوں 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("دوم. کرنتھیوں 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("۲ کرنتھیوں 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("۲. کرنتھیوں 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 کرنتھیوں 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. کرنتھیوں 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("کرنتھِیُوں کے نام پولس رسول کا دوسرا خط 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("kurintʰiyōṅ ke nām kā dūsrā ḫaṭ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("کُرِنتھِیوں کے نام کا دوسرا خط 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("کرنتھیوں کے نام کا دوسرا خط 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Cor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("۲-کُرِنتِھیوں 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 कुरिंथियों 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kurinthíoṉ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 कुरि 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kurinthiyoṅ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 कुरिन्थियों 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 کُرِنتھِیوں 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (urd)", () => {
		const samples = [
			"دوم کرنتھِیُوں 1:1",
			"دوم کُرنتھِیوں 1:1",
			"دوم. کرنتھِیُوں 1:1",
			"دوم. کُرنتھِیوں 1:1",
			"۲ کرنتھِیُوں 1:1",
			"۲ کُرنتھِیوں 1:1",
			"۲. کرنتھِیُوں 1:1",
			"۲. کُرنتھِیوں 1:1",
			"2 کرنتھِیُوں 1:1",
			"2 کُرنتھِیوں 1:1",
			"2. کرنتھِیُوں 1:1",
			"2. کُرنتھِیوں 1:1",
			"دوم-کُرِنتھِیوں 1:1",
			"دوم۔کرنتھیوں 1:1",
			"دوم.-کُرِنتھِیوں 1:1",
			"دوم.۔کرنتھیوں 1:1",
			"۲-کُرِنتھِیوں 1:1",
			"۲۔کرنتھیوں 1:1",
			"۲.-کُرِنتھِیوں 1:1",
			"۲.۔کرنتھیوں 1:1",
			"2-کُرِنتھِیوں 1:1",
			"2۔کرنتھیوں 1:1",
			"2.-کُرِنتھِیوں 1:1",
			"2.۔کرنتھیوں 1:1",
			"دوم کرنتھیوں 1:1",
			"دوم. کرنتھیوں 1:1",
			"۲ کرنتھیوں 1:1",
			"۲. کرنتھیوں 1:1",
			"2 کرنتھیوں 1:1",
			"2. کرنتھیوں 1:1",
			"کرنتھِیُوں کے نام پولس رسول کا دوسرا خط 1:1",
			"kurintʰiyōṅ ke nām kā dūsrā ḫaṭ 1:1",
			"کُرِنتھِیوں کے نام کا دوسرا خط 1:1",
			"کرنتھیوں کے نام کا دوسرا خط 1:1",
			"2Cor 1:1",
			"۲-کُرِنتِھیوں 1:1",
			"2 कुरिंथियों 1:1",
			"2 Kurinthíoṉ 1:1",
			"2 कुरि 1:1",
			"2 Kurinthiyoṅ 1:1",
			"2 कुरिन्थियों 1:1",
			"2 کُرِنتھِیوں 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (urd)", () => {
		assert.equal(p.parse("گلتیوں کے نام پولُس رسول کا خط 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("galatiyōṅ ke nām kā ḫaṭ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("گلتِیوں کے نام کا خط 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("گلتیوں کے نام کا خط 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("گلتِیوں 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("گلتیوں 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("गलतियों 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Galatíoṉ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("गला 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Galatiyoṅ 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (urd)", () => {
		const samples = [
			"گلتیوں کے نام پولُس رسول کا خط 1:1",
			"galatiyōṅ ke nām kā ḫaṭ 1:1",
			"گلتِیوں کے نام کا خط 1:1",
			"گلتیوں کے نام کا خط 1:1",
			"گلتِیوں 1:1",
			"گلتیوں 1:1",
			"Gal 1:1",
			"गलतियों 1:1",
			"Galatíoṉ 1:1",
			"गला 1:1",
			"Galatiyoṅ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (urd)", () => {
		assert.equal(p.parse("افسیوں کے نام پو لس رسول کا خط 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ifisiyōṅ ke nām kā ḫaṭ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("اِفِسِیوں کے نام کا خط 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("افسیوں کے نام کا خط 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("اِفسِیوں 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("اِفسیوں 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("افسیوں 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Eph 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("اِفِسیوں 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("इफ़िसियों 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ifisíoṉ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("इफ़ि 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ifisiyoṅ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (urd)", () => {
		const samples = [
			"افسیوں کے نام پو لس رسول کا خط 1:1",
			"ifisiyōṅ ke nām kā ḫaṭ 1:1",
			"اِفِسِیوں کے نام کا خط 1:1",
			"افسیوں کے نام کا خط 1:1",
			"اِفسِیوں 1:1",
			"اِفسیوں 1:1",
			"افسیوں 1:1",
			"Eph 1:1",
			"اِفِسیوں 1:1",
			"इफ़िसियों 1:1",
			"Ifisíoṉ 1:1",
			"इफ़ि 1:1",
			"Ifisiyoṅ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (urd)", () => {
		assert.equal(p.parse("فِلِپّیُوں کے نام پو لس رسُول کا خط 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("filippiyōṅ ke nām kā ḫaṭ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("فِلِپِّیوں کے نام کا خط 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("فلپیوں کے نام کا خط 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("فِلِپّیُوں 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("فِلپّیوں 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("فلپیوں 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Phil 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("فِلِپّیوں 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("फ़िलिप्पियों 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filippíoṉ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("फ़िलि 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filippiyoṅ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("فِلِپیّوں 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (urd)", () => {
		const samples = [
			"فِلِپّیُوں کے نام پو لس رسُول کا خط 1:1",
			"filippiyōṅ ke nām kā ḫaṭ 1:1",
			"فِلِپِّیوں کے نام کا خط 1:1",
			"فلپیوں کے نام کا خط 1:1",
			"فِلِپّیُوں 1:1",
			"فِلپّیوں 1:1",
			"فلپیوں 1:1",
			"Phil 1:1",
			"فِلِپّیوں 1:1",
			"फ़िलिप्पियों 1:1",
			"Filippíoṉ 1:1",
			"फ़िलि 1:1",
			"Filippiyoṅ 1:1",
			"فِلِپیّوں 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (urd)", () => {
		assert.equal(p.parse("کُلِسّیوں کے نام پولُس رسُول کا خط 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("kulussiyōṅ ke nām kā ḫaṭ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("کُلُسِّیوں کے نام کا خط 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("کلسیوں کے نام کا خط 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("کُلِسّیوں 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("کُلسِیوں 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("کُلسّیوں 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("کلسیوں 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Col 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("کُلسِّیوں 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("कुलुस्सियों 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kulussíoṉ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("कुलु 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kulussiyoṅ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("کلُسّیِوں 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (urd)", () => {
		const samples = [
			"کُلِسّیوں کے نام پولُس رسُول کا خط 1:1",
			"kulussiyōṅ ke nām kā ḫaṭ 1:1",
			"کُلُسِّیوں کے نام کا خط 1:1",
			"کلسیوں کے نام کا خط 1:1",
			"کُلِسّیوں 1:1",
			"کُلسِیوں 1:1",
			"کُلسّیوں 1:1",
			"کلسیوں 1:1",
			"Col 1:1",
			"کُلسِّیوں 1:1",
			"कुलुस्सियों 1:1",
			"Kulussíoṉ 1:1",
			"कुलु 1:1",
			"Kulussiyoṅ 1:1",
			"کلُسّیِوں 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (urd)", () => {
		assert.equal(p.parse("اوّل تھِسلُنیکیوں 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("اوّل تھسّلنیکیوں 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("اوّل. تھِسلُنیکیوں 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("اوّل. تھسّلنیکیوں 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("۱ تھِسلُنیکیوں 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("۱ تھسّلنیکیوں 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("۱. تھِسلُنیکیوں 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("۱. تھسّلنیکیوں 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 تھِسلُنیکیوں 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 تھسّلنیکیوں 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. تھِسلُنیکیوں 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. تھسّلنیکیوں 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("اوّل-تھِسّلُنیکیوں 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("اوّل۔تھسلنیکیوں 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("اوّل.-تھِسّلُنیکیوں 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("اوّل.۔تھسلنیکیوں 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("۱-تھِسّلُنیکیوں 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("۱۔تھسلنیکیوں 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("۱.-تھِسّلُنیکیوں 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("۱.۔تھسلنیکیوں 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1-تھِسّلُنیکیوں 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1۔تھسلنیکیوں 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1.-تھِسّلُنیکیوں 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1.۔تھسلنیکیوں 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("تھسّلنیکیوں کے نام پولس رسول کا پہلا خط 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("tʰissalunīkiyōṅ ke nām kā pahlā ḫaṭ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("تھِسّلُنیکیوں کے نام کا پہلا خط 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("تھسلنیکیوں کے نام کا پہلا خط 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Thess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("۱-تِھسّلُنیکیوں 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 थिस्सलुनीकियों 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Thissaluníkíoṉ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 थिस्स 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Thissalunīkiyoṅ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 थिस्लुनीकियों 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 تھِسّلُنیِکیوں 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (urd)", () => {
		const samples = [
			"اوّل تھِسلُنیکیوں 1:1",
			"اوّل تھسّلنیکیوں 1:1",
			"اوّل. تھِسلُنیکیوں 1:1",
			"اوّل. تھسّلنیکیوں 1:1",
			"۱ تھِسلُنیکیوں 1:1",
			"۱ تھسّلنیکیوں 1:1",
			"۱. تھِسلُنیکیوں 1:1",
			"۱. تھسّلنیکیوں 1:1",
			"1 تھِسلُنیکیوں 1:1",
			"1 تھسّلنیکیوں 1:1",
			"1. تھِسلُنیکیوں 1:1",
			"1. تھسّلنیکیوں 1:1",
			"اوّل-تھِسّلُنیکیوں 1:1",
			"اوّل۔تھسلنیکیوں 1:1",
			"اوّل.-تھِسّلُنیکیوں 1:1",
			"اوّل.۔تھسلنیکیوں 1:1",
			"۱-تھِسّلُنیکیوں 1:1",
			"۱۔تھسلنیکیوں 1:1",
			"۱.-تھِسّلُنیکیوں 1:1",
			"۱.۔تھسلنیکیوں 1:1",
			"1-تھِسّلُنیکیوں 1:1",
			"1۔تھسلنیکیوں 1:1",
			"1.-تھِسّلُنیکیوں 1:1",
			"1.۔تھسلنیکیوں 1:1",
			"تھسّلنیکیوں کے نام پولس رسول کا پہلا خط 1:1",
			"tʰissalunīkiyōṅ ke nām kā pahlā ḫaṭ 1:1",
			"تھِسّلُنیکیوں کے نام کا پہلا خط 1:1",
			"تھسلنیکیوں کے نام کا پہلا خط 1:1",
			"1Thess 1:1",
			"۱-تِھسّلُنیکیوں 1:1",
			"1 थिस्सलुनीकियों 1:1",
			"1 Thissaluníkíoṉ 1:1",
			"1 थिस्स 1:1",
			"1 Thissalunīkiyoṅ 1:1",
			"1 थिस्लुनीकियों 1:1",
			"1 تھِسّلُنیِکیوں 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (urd)", () => {
		assert.equal(p.parse("دوم تھِسلُنیکیوں 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("دوم تھسّلنیکیوں 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("دوم. تھِسلُنیکیوں 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("دوم. تھسّلنیکیوں 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("۲ تھِسلُنیکیوں 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("۲ تھسّلنیکیوں 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("۲. تھِسلُنیکیوں 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("۲. تھسّلنیکیوں 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 تھِسلُنیکیوں 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 تھسّلنیکیوں 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. تھِسلُنیکیوں 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. تھسّلنیکیوں 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("دوم-تھِسّلُنیکیوں 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("دوم۔تھسلنیکیوں 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("دوم.-تھِسّلُنیکیوں 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("دوم.۔تھسلنیکیوں 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("۲-تھِسّلُنیکیوں 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("۲۔تھسلنیکیوں 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("۲.-تھِسّلُنیکیوں 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("۲.۔تھسلنیکیوں 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2-تھِسّلُنیکیوں 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2۔تھسلنیکیوں 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2.-تھِسّلُنیکیوں 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2.۔تھسلنیکیوں 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("دوم تھسلنیکوں 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("دوم. تھسلنیکوں 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("۲ تھسلنیکوں 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("۲. تھسلنیکوں 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 تھسلنیکوں 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. تھسلنیکوں 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("تھسلنیکوں کے نام پو لس رسول کادوسرا خط 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("tʰissalunīkiyōṅ ke nām kā dūsrā ḫaṭ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("تھِسّلُنیکیوں کے نام کا دوسرا خط 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("تھسلنیکیوں کے نام کا دوسرا خط 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Thess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("۲-تِھسّلُنیکیوں 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 थिस्सलुनीकियों 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Thissaluníkíoṉ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 थिस्स 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Thissalunīkiyoṅ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 थिस्लुनीकियों 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 تھِسّلُنیِکیوں 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (urd)", () => {
		const samples = [
			"دوم تھِسلُنیکیوں 1:1",
			"دوم تھسّلنیکیوں 1:1",
			"دوم. تھِسلُنیکیوں 1:1",
			"دوم. تھسّلنیکیوں 1:1",
			"۲ تھِسلُنیکیوں 1:1",
			"۲ تھسّلنیکیوں 1:1",
			"۲. تھِسلُنیکیوں 1:1",
			"۲. تھسّلنیکیوں 1:1",
			"2 تھِسلُنیکیوں 1:1",
			"2 تھسّلنیکیوں 1:1",
			"2. تھِسلُنیکیوں 1:1",
			"2. تھسّلنیکیوں 1:1",
			"دوم-تھِسّلُنیکیوں 1:1",
			"دوم۔تھسلنیکیوں 1:1",
			"دوم.-تھِسّلُنیکیوں 1:1",
			"دوم.۔تھسلنیکیوں 1:1",
			"۲-تھِسّلُنیکیوں 1:1",
			"۲۔تھسلنیکیوں 1:1",
			"۲.-تھِسّلُنیکیوں 1:1",
			"۲.۔تھسلنیکیوں 1:1",
			"2-تھِسّلُنیکیوں 1:1",
			"2۔تھسلنیکیوں 1:1",
			"2.-تھِسّلُنیکیوں 1:1",
			"2.۔تھسلنیکیوں 1:1",
			"دوم تھسلنیکوں 1:1",
			"دوم. تھسلنیکوں 1:1",
			"۲ تھسلنیکوں 1:1",
			"۲. تھسلنیکوں 1:1",
			"2 تھسلنیکوں 1:1",
			"2. تھسلنیکوں 1:1",
			"تھسلنیکوں کے نام پو لس رسول کادوسرا خط 1:1",
			"tʰissalunīkiyōṅ ke nām kā dūsrā ḫaṭ 1:1",
			"تھِسّلُنیکیوں کے نام کا دوسرا خط 1:1",
			"تھسلنیکیوں کے نام کا دوسرا خط 1:1",
			"2Thess 1:1",
			"۲-تِھسّلُنیکیوں 1:1",
			"2 थिस्सलुनीकियों 1:1",
			"2 Thissaluníkíoṉ 1:1",
			"2 थिस्स 1:1",
			"2 Thissalunīkiyoṅ 1:1",
			"2 थिस्लुनीकियों 1:1",
			"2 تھِسّلُنیِکیوں 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (urd)", () => {
		assert.equal(p.parse("اوّل تِیمُتھِیُس 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("اوّل تیمِتھُیس 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("اوّل. تِیمُتھِیُس 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("اوّل. تیمِتھُیس 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("۱ تِیمُتھِیُس 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("۱ تیمِتھُیس 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("۱. تِیمُتھِیُس 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("۱. تیمِتھُیس 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 تِیمُتھِیُس 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 تیمِتھُیس 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. تِیمُتھِیُس 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. تیمِتھُیس 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("اوّل-تِیمُتھِیُس 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("اوّل۔تیمتھیس 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("اوّل.-تِیمُتھِیُس 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("اوّل.۔تیمتھیس 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("۱-تِیمُتھِیُس 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("۱۔تیمتھیس 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("۱.-تِیمُتھِیُس 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("۱.۔تیمتھیس 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1-تِیمُتھِیُس 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1۔تیمتھیس 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1.-تِیمُتھِیُس 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1.۔تیمتھیس 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("تِیمُتھِیُس کے نام پولُس رسول کا پہلا خط 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("tīmutʰiyus ke nām kā pahlā ḫaṭ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("تِیمُتھِیُس کے نام کا پہلا خط 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("تیمتھیس کے نام کا پہلا خط 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("۱-تیمُتھیُس 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 तीमुथियुस 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tímuthiyus 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 तीमु 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tīmuthiyus 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 तिमुथियुस 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (urd)", () => {
		const samples = [
			"اوّل تِیمُتھِیُس 1:1",
			"اوّل تیمِتھُیس 1:1",
			"اوّل. تِیمُتھِیُس 1:1",
			"اوّل. تیمِتھُیس 1:1",
			"۱ تِیمُتھِیُس 1:1",
			"۱ تیمِتھُیس 1:1",
			"۱. تِیمُتھِیُس 1:1",
			"۱. تیمِتھُیس 1:1",
			"1 تِیمُتھِیُس 1:1",
			"1 تیمِتھُیس 1:1",
			"1. تِیمُتھِیُس 1:1",
			"1. تیمِتھُیس 1:1",
			"اوّل-تِیمُتھِیُس 1:1",
			"اوّل۔تیمتھیس 1:1",
			"اوّل.-تِیمُتھِیُس 1:1",
			"اوّل.۔تیمتھیس 1:1",
			"۱-تِیمُتھِیُس 1:1",
			"۱۔تیمتھیس 1:1",
			"۱.-تِیمُتھِیُس 1:1",
			"۱.۔تیمتھیس 1:1",
			"1-تِیمُتھِیُس 1:1",
			"1۔تیمتھیس 1:1",
			"1.-تِیمُتھِیُس 1:1",
			"1.۔تیمتھیس 1:1",
			"تِیمُتھِیُس کے نام پولُس رسول کا پہلا خط 1:1",
			"tīmutʰiyus ke nām kā pahlā ḫaṭ 1:1",
			"تِیمُتھِیُس کے نام کا پہلا خط 1:1",
			"تیمتھیس کے نام کا پہلا خط 1:1",
			"1Tim 1:1",
			"۱-تیمُتھیُس 1:1",
			"1 तीमुथियुस 1:1",
			"1 Tímuthiyus 1:1",
			"1 तीमु 1:1",
			"1 Tīmuthiyus 1:1",
			"1 तिमुथियुस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (urd)", () => {
		assert.equal(p.parse("دوم تِیمُتھِیُس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("دوم تیمِتھُیس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("دوم. تِیمُتھِیُس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("دوم. تیمِتھُیس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("۲ تِیمُتھِیُس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("۲ تیمِتھُیس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("۲. تِیمُتھِیُس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("۲. تیمِتھُیس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 تِیمُتھِیُس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 تیمِتھُیس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. تِیمُتھِیُس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. تیمِتھُیس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("دوم-تِیمُتھِیُس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("دوم۔تیمتھیس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("دوم.-تِیمُتھِیُس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("دوم.۔تیمتھیس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("۲-تِیمُتھِیُس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("۲۔تیمتھیس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("۲.-تِیمُتھِیُس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("۲.۔تیمتھیس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2-تِیمُتھِیُس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2۔تیمتھیس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2.-تِیمُتھِیُس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2.۔تیمتھیس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("دوم تیِمُتھِیُس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("دوم. تیِمُتھِیُس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("۲ تیِمُتھِیُس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("۲. تیِمُتھِیُس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 تیِمُتھِیُس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. تیِمُتھِیُس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("تیِمُتھِیُس کے نام پولس رسول کا دوسرا خط 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("tīmutʰiyus ke nām kā dūsrā ḫaṭ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("تِیمُتھِیُس کے نام کا دوسرا خط 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("تیمتھیس کے نام کا دوسرا خط 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("۲-تیمُتھیُس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 तीमुथियुस 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tímuthiyus 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 तीमु 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tīmuthiyus 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 तिमुथियुस 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (urd)", () => {
		const samples = [
			"دوم تِیمُتھِیُس 1:1",
			"دوم تیمِتھُیس 1:1",
			"دوم. تِیمُتھِیُس 1:1",
			"دوم. تیمِتھُیس 1:1",
			"۲ تِیمُتھِیُس 1:1",
			"۲ تیمِتھُیس 1:1",
			"۲. تِیمُتھِیُس 1:1",
			"۲. تیمِتھُیس 1:1",
			"2 تِیمُتھِیُس 1:1",
			"2 تیمِتھُیس 1:1",
			"2. تِیمُتھِیُس 1:1",
			"2. تیمِتھُیس 1:1",
			"دوم-تِیمُتھِیُس 1:1",
			"دوم۔تیمتھیس 1:1",
			"دوم.-تِیمُتھِیُس 1:1",
			"دوم.۔تیمتھیس 1:1",
			"۲-تِیمُتھِیُس 1:1",
			"۲۔تیمتھیس 1:1",
			"۲.-تِیمُتھِیُس 1:1",
			"۲.۔تیمتھیس 1:1",
			"2-تِیمُتھِیُس 1:1",
			"2۔تیمتھیس 1:1",
			"2.-تِیمُتھِیُس 1:1",
			"2.۔تیمتھیس 1:1",
			"دوم تیِمُتھِیُس 1:1",
			"دوم. تیِمُتھِیُس 1:1",
			"۲ تیِمُتھِیُس 1:1",
			"۲. تیِمُتھِیُس 1:1",
			"2 تیِمُتھِیُس 1:1",
			"2. تیِمُتھِیُس 1:1",
			"تیِمُتھِیُس کے نام پولس رسول کا دوسرا خط 1:1",
			"tīmutʰiyus ke nām kā dūsrā ḫaṭ 1:1",
			"تِیمُتھِیُس کے نام کا دوسرا خط 1:1",
			"تیمتھیس کے نام کا دوسرا خط 1:1",
			"2Tim 1:1",
			"۲-تیمُتھیُس 1:1",
			"2 तीमुथियुस 1:1",
			"2 Tímuthiyus 1:1",
			"2 तीमु 1:1",
			"2 Tīmuthiyus 1:1",
			"2 तिमुथियुस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (urd)", () => {
		assert.equal(p.parse("طِطُس کے نام پولس رسُول کا خط 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("ṭiṭus ke nām kā ḫaṭ 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("طِطُس کے نام کا خط 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("ططس کے نام کا خط 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Titus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("طِطُس 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("ططس 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("तितुस 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("तितु 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (urd)", () => {
		const samples = [
			"طِطُس کے نام پولس رسُول کا خط 1:1",
			"ṭiṭus ke nām kā ḫaṭ 1:1",
			"طِطُس کے نام کا خط 1:1",
			"ططس کے نام کا خط 1:1",
			"Titus 1:1",
			"طِطُس 1:1",
			"ططس 1:1",
			"तितुस 1:1",
			"तितु 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (urd)", () => {
		assert.equal(p.parse("فلیمون کے نام پولس رسُول کا خط 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("filēmōn ke nām kā ḫaṭ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("فِلیمون کے نام کا خط 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("فلیمون کے نام کا خط 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("فِلیمون 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("فلیمون 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Phlm 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("फ़िलेमोन 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filem 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("फ़िले 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filemon 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (urd)", () => {
		const samples = [
			"فلیمون کے نام پولس رسُول کا خط 1:1",
			"filēmōn ke nām kā ḫaṭ 1:1",
			"فِلیمون کے نام کا خط 1:1",
			"فلیمون کے نام کا خط 1:1",
			"فِلیمون 1:1",
			"فلیمون 1:1",
			"Phlm 1:1",
			"फ़िलेमोन 1:1",
			"Filem 1:1",
			"फ़िले 1:1",
			"Filemon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (urd)", () => {
		assert.equal(p.parse("عبرانیوں کے نام پولس رسول کا خط 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ʿibrāniyōṅ ke nām kā ḫaṭ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("عِبرانیوں کے نام کا خط 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("عبرانیوں کے نام کا خط 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("عِبرانیوں 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("عبرانیوں 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("इबरानियों 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ʻIbrá Níoṉ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("इब्रा 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ibrāniyoṅ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("इब्रानियों 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (urd)", () => {
		const samples = [
			"عبرانیوں کے نام پولس رسول کا خط 1:1",
			"ʿibrāniyōṅ ke nām kā ḫaṭ 1:1",
			"عِبرانیوں کے نام کا خط 1:1",
			"عبرانیوں کے نام کا خط 1:1",
			"عِبرانیوں 1:1",
			"عبرانیوں 1:1",
			"Heb 1:1",
			"इबरानियों 1:1",
			"ʻIbrá Níoṉ 1:1",
			"इब्रा 1:1",
			"Ibrāniyoṅ 1:1",
			"इब्रानियों 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (urd)", () => {
		assert.equal(p.parse("yaʿqūb kā ʿām ḫaṭ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("یعقوب کا عا م خط 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("یعقُوب کا عام خط 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("یعقوب کا عام خط 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("یعقُوب 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("يعقوب 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("یعقوب 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jas 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("याक़ूब 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yaʻqúb 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("या'क़ूब 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yāqūb 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (urd)", () => {
		const samples = [
			"yaʿqūb kā ʿām ḫaṭ 1:1",
			"یعقوب کا عا م خط 1:1",
			"یعقُوب کا عام خط 1:1",
			"یعقوب کا عام خط 1:1",
			"یعقُوب 1:1",
			"يعقوب 1:1",
			"یعقوب 1:1",
			"Jas 1:1",
			"याक़ूब 1:1",
			"Yaʻqúb 1:1",
			"या'क़ूब 1:1",
			"Yāqūb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (urd)", () => {
		assert.equal(p.parse("اوّل پطر س 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("اوّل پطرس 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("اوّل. پطر س 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("اوّل. پطرس 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("۱ پطر س 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("۱ پطرس 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("۱. پطر س 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("۱. پطرس 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 پطر س 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 پطرس 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. پطر س 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. پطرس 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("اوّل-پطرس 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("اوّل۔پطرس 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("اوّل.-پطرس 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("اوّل.۔پطرس 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("۱-پطرس 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("۱۔پطرس 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("۱.-پطرس 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("۱.۔پطرس 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1-پطرس 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1۔پطرس 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1.-پطرس 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1.۔پطرس 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("paṭras kā pahlā ʿām ḫaṭ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("پطر س کاپہلا عا م خط 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("پطرس کا پہلا عام خط 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("۱-پطرؔس 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 पतरस 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Patras 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 पत 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (urd)", () => {
		const samples = [
			"اوّل پطر س 1:1",
			"اوّل پطرس 1:1",
			"اوّل. پطر س 1:1",
			"اوّل. پطرس 1:1",
			"۱ پطر س 1:1",
			"۱ پطرس 1:1",
			"۱. پطر س 1:1",
			"۱. پطرس 1:1",
			"1 پطر س 1:1",
			"1 پطرس 1:1",
			"1. پطر س 1:1",
			"1. پطرس 1:1",
			"اوّل-پطرس 1:1",
			"اوّل۔پطرس 1:1",
			"اوّل.-پطرس 1:1",
			"اوّل.۔پطرس 1:1",
			"۱-پطرس 1:1",
			"۱۔پطرس 1:1",
			"۱.-پطرس 1:1",
			"۱.۔پطرس 1:1",
			"1-پطرس 1:1",
			"1۔پطرس 1:1",
			"1.-پطرس 1:1",
			"1.۔پطرس 1:1",
			"paṭras kā pahlā ʿām ḫaṭ 1:1",
			"پطر س کاپہلا عا م خط 1:1",
			"پطرس کا پہلا عام خط 1:1",
			"1Pet 1:1",
			"۱-پطرؔس 1:1",
			"1 पतरस 1:1",
			"1 Patras 1:1",
			"1 पत 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (urd)", () => {
		assert.equal(p.parse("دوم پطر س 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("دوم پطرس 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("دوم. پطر س 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("دوم. پطرس 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("۲ پطر س 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("۲ پطرس 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("۲. پطر س 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("۲. پطرس 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 پطر س 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 پطرس 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. پطر س 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. پطرس 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("دوم-پطرس 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("دوم۔پطرس 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("دوم.-پطرس 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("دوم.۔پطرس 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("۲-پطرس 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("۲۔پطرس 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("۲.-پطرس 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("۲.۔پطرس 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2-پطرس 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2۔پطرس 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2.-پطرس 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2.۔پطرس 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("paṭras kā dūsrā ʿām ḫaṭ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("پطرس کا دوسرا عام خط 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("۲-پطرؔس 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 पतरस 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Patras 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 पत 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (urd)", () => {
		const samples = [
			"دوم پطر س 1:1",
			"دوم پطرس 1:1",
			"دوم. پطر س 1:1",
			"دوم. پطرس 1:1",
			"۲ پطر س 1:1",
			"۲ پطرس 1:1",
			"۲. پطر س 1:1",
			"۲. پطرس 1:1",
			"2 پطر س 1:1",
			"2 پطرس 1:1",
			"2. پطر س 1:1",
			"2. پطرس 1:1",
			"دوم-پطرس 1:1",
			"دوم۔پطرس 1:1",
			"دوم.-پطرس 1:1",
			"دوم.۔پطرس 1:1",
			"۲-پطرس 1:1",
			"۲۔پطرس 1:1",
			"۲.-پطرس 1:1",
			"۲.۔پطرس 1:1",
			"2-پطرس 1:1",
			"2۔پطرس 1:1",
			"2.-پطرس 1:1",
			"2.۔پطرس 1:1",
			"paṭras kā dūsrā ʿām ḫaṭ 1:1",
			"پطرس کا دوسرا عام خط 1:1",
			"2Pet 1:1",
			"۲-پطرؔس 1:1",
			"2 पतरस 1:1",
			"2 Patras 1:1",
			"2 पत 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (urd)", () => {
		assert.equal(p.parse("yahūdāh kā ʿām ḫaṭ 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("یہُوداہ کا عام خط 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("یہوداہ کا عام خط 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("یہُوداہ 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("یہوداہ 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jude 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("यहूदाह 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yahudáh 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("यहू 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yahūdāh 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("یہُوداہؔ 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (urd)", () => {
		const samples = [
			"yahūdāh kā ʿām ḫaṭ 1:1",
			"یہُوداہ کا عام خط 1:1",
			"یہوداہ کا عام خط 1:1",
			"یہُوداہ 1:1",
			"یہوداہ 1:1",
			"Jude 1:1",
			"यहूदाह 1:1",
			"Yahudáh 1:1",
			"यहू 1:1",
			"Yahūdāh 1:1",
			"یہُوداہؔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (urd)", () => {
		assert.equal(p.parse("Tob 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (urd)", () => {
		const samples = [
			"Tob 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (urd)", () => {
		assert.equal(p.parse("Jdt 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (urd)", () => {
		const samples = [
			"Jdt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (urd)", () => {
		assert.equal(p.parse("Bar 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (urd)", () => {
		const samples = [
			"Bar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sus (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sus (urd)", () => {
		assert.equal(p.parse("Sus 1:1").osis(), "Sus.1.1");
	});
	it("should report the position of the whole reference: Sus (urd)", () => {
		const samples = [
			"Sus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (urd)", () => {
		assert.equal(p.parse("2Macc 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (urd)", () => {
		const samples = [
			"2Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3Macc (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3Macc (urd)", () => {
		assert.equal(p.parse("3Macc 1:1").osis(), "3Macc.1.1");
	});
	it("should report the position of the whole reference: 3Macc (urd)", () => {
		const samples = [
			"3Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 4Macc (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 4Macc (urd)", () => {
		assert.equal(p.parse("4Macc 1:1").osis(), "4Macc.1.1");
	});
	it("should report the position of the whole reference: 4Macc (urd)", () => {
		const samples = [
			"4Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (urd)", () => {
		assert.equal(p.parse("1Macc 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (urd)", () => {
		const samples = [
			"1Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (urd)", () => {
		assert.equal(p.parse("Titus 1:1 تا 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Matt 1تا2").osis(), "Matt.1-Matt.2");
		assert.equal(p.parse("Phlm 2 تا 3").osis(), "Phlm.1.2-Phlm.1.3");
	});
});
describe("Parser helper should handle chapters (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (urd)", () => {
		assert.equal(p.parse("Titus 1:1, باب 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 باب 6").osis(), "Matt.3.4,Matt.6");
		assert.equal(p.parse("Titus 1:1, ابواب 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 ابواب 6").osis(), "Matt.3.4,Matt.6");
	});
});
describe("Parser helper should handle verses (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle verses (urd)", () => {
		assert.equal(p.parse("Exod 1:1 آیت 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm آیت 6").osis(), "Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 آیات 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm آیات 6").osis(), "Phlm.1.6");
	});
});
describe("Parser helper should handle 'and' (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'and' (urd)", () => {
		assert.equal(p.parse("Exod 1:1 ، 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 ، 6").osis(), "Phlm.1.2,Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 ؛ 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 ؛ 6").osis(), "Phlm.1.2,Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 ۔ 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 ۔ 6").osis(), "Phlm.1.2,Phlm.1.6");
	});
});
describe("Parser helper should handle titles (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle titles (urd)", () => {
		assert.equal(p.parse("Ps 3 title, 4:2, 5:title").osis(), "Ps.3.1,Ps.4.2,Ps.5.1");
	});
});
describe("Parser helper should handle 'ff' (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'ff' (urd)", () => {
		assert.equal(p.parse("Rev 3ff, 4:2ff").osis(), "Rev.3-Rev.22,Rev.4.2-Rev.4.11");
	});
});
describe("Parser helper should handle translations (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle translations (urd)", () => {
		assert.deepEqual(p.parse("Lev 1 (ERV)").osis_and_translations(), [["Lev.1","ERV"]]);
	});
});
describe("Parser helper should handle book ranges (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (urd)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("اوّل یوحنّا تا تیسرا یوحنّا").osis(), "1John.1-3John.1");
	});
});
describe("Parser helper should handle boundaries (urd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle boundaries (urd)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("—Matt—").osis(), "Matt.1-Matt.28");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("“Matt 1:1”").osis(), "Matt.1.1");
	});
});
