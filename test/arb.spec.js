import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/arb.js";

describe("Localized book Gen (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (arb)", () => {
		assert.equal(p.parse("قصص الأنبياء - التّكوين 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("قصص الأنبياء - التكوين 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("اَلتَّكْوِينُ 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("التكوين 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("تكوين 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("تك 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (arb)", () => {
		const samples = [
			"قصص الأنبياء - التّكوين 1:1",
			"قصص الأنبياء - التكوين 1:1",
			"اَلتَّكْوِينُ 1:1",
			"التكوين 1:1",
			"تكوين 1:1",
			"تك 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (arb)", () => {
		assert.equal(p.parse("قصّة النّبيّ موسى - الخروج 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("اَلْخُرُوجُ 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("سفر الخروج 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("الخروج 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("خرُوج 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("خروج 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("خر 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (arb)", () => {
		const samples = [
			"قصّة النّبيّ موسى - الخروج 1:1",
			"اَلْخُرُوجُ 1:1",
			"سفر الخروج 1:1",
			"الخروج 1:1",
			"خرُوج 1:1",
			"خروج 1:1",
			"خر 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (arb)", () => {
		assert.equal(p.parse("قصّة النبيّ موسى – من اللاويين 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("اَللَّاوِيِّينَ 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("سفر اللاويـين 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("اللاويين 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("لَاويّين 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("الأحبار 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("لا 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (arb)", () => {
		const samples = [
			"قصّة النبيّ موسى – من اللاويين 1:1",
			"اَللَّاوِيِّينَ 1:1",
			"سفر اللاويـين 1:1",
			"اللاويين 1:1",
			"لَاويّين 1:1",
			"الأحبار 1:1",
			"لا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (arb)", () => {
		assert.equal(p.parse("قصّة النبي موسى - من العدد 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("اَلْعَدَد 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("سفر العدد 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("العدد 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("عَدَد 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("عد 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (arb)", () => {
		const samples = [
			"قصّة النبي موسى - من العدد 1:1",
			"اَلْعَدَد 1:1",
			"سفر العدد 1:1",
			"العدد 1:1",
			"عَدَد 1:1",
			"عد 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (arb)", () => {
		assert.equal(p.parse("يشوع بن سيراخ 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("سي 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (arb)", () => {
		const samples = [
			"يشوع بن سيراخ 1:1",
			"سي 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (arb)", () => {
		assert.equal(p.parse("الحكمة 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("حك 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (arb)", () => {
		const samples = [
			"الحكمة 1:1",
			"حك 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (arb)", () => {
		assert.equal(p.parse("من مراثي النّبيّ إرميا 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("مَرَاثِي إِرْمِيَا 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("سفر مراثي ارميا 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("مَرَاثِي إرْمِي 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("من مراثي إرميا 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("مراثي إرميا 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("المراثي 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("مرا 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (arb)", () => {
		const samples = [
			"من مراثي النّبيّ إرميا 1:1",
			"مَرَاثِي إِرْمِيَا 1:1",
			"سفر مراثي ارميا 1:1",
			"مَرَاثِي إرْمِي 1:1",
			"من مراثي إرميا 1:1",
			"مراثي إرميا 1:1",
			"المراثي 1:1",
			"مرا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book EpJer (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: EpJer (arb)", () => {
		assert.equal(p.parse("رسالة إرميا 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("إر (يو) 1:1").osis(), "EpJer.1.1");
	});
	it("should report the position of the whole reference: EpJer (arb)", () => {
		const samples = [
			"رسالة إرميا 1:1",
			"إر (يو) 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (arb)", () => {
		assert.equal(p.parse("رُؤْيا القِدِّيس يُوحَنَّا اللاهوتي 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("رُؤْيَا يُوحَنَّا 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Rou2ya You7anna 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("رؤيا يوحَنّا 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("رؤيا يوحنّا 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("كتاب الرؤيا 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("رؤيا يوحنا 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("الرؤيا 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("رُؤيَا 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("رؤ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (arb)", () => {
		const samples = [
			"رُؤْيا القِدِّيس يُوحَنَّا اللاهوتي 1:1",
			"رُؤْيَا يُوحَنَّا 1:1",
			"Rou2ya You7anna 1:1",
			"رؤيا يوحَنّا 1:1",
			"رؤيا يوحنّا 1:1",
			"كتاب الرؤيا 1:1",
			"رؤيا يوحنا 1:1",
			"الرؤيا 1:1",
			"رُؤيَا 1:1",
			"رؤ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (arb)", () => {
		assert.equal(p.parse("قصّة النبي موسى – من التثنية 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("تثنية الاشتراع 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("اَلتَّثْنِيَة 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("سفر التـثنية 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("تَثْنِيَة 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("التثنية 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("تث 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (arb)", () => {
		const samples = [
			"قصّة النبي موسى – من التثنية 1:1",
			"تثنية الاشتراع 1:1",
			"اَلتَّثْنِيَة 1:1",
			"سفر التـثنية 1:1",
			"تَثْنِيَة 1:1",
			"التثنية 1:1",
			"تث 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (arb)", () => {
		assert.equal(p.parse("يشوع بن نون 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("سفر يشوع 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("يَشُوع 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("يشوع 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("يوشع 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("يش 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (arb)", () => {
		const samples = [
			"يشوع بن نون 1:1",
			"سفر يشوع 1:1",
			"يَشُوع 1:1",
			"يشوع 1:1",
			"يوشع 1:1",
			"يش 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (arb)", () => {
		assert.equal(p.parse("اَلْقُضَاة 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("سفر القضاة 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("القضاة 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("قُضَاة 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("قض 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (arb)", () => {
		const samples = [
			"اَلْقُضَاة 1:1",
			"سفر القضاة 1:1",
			"القضاة 1:1",
			"قُضَاة 1:1",
			"قض 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (arb)", () => {
		assert.equal(p.parse("قصّة راعوث المؤمنة 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("سفر راعوث 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("رَاعُوث 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("راعوت 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("راعوث 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("را 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (arb)", () => {
		const samples = [
			"قصّة راعوث المؤمنة 1:1",
			"سفر راعوث 1:1",
			"رَاعُوث 1:1",
			"راعوت 1:1",
			"راعوث 1:1",
			"را 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (arb)", () => {
		assert.equal(p.parse("من الوحي إلى أشعيا 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("إِشَعْيَاءَ 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("إشَعْيَاء 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("سفر إشعيا 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("إشعياء 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("أشعيا 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("إشعيا 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("إش 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("اش 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (arb)", () => {
		const samples = [
			"من الوحي إلى أشعيا 1:1",
			"إِشَعْيَاءَ 1:1",
			"إشَعْيَاء 1:1",
			"سفر إشعيا 1:1",
			"إشعياء 1:1",
			"أشعيا 1:1",
			"إشعيا 1:1",
			"إش 1:1",
			"اش 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (arb)", () => {
		assert.equal(p.parse("صَمُوئِيلَ ٱلْأَوَّلُ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("قصّة صموئيل وداود 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("سفر صموئيل الأول 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("صموئيل الأوّل 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("صموئيل الأول 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1صمويل 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1صم 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 صَمُوئِيل 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 صَمُوئيل 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 صموئيل 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 صم 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. صَمُوئِيل 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. صَمُوئيل 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. صموئيل 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. صم 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("الأولى صَمُوئِيل 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("الأولى صَمُوئيل 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("الأولى صموئيل 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("الأولى صم 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("الأولى. صَمُوئِيل 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("الأولى. صَمُوئيل 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("الأولى. صموئيل 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("الأولى. صم 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (arb)", () => {
		const samples = [
			"صَمُوئِيلَ ٱلْأَوَّلُ 1:1",
			"قصّة صموئيل وداود 1:1",
			"سفر صموئيل الأول 1:1",
			"صموئيل الأوّل 1:1",
			"صموئيل الأول 1:1",
			"1صمويل 1:1",
			"1صم 1:1",
			"1 صَمُوئِيل 1:1",
			"1 صَمُوئيل 1:1",
			"1 صموئيل 1:1",
			"1 صم 1:1",
			"1. صَمُوئِيل 1:1",
			"1. صَمُوئيل 1:1",
			"1. صموئيل 1:1",
			"1. صم 1:1",
			"الأولى صَمُوئِيل 1:1",
			"الأولى صَمُوئيل 1:1",
			"الأولى صموئيل 1:1",
			"الأولى صم 1:1",
			"الأولى. صَمُوئِيل 1:1",
			"الأولى. صَمُوئيل 1:1",
			"الأولى. صموئيل 1:1",
			"الأولى. صم 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (arb)", () => {
		assert.equal(p.parse("صَمُوئِيلَ ٱلثَّانِي 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("سفر صموئيل الثاني 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("صموئيل الثاني 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2صمويل 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2صم 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 صَمُوئِيل 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 صَمُوئيل 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 صموئيل 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 صم 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. صَمُوئِيل 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. صَمُوئيل 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. صموئيل 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. صم 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("الثانية صَمُوئِيل 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("الثانية صَمُوئيل 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("الثانية صموئيل 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("الثانية صم 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("الثانية. صَمُوئِيل 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("الثانية. صَمُوئيل 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("الثانية. صموئيل 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("الثانية. صم 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("من قصّة النبيّ داود (2 صموئيل) 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (arb)", () => {
		const samples = [
			"صَمُوئِيلَ ٱلثَّانِي 1:1",
			"سفر صموئيل الثاني 1:1",
			"صموئيل الثاني 1:1",
			"2صمويل 1:1",
			"2صم 1:1",
			"2 صَمُوئِيل 1:1",
			"2 صَمُوئيل 1:1",
			"2 صموئيل 1:1",
			"2 صم 1:1",
			"2. صَمُوئِيل 1:1",
			"2. صَمُوئيل 1:1",
			"2. صموئيل 1:1",
			"2. صم 1:1",
			"الثانية صَمُوئِيل 1:1",
			"الثانية صَمُوئيل 1:1",
			"الثانية صموئيل 1:1",
			"الثانية صم 1:1",
			"الثانية. صَمُوئِيل 1:1",
			"الثانية. صَمُوئيل 1:1",
			"الثانية. صموئيل 1:1",
			"الثانية. صم 1:1",
			"من قصّة النبيّ داود (2 صموئيل) 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (arb)", () => {
		assert.equal(p.parse("قصص سليمان وإلياس واليسع 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("اَلْمُلُوكِ ٱلْأَوَّلُ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("سفر الملوك الأول 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("الملوك الأوّل 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("ملوك الأول 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1ملوك 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1مل 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 مُلُوك 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 ملوك 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 مل 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. مُلُوك 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. ملوك 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. مل 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("الأولى مُلُوك 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("الأولى ملوك 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("الأولى مل 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("الأولى. مُلُوك 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("الأولى. ملوك 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("الأولى. مل 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (arb)", () => {
		const samples = [
			"قصص سليمان وإلياس واليسع 1:1",
			"اَلْمُلُوكِ ٱلْأَوَّلُ 1:1",
			"سفر الملوك الأول 1:1",
			"الملوك الأوّل 1:1",
			"ملوك الأول 1:1",
			"1ملوك 1:1",
			"1مل 1:1",
			"1 مُلُوك 1:1",
			"1 ملوك 1:1",
			"1 مل 1:1",
			"1. مُلُوك 1:1",
			"1. ملوك 1:1",
			"1. مل 1:1",
			"الأولى مُلُوك 1:1",
			"الأولى ملوك 1:1",
			"الأولى مل 1:1",
			"الأولى. مُلُوك 1:1",
			"الأولى. ملوك 1:1",
			"الأولى. مل 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (arb)", () => {
		assert.equal(p.parse("اَلْمُلُوكِ ٱلثَّانِي 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("من قصّة إلياس واليسع 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("سفر الملوك الثاني 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("الملوك الثاني 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("ملوك الثاني 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2ملوك 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2مل 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 مُلُوك 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 ملوك 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 مل 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. مُلُوك 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. ملوك 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. مل 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("الثانية مُلُوك 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("الثانية ملوك 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("الثانية مل 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("الثانية. مُلُوك 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("الثانية. ملوك 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("الثانية. مل 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (arb)", () => {
		const samples = [
			"اَلْمُلُوكِ ٱلثَّانِي 1:1",
			"من قصّة إلياس واليسع 1:1",
			"سفر الملوك الثاني 1:1",
			"الملوك الثاني 1:1",
			"ملوك الثاني 1:1",
			"2ملوك 1:1",
			"2مل 1:1",
			"2 مُلُوك 1:1",
			"2 ملوك 1:1",
			"2 مل 1:1",
			"2. مُلُوك 1:1",
			"2. ملوك 1:1",
			"2. مل 1:1",
			"الثانية مُلُوك 1:1",
			"الثانية ملوك 1:1",
			"الثانية مل 1:1",
			"الثانية. مُلُوك 1:1",
			"الثانية. ملوك 1:1",
			"الثانية. مل 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (arb)", () => {
		assert.equal(p.parse("سفر أخبار الأيام الأول 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("أَخْبَارِ ٱلْأَوَّلُ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("أخبار الأيام الأول 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("الأخبار الأوّل 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1أخبار 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1أخ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 أخْبَار 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 أخبار 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 أخ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. أخْبَار 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. أخبار 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. أخ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("الأولى أخْبَار 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("الأولى أخبار 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("الأولى أخ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("الأولى. أخْبَار 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("الأولى. أخبار 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("الأولى. أخ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("من قصّة النبيّ داود (1 أخبار) 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (arb)", () => {
		const samples = [
			"سفر أخبار الأيام الأول 1:1",
			"أَخْبَارِ ٱلْأَوَّلُ 1:1",
			"أخبار الأيام الأول 1:1",
			"الأخبار الأوّل 1:1",
			"1أخبار 1:1",
			"1أخ 1:1",
			"1 أخْبَار 1:1",
			"1 أخبار 1:1",
			"1 أخ 1:1",
			"1. أخْبَار 1:1",
			"1. أخبار 1:1",
			"1. أخ 1:1",
			"الأولى أخْبَار 1:1",
			"الأولى أخبار 1:1",
			"الأولى أخ 1:1",
			"الأولى. أخْبَار 1:1",
			"الأولى. أخبار 1:1",
			"الأولى. أخ 1:1",
			"من قصّة النبيّ داود (1 أخبار) 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (arb)", () => {
		assert.equal(p.parse("سفر أخبار الأيام الثاني 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("من قصّة النبيّ سليمان 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("أَخْبَارِ ٱلثَّانِي 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("أخبار الأيام الثاني 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("الأخبار الثاني 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2أخبار 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2أخ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 أخْبَار 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 أخبار 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 أخ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. أخْبَار 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. أخبار 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. أخ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("الثانية أخْبَار 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("الثانية أخبار 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("الثانية أخ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("الثانية. أخْبَار 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("الثانية. أخبار 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("الثانية. أخ 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (arb)", () => {
		const samples = [
			"سفر أخبار الأيام الثاني 1:1",
			"من قصّة النبيّ سليمان 1:1",
			"أَخْبَارِ ٱلثَّانِي 1:1",
			"أخبار الأيام الثاني 1:1",
			"الأخبار الثاني 1:1",
			"2أخبار 1:1",
			"2أخ 1:1",
			"2 أخْبَار 1:1",
			"2 أخبار 1:1",
			"2 أخ 1:1",
			"2. أخْبَار 1:1",
			"2. أخبار 1:1",
			"2. أخ 1:1",
			"الثانية أخْبَار 1:1",
			"الثانية أخبار 1:1",
			"الثانية أخ 1:1",
			"الثانية. أخْبَار 1:1",
			"الثانية. أخبار 1:1",
			"الثانية. أخ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (arb)", () => {
		assert.equal(p.parse("سفر عزرا 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("عَزْرَا 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("عزرا 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("عز 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (arb)", () => {
		const samples = [
			"سفر عزرا 1:1",
			"عَزْرَا 1:1",
			"عزرا 1:1",
			"عز 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (arb)", () => {
		assert.equal(p.parse("سفر نحميا 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("نَحَمْيَا 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("نحميا 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("نح 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (arb)", () => {
		const samples = [
			"سفر نحميا 1:1",
			"نَحَمْيَا 1:1",
			"نحميا 1:1",
			"نح 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (arb)", () => {
		assert.equal(p.parse("سفر أستير 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("أَسْتِير 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("أسْتِير 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("إستير 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("أس 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("إس 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (arb)", () => {
		const samples = [
			"سفر أستير 1:1",
			"أَسْتِير 1:1",
			"أسْتِير 1:1",
			"إستير 1:1",
			"أس 1:1",
			"إس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (arb)", () => {
		assert.equal(p.parse("قصّة النّبيّ أيّوب 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("أَيُّوبَ 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("سفر أيوب 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("أيُّوب 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("أيّوب 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("أيوب 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("أي 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (arb)", () => {
		const samples = [
			"قصّة النّبيّ أيّوب 1:1",
			"أَيُّوبَ 1:1",
			"سفر أيوب 1:1",
			"أيُّوب 1:1",
			"أيّوب 1:1",
			"أيوب 1:1",
			"أي 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (arb)", () => {
		assert.equal(p.parse("مزامير داود النبيّ 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("اَلْمَزَامِيرُ 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("من كتاب الزبور 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("المَزَامِير 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("المزامير 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Mazmour 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("مزمور 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("مز 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("مَزْمُور 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("الزبور 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("المزمور 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (arb)", () => {
		const samples = [
			"مزامير داود النبيّ 1:1",
			"اَلْمَزَامِيرُ 1:1",
			"من كتاب الزبور 1:1",
			"المَزَامِير 1:1",
			"المزامير 1:1",
			"Mazmour 1:1",
			"مزمور 1:1",
			"مز 1:1",
			"مَزْمُور 1:1",
			"الزبور 1:1",
			"المزمور 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (arb)", () => {
		assert.equal(p.parse("من أمثال النبيّ سليمان 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("سفر الأمثال 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("أَمْثَالٌ 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("الأمْثَال 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("الأمثَال 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("الأمثال 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("أم 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (arb)", () => {
		const samples = [
			"من أمثال النبيّ سليمان 1:1",
			"سفر الأمثال 1:1",
			"أَمْثَالٌ 1:1",
			"الأمْثَال 1:1",
			"الأمثَال 1:1",
			"الأمثال 1:1",
			"أم 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (arb)", () => {
		assert.equal(p.parse("كتاب الخطيب الحكيم 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("اَلْجَامِعَةِ 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("الخطيب الحكيم 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("سفر الجامعة 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("الجَامِعَة 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("الجامعة 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("جا 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (arb)", () => {
		const samples = [
			"كتاب الخطيب الحكيم 1:1",
			"اَلْجَامِعَةِ 1:1",
			"الخطيب الحكيم 1:1",
			"سفر الجامعة 1:1",
			"الجَامِعَة 1:1",
			"الجامعة 1:1",
			"جا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (arb)", () => {
		assert.equal(p.parse("نَشِيدُ ٱلْأَنْشَادِ 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("سفر نشيد الأنشاد 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("نَشِيد الأنشَاد 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("نشيد الأناشيد 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("نشيد الأنشاد 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("نش 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (arb)", () => {
		const samples = [
			"نَشِيدُ ٱلْأَنْشَادِ 1:1",
			"سفر نشيد الأنشاد 1:1",
			"نَشِيد الأنشَاد 1:1",
			"نشيد الأناشيد 1:1",
			"نشيد الأنشاد 1:1",
			"نش 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (arb)", () => {
		assert.equal(p.parse("من الوحي إلى إرميا 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("إِرْمِيَا 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("سفر ارميا 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("إرْمِيَا 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("إرميا 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("إر 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("ار 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (arb)", () => {
		const samples = [
			"من الوحي إلى إرميا 1:1",
			"إِرْمِيَا 1:1",
			"سفر ارميا 1:1",
			"إرْمِيَا 1:1",
			"إرميا 1:1",
			"إر 1:1",
			"ار 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (arb)", () => {
		assert.equal(p.parse("من الوحي إلى حزقيال 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("حِزْقِيَال 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("سفر حزقيال 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("حزقيال 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("حز 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (arb)", () => {
		const samples = [
			"من الوحي إلى حزقيال 1:1",
			"حِزْقِيَال 1:1",
			"سفر حزقيال 1:1",
			"حزقيال 1:1",
			"حز 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (arb)", () => {
		assert.equal(p.parse("كتاب النّبيّ دانيال 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("سفر دانيال 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("دَانِيآل 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("دَانيَال 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("دا 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (arb)", () => {
		const samples = [
			"كتاب النّبيّ دانيال 1:1",
			"سفر دانيال 1:1",
			"دَانِيآل 1:1",
			"دَانيَال 1:1",
			"دا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (arb)", () => {
		assert.equal(p.parse("من الوحي إلى هوشع 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("سفر هوشع 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("هُوشَع 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("هوشع 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("هو 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (arb)", () => {
		const samples = [
			"من الوحي إلى هوشع 1:1",
			"سفر هوشع 1:1",
			"هُوشَع 1:1",
			"هوشع 1:1",
			"هو 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (arb)", () => {
		assert.equal(p.parse("سفر يوئيل 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("يُوئِيل 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("يُوئيل 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("يوئيل 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("يوئ 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("يؤ 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (arb)", () => {
		const samples = [
			"سفر يوئيل 1:1",
			"يُوئِيل 1:1",
			"يُوئيل 1:1",
			"يوئيل 1:1",
			"يوئ 1:1",
			"يؤ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (arb)", () => {
		assert.equal(p.parse("من الوحي إلى عاموس 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("سفر عاموس 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("عَامُوس 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("عاموس 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("عا 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (arb)", () => {
		const samples = [
			"من الوحي إلى عاموس 1:1",
			"سفر عاموس 1:1",
			"عَامُوس 1:1",
			"عاموس 1:1",
			"عا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (arb)", () => {
		assert.equal(p.parse("سفر عوبـيديا 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("عُوبَدْيَا 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("عوبديا 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("عو 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (arb)", () => {
		const samples = [
			"سفر عوبـيديا 1:1",
			"عُوبَدْيَا 1:1",
			"عوبديا 1:1",
			"عو 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (arb)", () => {
		assert.equal(p.parse("قصّة النّبيّ يونس 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("سفر يونان 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("يُونَان 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("يونان 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("يونس 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("يون 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (arb)", () => {
		const samples = [
			"قصّة النّبيّ يونس 1:1",
			"سفر يونان 1:1",
			"يُونَان 1:1",
			"يونان 1:1",
			"يونس 1:1",
			"يون 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (arb)", () => {
		assert.equal(p.parse("من الوحي إلى ميخا 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("سفر ميخا 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("مِيخَا 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("ميخَا 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("ميخا 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("مي 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (arb)", () => {
		const samples = [
			"من الوحي إلى ميخا 1:1",
			"سفر ميخا 1:1",
			"مِيخَا 1:1",
			"ميخَا 1:1",
			"ميخا 1:1",
			"مي 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (arb)", () => {
		assert.equal(p.parse("سفر ناحوم 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("نَاحُوم 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("ناحوم 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("نحوم 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("نا 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (arb)", () => {
		const samples = [
			"سفر ناحوم 1:1",
			"نَاحُوم 1:1",
			"ناحوم 1:1",
			"نحوم 1:1",
			"نا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (arb)", () => {
		assert.equal(p.parse("من الوحي إلى حبقوق 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("حَبَقُّوق 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("سفر حبقوق 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("حبقوق 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("حب 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (arb)", () => {
		const samples = [
			"من الوحي إلى حبقوق 1:1",
			"حَبَقُّوق 1:1",
			"سفر حبقوق 1:1",
			"حبقوق 1:1",
			"حب 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (arb)", () => {
		assert.equal(p.parse("سفر صفنيا 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("صَفَنْيَا 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("صفنيا 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("صف 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (arb)", () => {
		const samples = [
			"سفر صفنيا 1:1",
			"صَفَنْيَا 1:1",
			"صفنيا 1:1",
			"صف 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (arb)", () => {
		assert.equal(p.parse("سفر حجاي 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("حَجَّي 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("حجّاي 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("حجي 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("حج 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (arb)", () => {
		const samples = [
			"سفر حجاي 1:1",
			"حَجَّي 1:1",
			"حجّاي 1:1",
			"حجي 1:1",
			"حج 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (arb)", () => {
		assert.equal(p.parse("من الوحي إلى زكريّا 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("زَكَرِيَّا 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("زَكَريَّا 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("سفر زكريا 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("زكريّا 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("زكريا 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("زك 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (arb)", () => {
		const samples = [
			"من الوحي إلى زكريّا 1:1",
			"زَكَرِيَّا 1:1",
			"زَكَريَّا 1:1",
			"سفر زكريا 1:1",
			"زكريّا 1:1",
			"زكريا 1:1",
			"زك 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (arb)", () => {
		assert.equal(p.parse("من الوحي إلى ملاكي 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("سفر ملاخي 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("مَلَاخِي 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("ملاخي 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("ملا 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (arb)", () => {
		const samples = [
			"من الوحي إلى ملاكي 1:1",
			"سفر ملاخي 1:1",
			"مَلَاخِي 1:1",
			"ملاخي 1:1",
			"ملا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (arb)", () => {
		assert.equal(p.parse("البشارة كما دوّنها متى 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("من الإنجيل - عن متّى 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("إِنْجِيلُ مَتَّى 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("إِنجيلُ مَتَّى 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("إنجيل متى 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("مَتَّى 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matta 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("متّى 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("متى 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("مت 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (arb)", () => {
		const samples = [
			"البشارة كما دوّنها متى 1:1",
			"من الإنجيل - عن متّى 1:1",
			"إِنْجِيلُ مَتَّى 1:1",
			"إِنجيلُ مَتَّى 1:1",
			"إنجيل متى 1:1",
			"مَتَّى 1:1",
			"Matta 1:1",
			"متّى 1:1",
			"متى 1:1",
			"مت 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (arb)", () => {
		assert.equal(p.parse("البشارة كما دوّنها مرقس 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("إِنْجِيلُ مَرْقُسَ 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("إِنجيلُ مَرقُسَ 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("إنجيل مرقس 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("مَرْقُسَ 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("مَرْقُس 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mercos 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("مَرقُس 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("مرقس 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("مر 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (arb)", () => {
		const samples = [
			"البشارة كما دوّنها مرقس 1:1",
			"إِنْجِيلُ مَرْقُسَ 1:1",
			"إِنجيلُ مَرقُسَ 1:1",
			"إنجيل مرقس 1:1",
			"مَرْقُسَ 1:1",
			"مَرْقُس 1:1",
			"Mercos 1:1",
			"مَرقُس 1:1",
			"مرقس 1:1",
			"مر 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (arb)", () => {
		assert.equal(p.parse("البشارة كما دوّنها لوقا 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("إِنْجِيلُ لُوقَا 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("إِنجيلُ لوقا 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("إنجيل لوقا 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("لُوقَا 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lou2a 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("لوقا 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("لو 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (arb)", () => {
		const samples = [
			"البشارة كما دوّنها لوقا 1:1",
			"إِنْجِيلُ لُوقَا 1:1",
			"إِنجيلُ لوقا 1:1",
			"إنجيل لوقا 1:1",
			"لُوقَا 1:1",
			"Lou2a 1:1",
			"لوقا 1:1",
			"لو 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (arb)", () => {
		assert.equal(p.parse("رِسَالَةُ القِدِّيسِ يُوحَنَّا الأولَى 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("رسالة يوحنّا الأولى 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("يُوحَنَّا ٱلْأُولَى 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("رسالة يوحنا الأولى 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("يوحَنّا الأولَى 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("يوحنّا الأولى 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("يوحنا الأولى 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1يوحنا 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1يو 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 يُوحَنَّا 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 You7anna 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 يو 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. يُوحَنَّا 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. You7anna 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. يو 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("الأولى يُوحَنَّا 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("الأولى You7anna 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("الأولى يو 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("الأولى. يُوحَنَّا 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("الأولى. You7anna 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("الأولى. يو 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (arb)", () => {
		const samples = [
			"رِسَالَةُ القِدِّيسِ يُوحَنَّا الأولَى 1:1",
			"رسالة يوحنّا الأولى 1:1",
			"يُوحَنَّا ٱلْأُولَى 1:1",
			"رسالة يوحنا الأولى 1:1",
			"يوحَنّا الأولَى 1:1",
			"يوحنّا الأولى 1:1",
			"يوحنا الأولى 1:1",
			"1يوحنا 1:1",
			"1يو 1:1",
			"1 يُوحَنَّا 1:1",
			"1 You7anna 1:1",
			"1 يو 1:1",
			"1. يُوحَنَّا 1:1",
			"1. You7anna 1:1",
			"1. يو 1:1",
			"الأولى يُوحَنَّا 1:1",
			"الأولى You7anna 1:1",
			"الأولى يو 1:1",
			"الأولى. يُوحَنَّا 1:1",
			"الأولى. You7anna 1:1",
			"الأولى. يو 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (arb)", () => {
		assert.equal(p.parse("رِسَالَةُ القِدِّيس يُوحَنَّا الثَّانِيَة 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("يُوحَنَّا ٱلثَّانِيَةُ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("رسالة يوحنا الثانية 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("يوحَنّا الثّانيةُ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("يوحنّا الثانية 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("يوحنا الثانية 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2يوحنا 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2يو 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 يُوحَنَّا 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 You7anna 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 يو 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. يُوحَنَّا 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. You7anna 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. يو 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("الثانية يُوحَنَّا 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("الثانية You7anna 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("الثانية يو 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("الثانية. يُوحَنَّا 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("الثانية. You7anna 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("الثانية. يو 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (arb)", () => {
		const samples = [
			"رِسَالَةُ القِدِّيس يُوحَنَّا الثَّانِيَة 1:1",
			"يُوحَنَّا ٱلثَّانِيَةُ 1:1",
			"رسالة يوحنا الثانية 1:1",
			"يوحَنّا الثّانيةُ 1:1",
			"يوحنّا الثانية 1:1",
			"يوحنا الثانية 1:1",
			"2يوحنا 1:1",
			"2يو 1:1",
			"2 يُوحَنَّا 1:1",
			"2 You7anna 1:1",
			"2 يو 1:1",
			"2. يُوحَنَّا 1:1",
			"2. You7anna 1:1",
			"2. يو 1:1",
			"الثانية يُوحَنَّا 1:1",
			"الثانية You7anna 1:1",
			"الثانية يو 1:1",
			"الثانية. يُوحَنَّا 1:1",
			"الثانية. You7anna 1:1",
			"الثانية. يو 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (arb)", () => {
		assert.equal(p.parse("رِسَالَةُ القِدِّيس يُوحَنَّا الثَّالِثَة 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("يُوحَنَّا ٱلثَّالِثَةُ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("رسالة يوحنا الثالثة 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("يوحَنّا الثّالِثَةُ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("يوحنّا الثالثة 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("يوحنا الثالثة 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 يُوحَنَّا 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 You7anna 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3يوحنا 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 يو 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3يو 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (arb)", () => {
		const samples = [
			"رِسَالَةُ القِدِّيس يُوحَنَّا الثَّالِثَة 1:1",
			"يُوحَنَّا ٱلثَّالِثَةُ 1:1",
			"رسالة يوحنا الثالثة 1:1",
			"يوحَنّا الثّالِثَةُ 1:1",
			"يوحنّا الثالثة 1:1",
			"يوحنا الثالثة 1:1",
			"3 يُوحَنَّا 1:1",
			"3 You7anna 1:1",
			"3يوحنا 1:1",
			"3 يو 1:1",
			"3يو 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (arb)", () => {
		assert.equal(p.parse("البشارة كما دوّنها يوحنا 1:1").osis(), "John.1.1");
		assert.equal(p.parse("إِنْجِيلُ يُوحَنَّا 1:1").osis(), "John.1.1");
		assert.equal(p.parse("إِنجيلُ يوحَنّا 1:1").osis(), "John.1.1");
		assert.equal(p.parse("إنجيل يوحنا 1:1").osis(), "John.1.1");
		assert.equal(p.parse("يُوحَنَّا 1:1").osis(), "John.1.1");
		assert.equal(p.parse("You7anna 1:1").osis(), "John.1.1");
		assert.equal(p.parse("يوحنّا 1:1").osis(), "John.1.1");
		assert.equal(p.parse("يوحنا 1:1").osis(), "John.1.1");
		assert.equal(p.parse("يو 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (arb)", () => {
		const samples = [
			"البشارة كما دوّنها يوحنا 1:1",
			"إِنْجِيلُ يُوحَنَّا 1:1",
			"إِنجيلُ يوحَنّا 1:1",
			"إنجيل يوحنا 1:1",
			"يُوحَنَّا 1:1",
			"You7anna 1:1",
			"يوحنّا 1:1",
			"يوحنا 1:1",
			"يو 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (arb)", () => {
		assert.equal(p.parse("أَعْمَالُ ٱلرُّسُلِ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("أعمالُ الرُّسُلِ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("سيرة الحواريّين 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("A3mel el-rousl 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("أعمال الرسل 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("أعْمَال 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("أعمال 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("أع 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (arb)", () => {
		const samples = [
			"أَعْمَالُ ٱلرُّسُلِ 1:1",
			"أعمالُ الرُّسُلِ 1:1",
			"سيرة الحواريّين 1:1",
			"A3mel el-rousl 1:1",
			"أعمال الرسل 1:1",
			"أعْمَال 1:1",
			"أعمال 1:1",
			"أع 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (arb)", () => {
		assert.equal(p.parse("الرِسَالَةُ إِلَى أَهْلِ رُومِيَةَ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("من رسالة روما 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("رسالة رومة 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("رُومِيَةَ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("روميَةَ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("رُومَا 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Roma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("روما 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("رومة 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("رو 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (arb)", () => {
		const samples = [
			"الرِسَالَةُ إِلَى أَهْلِ رُومِيَةَ 1:1",
			"من رسالة روما 1:1",
			"رسالة رومة 1:1",
			"رُومِيَةَ 1:1",
			"روميَةَ 1:1",
			"رُومَا 1:1",
			"Roma 1:1",
			"روما 1:1",
			"رومة 1:1",
			"رو 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (arb)", () => {
		assert.equal(p.parse("الرِّسَالَة الأُولى إلى أهلِ كُورَنثُوس 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("من رسالة كورنتوس الأولى 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("كُورِنْثُوسَ ٱلأُولَى 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("رسالة كورنثوس الأولى 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("كورِنثوسَ الأولَى 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("كورنتوس الأولى 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("كورنثوس الأولى 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1كورنتوس 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1كور 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1كو 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 إلى قورنتس 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Korentos 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 كورنثوس 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 كو 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. إلى قورنتس 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korentos 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. كورنثوس 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. كو 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("الأولى إلى قورنتس 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("الأولى Korentos 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("الأولى كورنثوس 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("الأولى كو 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("الأولى. إلى قورنتس 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("الأولى. Korentos 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("الأولى. كورنثوس 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("الأولى. كو 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (arb)", () => {
		const samples = [
			"الرِّسَالَة الأُولى إلى أهلِ كُورَنثُوس 1:1",
			"من رسالة كورنتوس الأولى 1:1",
			"كُورِنْثُوسَ ٱلأُولَى 1:1",
			"رسالة كورنثوس الأولى 1:1",
			"كورِنثوسَ الأولَى 1:1",
			"كورنتوس الأولى 1:1",
			"كورنثوس الأولى 1:1",
			"1كورنتوس 1:1",
			"1كور 1:1",
			"1كو 1:1",
			"1 إلى قورنتس 1:1",
			"1 Korentos 1:1",
			"1 كورنثوس 1:1",
			"1 كو 1:1",
			"1. إلى قورنتس 1:1",
			"1. Korentos 1:1",
			"1. كورنثوس 1:1",
			"1. كو 1:1",
			"الأولى إلى قورنتس 1:1",
			"الأولى Korentos 1:1",
			"الأولى كورنثوس 1:1",
			"الأولى كو 1:1",
			"الأولى. إلى قورنتس 1:1",
			"الأولى. Korentos 1:1",
			"الأولى. كورنثوس 1:1",
			"الأولى. كو 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (arb)", () => {
		assert.equal(p.parse("الرِّسَالَة الثّانِيَة إلى أهلِ كُورَنْثُوس 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("كُورِنْثُوسَ ٱلثَّانِيةُ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("من رسالة كورنتوس الثانية 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("رسالة كورنثوس الثانية 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("كورِنثوسَ الثّانيةُ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("كورنتوس الثانية 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("كورنثوس الثانية 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2كورنتوس 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2كور 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2كو 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 إلى قورنتس 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Korentos 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 كورنثوس 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 كو 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. إلى قورنتس 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korentos 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. كورنثوس 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. كو 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("الثانية إلى قورنتس 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("الثانية Korentos 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("الثانية كورنثوس 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("الثانية كو 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("الثانية. إلى قورنتس 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("الثانية. Korentos 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("الثانية. كورنثوس 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("الثانية. كو 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (arb)", () => {
		const samples = [
			"الرِّسَالَة الثّانِيَة إلى أهلِ كُورَنْثُوس 1:1",
			"كُورِنْثُوسَ ٱلثَّانِيةُ 1:1",
			"من رسالة كورنتوس الثانية 1:1",
			"رسالة كورنثوس الثانية 1:1",
			"كورِنثوسَ الثّانيةُ 1:1",
			"كورنتوس الثانية 1:1",
			"كورنثوس الثانية 1:1",
			"2كورنتوس 1:1",
			"2كور 1:1",
			"2كو 1:1",
			"2 إلى قورنتس 1:1",
			"2 Korentos 1:1",
			"2 كورنثوس 1:1",
			"2 كو 1:1",
			"2. إلى قورنتس 1:1",
			"2. Korentos 1:1",
			"2. كورنثوس 1:1",
			"2. كو 1:1",
			"الثانية إلى قورنتس 1:1",
			"الثانية Korentos 1:1",
			"الثانية كورنثوس 1:1",
			"الثانية كو 1:1",
			"الثانية. إلى قورنتس 1:1",
			"الثانية. Korentos 1:1",
			"الثانية. كورنثوس 1:1",
			"الثانية. كو 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (arb)", () => {
		assert.equal(p.parse("الرِّسَالة إلى أهلِ كُولُسِّي 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("رسالة كولوسي 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("كُولُوسِّي 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("كُولُوسِي 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Colossi 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("كولوسّي 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("كولوسي 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("قولسي 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("كو 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (arb)", () => {
		const samples = [
			"الرِّسَالة إلى أهلِ كُولُسِّي 1:1",
			"رسالة كولوسي 1:1",
			"كُولُوسِّي 1:1",
			"كُولُوسِي 1:1",
			"Colossi 1:1",
			"كولوسّي 1:1",
			"كولوسي 1:1",
			"قولسي 1:1",
			"كو 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (arb)", () => {
		assert.equal(p.parse("الرِّسَالةُ إلى أهْلِ غَلاطِيَة 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("من رسالة غلاطية 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("رسالة غلاطية 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("غَلَاطِيَّةَ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("غَلَاطِيَّة 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("غَلاطيَّةَ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Ghalatya 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("غلاطية 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("غلا 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("غل 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (arb)", () => {
		const samples = [
			"الرِّسَالةُ إلى أهْلِ غَلاطِيَة 1:1",
			"من رسالة غلاطية 1:1",
			"رسالة غلاطية 1:1",
			"غَلَاطِيَّةَ 1:1",
			"غَلَاطِيَّة 1:1",
			"غَلاطيَّةَ 1:1",
			"Ghalatya 1:1",
			"غلاطية 1:1",
			"غلا 1:1",
			"غل 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (arb)", () => {
		assert.equal(p.parse("الرِّسَالةُ إلى أهْلِ أفَسُسْ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("من رسالة أفاسوس 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("رسالة أفسس 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("أَفَسُسَ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("أفَسُسَ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Afasos 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("أفاسوس 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("أفَسُس 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("أفاسس 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("أفسس 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("أف 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (arb)", () => {
		const samples = [
			"الرِّسَالةُ إلى أهْلِ أفَسُسْ 1:1",
			"من رسالة أفاسوس 1:1",
			"رسالة أفسس 1:1",
			"أَفَسُسَ 1:1",
			"أفَسُسَ 1:1",
			"Afasos 1:1",
			"أفاسوس 1:1",
			"أفَسُس 1:1",
			"أفاسس 1:1",
			"أفسس 1:1",
			"أف 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (arb)", () => {
		assert.equal(p.parse("الرِّسَالة إلى أهلِ فِيلِيبِّي 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("رسالة فيلبــي 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("فِيلِبِّي 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filippi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("فيلِبّي 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("فيليبّي 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("فيلبي 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("في 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (arb)", () => {
		const samples = [
			"الرِّسَالة إلى أهلِ فِيلِيبِّي 1:1",
			"رسالة فيلبــي 1:1",
			"فِيلِبِّي 1:1",
			"Filippi 1:1",
			"فيلِبّي 1:1",
			"فيليبّي 1:1",
			"فيلبي 1:1",
			"في 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (arb)", () => {
		assert.equal(p.parse("1 إلى تسالونيقي 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tasalouniki 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 تسَالونيكي 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 تس 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. إلى تسالونيقي 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tasalouniki 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. تسَالونيكي 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. تس 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("الأولى إلى تسالونيقي 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("الأولى Tasalouniki 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("الأولى تسَالونيكي 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("الأولى تس 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("الأولى. إلى تسالونيقي 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("الأولى. Tasalouniki 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("الأولى. تسَالونيكي 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("الأولى. تس 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("الرِّسَالةُ الأُولى إلى أهْلِ تَسَالُونِيكِي 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("تَسَالُونِيكِي ٱلأُولَى 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("رسالة تسالونيكي الأولى 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("تسالونيكي الأولَى 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("تسالونيكي الأولى 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("تسالونكي الأولى 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1تسالونكي 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1تس 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (arb)", () => {
		const samples = [
			"1 إلى تسالونيقي 1:1",
			"1 Tasalouniki 1:1",
			"1 تسَالونيكي 1:1",
			"1 تس 1:1",
			"1. إلى تسالونيقي 1:1",
			"1. Tasalouniki 1:1",
			"1. تسَالونيكي 1:1",
			"1. تس 1:1",
			"الأولى إلى تسالونيقي 1:1",
			"الأولى Tasalouniki 1:1",
			"الأولى تسَالونيكي 1:1",
			"الأولى تس 1:1",
			"الأولى. إلى تسالونيقي 1:1",
			"الأولى. Tasalouniki 1:1",
			"الأولى. تسَالونيكي 1:1",
			"الأولى. تس 1:1",
			"الرِّسَالةُ الأُولى إلى أهْلِ تَسَالُونِيكِي 1:1",
			"تَسَالُونِيكِي ٱلأُولَى 1:1",
			"رسالة تسالونيكي الأولى 1:1",
			"تسالونيكي الأولَى 1:1",
			"تسالونيكي الأولى 1:1",
			"تسالونكي الأولى 1:1",
			"1تسالونكي 1:1",
			"1تس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (arb)", () => {
		assert.equal(p.parse("2 إلى تسالونيقي 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tasalouniki 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 تسَالونيكي 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 تس 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. إلى تسالونيقي 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tasalouniki 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. تسَالونيكي 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. تس 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("الثانية إلى تسالونيقي 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("الثانية Tasalouniki 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("الثانية تسَالونيكي 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("الثانية تس 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("الثانية. إلى تسالونيقي 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("الثانية. Tasalouniki 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("الثانية. تسَالونيكي 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("الثانية. تس 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("الرِّسَالة الثَّانِيَة إلى أهْلِ تَسَالُونِيكِي 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("تَسَالُونِيكِي ٱلثَّانِيةُ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("رسالة تسالونيكي الثانية 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("تسالونيكي الثّانيةُ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("تسالونيكي الثانية 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("تسالونكي الثانية 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2تسالونكي 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2تس 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (arb)", () => {
		const samples = [
			"2 إلى تسالونيقي 1:1",
			"2 Tasalouniki 1:1",
			"2 تسَالونيكي 1:1",
			"2 تس 1:1",
			"2. إلى تسالونيقي 1:1",
			"2. Tasalouniki 1:1",
			"2. تسَالونيكي 1:1",
			"2. تس 1:1",
			"الثانية إلى تسالونيقي 1:1",
			"الثانية Tasalouniki 1:1",
			"الثانية تسَالونيكي 1:1",
			"الثانية تس 1:1",
			"الثانية. إلى تسالونيقي 1:1",
			"الثانية. Tasalouniki 1:1",
			"الثانية. تسَالونيكي 1:1",
			"الثانية. تس 1:1",
			"الرِّسَالة الثَّانِيَة إلى أهْلِ تَسَالُونِيكِي 1:1",
			"تَسَالُونِيكِي ٱلثَّانِيةُ 1:1",
			"رسالة تسالونيكي الثانية 1:1",
			"تسالونيكي الثّانيةُ 1:1",
			"تسالونيكي الثانية 1:1",
			"تسالونكي الثانية 1:1",
			"2تسالونكي 1:1",
			"2تس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (arb)", () => {
		assert.equal(p.parse("1 إلى طيموتاوس 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timothawos 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 تيموثَاوس 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 تي 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. إلى طيموتاوس 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timothawos 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. تيموثَاوس 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. تي 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("الأولى إلى طيموتاوس 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("الأولى Timothawos 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("الأولى تيموثَاوس 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("الأولى تي 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("الأولى. إلى طيموتاوس 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("الأولى. Timothawos 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("الأولى. تيموثَاوس 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("الأولى. تي 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("الرِّسَالَةُ الأولى إلى تِيمُوثَاوس 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("رسالة بولس الأولى إلى تيموثاوس 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("تِيمُوثَاوُسَ ٱلْأُولَى 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("تيموثاوُسَ الأولَى 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("تيموتاوي الأولى 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("تيموثاوس الأولى 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1تيموثي 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1تم 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1تي 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (arb)", () => {
		const samples = [
			"1 إلى طيموتاوس 1:1",
			"1 Timothawos 1:1",
			"1 تيموثَاوس 1:1",
			"1 تي 1:1",
			"1. إلى طيموتاوس 1:1",
			"1. Timothawos 1:1",
			"1. تيموثَاوس 1:1",
			"1. تي 1:1",
			"الأولى إلى طيموتاوس 1:1",
			"الأولى Timothawos 1:1",
			"الأولى تيموثَاوس 1:1",
			"الأولى تي 1:1",
			"الأولى. إلى طيموتاوس 1:1",
			"الأولى. Timothawos 1:1",
			"الأولى. تيموثَاوس 1:1",
			"الأولى. تي 1:1",
			"الرِّسَالَةُ الأولى إلى تِيمُوثَاوس 1:1",
			"رسالة بولس الأولى إلى تيموثاوس 1:1",
			"تِيمُوثَاوُسَ ٱلْأُولَى 1:1",
			"تيموثاوُسَ الأولَى 1:1",
			"تيموتاوي الأولى 1:1",
			"تيموثاوس الأولى 1:1",
			"1تيموثي 1:1",
			"1تم 1:1",
			"1تي 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (arb)", () => {
		assert.equal(p.parse("2 إلى طيموتاوس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timothawos 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 تيموثَاوس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 تي 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. إلى طيموتاوس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timothawos 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. تيموثَاوس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. تي 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("الثانية إلى طيموتاوس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("الثانية Timothawos 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("الثانية تيموثَاوس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("الثانية تي 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("الثانية. إلى طيموتاوس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("الثانية. Timothawos 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("الثانية. تيموثَاوس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("الثانية. تي 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("الرِّسَالَةُ الثَّانِية إلى تِيمُوثَاوس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("رسالة بولس الثانية إلى تيموثاوس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("تِيمُوثَاوُسَ ٱلثَّانِيةُ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("تيموثاوُسَ الثّانيةُ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("تيموتاوي الثانية 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("تيموثاوس الثانية 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2تيموثي 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2تم 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2تي 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (arb)", () => {
		const samples = [
			"2 إلى طيموتاوس 1:1",
			"2 Timothawos 1:1",
			"2 تيموثَاوس 1:1",
			"2 تي 1:1",
			"2. إلى طيموتاوس 1:1",
			"2. Timothawos 1:1",
			"2. تيموثَاوس 1:1",
			"2. تي 1:1",
			"الثانية إلى طيموتاوس 1:1",
			"الثانية Timothawos 1:1",
			"الثانية تيموثَاوس 1:1",
			"الثانية تي 1:1",
			"الثانية. إلى طيموتاوس 1:1",
			"الثانية. Timothawos 1:1",
			"الثانية. تيموثَاوس 1:1",
			"الثانية. تي 1:1",
			"الرِّسَالَةُ الثَّانِية إلى تِيمُوثَاوس 1:1",
			"رسالة بولس الثانية إلى تيموثاوس 1:1",
			"تِيمُوثَاوُسَ ٱلثَّانِيةُ 1:1",
			"تيموثاوُسَ الثّانيةُ 1:1",
			"تيموتاوي الثانية 1:1",
			"تيموثاوس الثانية 1:1",
			"2تيموثي 1:1",
			"2تم 1:1",
			"2تي 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (arb)", () => {
		assert.equal(p.parse("الرِّسَالة إلى تِيطُس 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("رسالة بولس إلى تيطس 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("تِيطُسَ 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("تيطُسَ 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("تِيطُس 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Titos 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("تيتوس 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("تيطس 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("طيطس 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("تي 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (arb)", () => {
		const samples = [
			"الرِّسَالة إلى تِيطُس 1:1",
			"رسالة بولس إلى تيطس 1:1",
			"تِيطُسَ 1:1",
			"تيطُسَ 1:1",
			"تِيطُس 1:1",
			"Titos 1:1",
			"تيتوس 1:1",
			"تيطس 1:1",
			"طيطس 1:1",
			"تي 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (arb)", () => {
		assert.equal(p.parse("الرِّسَالة إلى فِيلِيمُن 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("رسالة بولس إلى فيلمون 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("فِلِيمُونَ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("فِلِيمُون 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("فِليمونَ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filimon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("فِليمون 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("فليمون 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("فيلمون 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("فلمون 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("فل 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (arb)", () => {
		const samples = [
			"الرِّسَالة إلى فِيلِيمُن 1:1",
			"رسالة بولس إلى فيلمون 1:1",
			"فِلِيمُونَ 1:1",
			"فِلِيمُون 1:1",
			"فِليمونَ 1:1",
			"Filimon 1:1",
			"فِليمون 1:1",
			"فليمون 1:1",
			"فيلمون 1:1",
			"فلمون 1:1",
			"فل 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (arb)", () => {
		assert.equal(p.parse("الرِّسَالة إلى العِبرانِيِّين 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("رسالة إلى العبرانيين 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("من رسالة العبرانيين 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ٱلْعِبْرَانِيِّينَ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("العِبرانيِّينَ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("عِبرَانِيّين 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("3ebraniyyin 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("العبرانيّين 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("العبرانيين 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("عب 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (arb)", () => {
		const samples = [
			"الرِّسَالة إلى العِبرانِيِّين 1:1",
			"رسالة إلى العبرانيين 1:1",
			"من رسالة العبرانيين 1:1",
			"ٱلْعِبْرَانِيِّينَ 1:1",
			"العِبرانيِّينَ 1:1",
			"عِبرَانِيّين 1:1",
			"3ebraniyyin 1:1",
			"العبرانيّين 1:1",
			"العبرانيين 1:1",
			"عب 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (arb)", () => {
		assert.equal(p.parse("رِسَالَةُ القِدِّيس يَعْقُوب 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("رسالة يعقوب 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("يَعْقُوبَ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("يَعْقُوب 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Ya3koub 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("يَعقوبَ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("يعقوب 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("يع 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (arb)", () => {
		const samples = [
			"رِسَالَةُ القِدِّيس يَعْقُوب 1:1",
			"رسالة يعقوب 1:1",
			"يَعْقُوبَ 1:1",
			"يَعْقُوب 1:1",
			"Ya3koub 1:1",
			"يَعقوبَ 1:1",
			"يعقوب 1:1",
			"يع 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (arb)", () => {
		assert.equal(p.parse("رِسَالَةُ القِدِّيس بُطْرُسَ الأولى 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("من رسالة صخر الأولى 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("بُطْرُسَ ٱلْأُولَى 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("رسالة بطرس الأولى 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("بُطرُسَ الأولَى 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("بطرس الأولى 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("صخر الأولى 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1بطرس 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1بط 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Boutros 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 بطرس 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 بط 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Boutros 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. بطرس 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. بط 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("الأولى Boutros 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("الأولى بطرس 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("الأولى بط 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("الأولى. Boutros 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("الأولى. بطرس 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("الأولى. بط 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (arb)", () => {
		const samples = [
			"رِسَالَةُ القِدِّيس بُطْرُسَ الأولى 1:1",
			"من رسالة صخر الأولى 1:1",
			"بُطْرُسَ ٱلْأُولَى 1:1",
			"رسالة بطرس الأولى 1:1",
			"بُطرُسَ الأولَى 1:1",
			"بطرس الأولى 1:1",
			"صخر الأولى 1:1",
			"1بطرس 1:1",
			"1بط 1:1",
			"1 Boutros 1:1",
			"1 بطرس 1:1",
			"1 بط 1:1",
			"1. Boutros 1:1",
			"1. بطرس 1:1",
			"1. بط 1:1",
			"الأولى Boutros 1:1",
			"الأولى بطرس 1:1",
			"الأولى بط 1:1",
			"الأولى. Boutros 1:1",
			"الأولى. بطرس 1:1",
			"الأولى. بط 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (arb)", () => {
		assert.equal(p.parse("رِسَالَةُ القِدِّيس بُطْرُسَ الثَّانِيَة 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("بُطْرُسَ ٱلثَّانِيَةُ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("رسالة بطرس الثانية 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("بُطرُسَ الثّانيةُ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("بطرس الثانية 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("صخر الثانية 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2بطرس 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2بط 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Boutros 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 بطرس 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 بط 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Boutros 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. بطرس 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. بط 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("الثانية Boutros 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("الثانية بطرس 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("الثانية بط 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("الثانية. Boutros 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("الثانية. بطرس 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("الثانية. بط 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (arb)", () => {
		const samples = [
			"رِسَالَةُ القِدِّيس بُطْرُسَ الثَّانِيَة 1:1",
			"بُطْرُسَ ٱلثَّانِيَةُ 1:1",
			"رسالة بطرس الثانية 1:1",
			"بُطرُسَ الثّانيةُ 1:1",
			"بطرس الثانية 1:1",
			"صخر الثانية 1:1",
			"2بطرس 1:1",
			"2بط 1:1",
			"2 Boutros 1:1",
			"2 بطرس 1:1",
			"2 بط 1:1",
			"2. Boutros 1:1",
			"2. بطرس 1:1",
			"2. بط 1:1",
			"الثانية Boutros 1:1",
			"الثانية بطرس 1:1",
			"الثانية بط 1:1",
			"الثانية. Boutros 1:1",
			"الثانية. بطرس 1:1",
			"الثانية. بط 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (arb)", () => {
		assert.equal(p.parse("رِسَالَةُ القِدِّيس يَهُوذَا 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("رسالة يهوذا 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("يَهُوذَا 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yahouza 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("يَهوذا 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("يهوذا 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (arb)", () => {
		const samples = [
			"رِسَالَةُ القِدِّيس يَهُوذَا 1:1",
			"رسالة يهوذا 1:1",
			"يَهُوذَا 1:1",
			"Yahouza 1:1",
			"يَهوذا 1:1",
			"يهوذا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (arb)", () => {
		assert.equal(p.parse("طوبيّا 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("طوبيا 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("طو 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (arb)", () => {
		const samples = [
			"طوبيّا 1:1",
			"طوبيا 1:1",
			"طو 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (arb)", () => {
		assert.equal(p.parse("يهوديت 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (arb)", () => {
		const samples = [
			"يهوديت 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (arb)", () => {
		assert.equal(p.parse("باروك 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("با 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (arb)", () => {
		const samples = [
			"باروك 1:1",
			"با 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (arb)", () => {
		assert.equal(p.parse("1 مك 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. مك 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("الأولى مك 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("الأولى. مك 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("المكّابيّين الأوّل 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("المكابيين الأول 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (arb)", () => {
		const samples = [
			"1 مك 1:1",
			"1. مك 1:1",
			"الأولى مك 1:1",
			"الأولى. مك 1:1",
			"المكّابيّين الأوّل 1:1",
			"المكابيين الأول 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (arb)", () => {
		assert.equal(p.parse("2 مك 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. مك 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("الثانية مك 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("الثانية. مك 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("المكابـيين الثاني 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("المكابيّين الثاني 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (arb)", () => {
		const samples = [
			"2 مك 1:1",
			"2. مك 1:1",
			"الثانية مك 1:1",
			"الثانية. مك 1:1",
			"المكابـيين الثاني 1:1",
			"المكابيّين الثاني 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book GkEsth (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (arb)", () => {
		assert.equal(p.parse("أستير يوناني 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("أس (يو) 1:1").osis(), "GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (arb)", () => {
		const samples = [
			"أستير يوناني 1:1",
			"أس (يو) 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam,1Chr (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam,1Chr (arb)", () => {
		assert.equal(p.parse("من قصّة النبيّ داود 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam,1Chr (arb)", () => {
		const samples = [
			"من قصّة النبيّ داود 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth,GkEsth (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth,GkEsth (arb)", () => {
		assert.equal(p.parse("أستير 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth,GkEsth (arb)", () => {
		const samples = [
			"أستير 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude,Jdt (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude,Jdt (arb)", () => {
		assert.equal(p.parse("يه 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude,Jdt (arb)", () => {
		const samples = [
			"يه 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (arb)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("رِسَالَةُ القِدِّيسِ يُوحَنَّا الأولَى - رِسَالَةُ القِدِّيس يُوحَنَّا الثَّالِثَة").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("رِسَالَةُ القِدِّيسِ يُوحَنَّا الأولَى – رِسَالَةُ القِدِّيس يُوحَنَّا الثَّالِثَة").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("رِسَالَةُ القِدِّيسِ يُوحَنَّا الأولَى — رِسَالَةُ القِدِّيس يُوحَنَّا الثَّالِثَة").osis(), "1John.1-3John.1");
	});
});
describe("Custom tests (arb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should read local chapter and verse lists", () => {
		assert.equal(p.parse("يوحنا 3:16، 18؛ 4:1").osis(), "John.3.16,John.3.18,John.4.1");
	});
});
