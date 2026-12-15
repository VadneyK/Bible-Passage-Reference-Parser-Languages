import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/shu.js";

describe("Localized book Gen (shu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (shu)", () => {
		assert.equal(p.parse("Takwiin 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("تكوين 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Takw 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("تكن 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (shu)", () => {
		const samples = [
			"Takwiin 1:1",
			"تكوين 1:1",
			"Takw 1:1",
			"تكن 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (shu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (shu)", () => {
		assert.equal(p.parse("Khuruuj 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("خُروج 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Khrj 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("خرج 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (shu)", () => {
		const samples = [
			"Khuruuj 1:1",
			"خُروج 1:1",
			"Khrj 1:1",
			"خرج 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (shu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (shu)", () => {
		assert.equal(p.parse("Laawiyiin 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("لاوِيِّين 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Law 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("لاو 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (shu)", () => {
		const samples = [
			"Laawiyiin 1:1",
			"لاوِيِّين 1:1",
			"Law 1:1",
			"لاو 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (shu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (shu)", () => {
		assert.equal(p.parse("Adad 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("عَدد 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Add 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("عدد 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (shu)", () => {
		const samples = [
			"Adad 1:1",
			"عَدد 1:1",
			"Add 1:1",
			"عدد 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (shu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (shu)", () => {
		assert.equal(p.parse("مَراثِي إرْمِيا 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Maraasi Irmiya 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("مرث إرمي 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Mars 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (shu)", () => {
		const samples = [
			"مَراثِي إرْمِيا 1:1",
			"Maraasi Irmiya 1:1",
			"مرث إرمي 1:1",
			"Mars 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (shu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (shu)", () => {
		assert.equal(p.parse("Ruʼya 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("رُؤية 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("رؤي 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (shu)", () => {
		const samples = [
			"Ruʼya 1:1",
			"رُؤية 1:1",
			"رؤي 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (shu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (shu)", () => {
		assert.equal(p.parse("تَثْنِية 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Tasniya 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Tasn 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("تثن 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (shu)", () => {
		const samples = [
			"تَثْنِية 1:1",
			"Tasniya 1:1",
			"Tasn 1:1",
			"تثن 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (shu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (shu)", () => {
		assert.equal(p.parse("Yachuuʼ 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("يَشُوع 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Yach 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("يشع 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (shu)", () => {
		const samples = [
			"Yachuuʼ 1:1",
			"يَشُوع 1:1",
			"Yach 1:1",
			"يشع 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (shu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (shu)", () => {
		assert.equal(p.parse("Gudiya 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("قُضياء 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Gud 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("قض 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (shu)", () => {
		const samples = [
			"Gudiya 1:1",
			"قُضياء 1:1",
			"Gud 1:1",
			"قض 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (shu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (shu)", () => {
		assert.equal(p.parse("Raʼuus 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("رَعُوث 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rus 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("رعث 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (shu)", () => {
		const samples = [
			"Raʼuus 1:1",
			"رَعُوث 1:1",
			"Rus 1:1",
			"رعث 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (shu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (shu)", () => {
		assert.equal(p.parse("Ichaʼya 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("إشَعْيا 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Icha 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("إشعي 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (shu)", () => {
		const samples = [
			"Ichaʼya 1:1",
			"إشَعْيا 1:1",
			"Icha 1:1",
			"إشعي 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (shu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (shu)", () => {
		assert.equal(p.parse("1 Samuwiil 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 صَمُوِيل 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuwiil 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. صَمُوِيل 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1صم 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (shu)", () => {
		const samples = [
			"1 Samuwiil 1:1",
			"1 صَمُوِيل 1:1",
			"1. Samuwiil 1:1",
			"1. صَمُوِيل 1:1",
			"1Sam 1:1",
			"1صم 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (shu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (shu)", () => {
		assert.equal(p.parse("2 Samuwiil 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 صَمُوِيل 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuwiil 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. صَمُوِيل 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2صم 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (shu)", () => {
		const samples = [
			"2 Samuwiil 1:1",
			"2 صَمُوِيل 1:1",
			"2. Samuwiil 1:1",
			"2. صَمُوِيل 1:1",
			"2Sam 1:1",
			"2صم 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (shu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (shu)", () => {
		assert.equal(p.parse("1 Muluuk 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 مُلوك 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Muluuk 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. مُلوك 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Mulk 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1ملك 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (shu)", () => {
		const samples = [
			"1 Muluuk 1:1",
			"1 مُلوك 1:1",
			"1. Muluuk 1:1",
			"1. مُلوك 1:1",
			"1Mulk 1:1",
			"1ملك 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (shu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (shu)", () => {
		assert.equal(p.parse("2 Muluuk 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 مُلوك 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Muluuk 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. مُلوك 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Mulk 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2ملك 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (shu)", () => {
		const samples = [
			"2 Muluuk 1:1",
			"2 مُلوك 1:1",
			"2. Muluuk 1:1",
			"2. مُلوك 1:1",
			"2Mulk 1:1",
			"2ملك 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (shu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (shu)", () => {
		assert.equal(p.parse("1 Akhbaar 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 أخبار 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Akhbaar 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. أخبار 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Akhb 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1خبر 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (shu)", () => {
		const samples = [
			"1 Akhbaar 1:1",
			"1 أخبار 1:1",
			"1. Akhbaar 1:1",
			"1. أخبار 1:1",
			"1Akhb 1:1",
			"1خبر 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (shu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (shu)", () => {
		assert.equal(p.parse("2 Akhbaar 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 أخبار 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Akhbaar 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. أخبار 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Akhb 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2خبر 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (shu)", () => {
		const samples = [
			"2 Akhbaar 1:1",
			"2 أخبار 1:1",
			"2. Akhbaar 1:1",
			"2. أخبار 1:1",
			"2Akhb 1:1",
			"2خبر 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (shu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (shu)", () => {
		assert.equal(p.parse("عَزْرا 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Azra 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Azr 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("عزر 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (shu)", () => {
		const samples = [
			"عَزْرا 1:1",
			"Azra 1:1",
			"Azr 1:1",
			"عزر 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (shu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (shu)", () => {
		assert.equal(p.parse("نَحَمْيا 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nahamya 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("نحم 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (shu)", () => {
		const samples = [
			"نَحَمْيا 1:1",
			"Nahamya 1:1",
			"Nah 1:1",
			"نحم 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (shu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (shu)", () => {
		assert.equal(p.parse("أسْتِير 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Astiir 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("أستر 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Ast 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (shu)", () => {
		const samples = [
			"أسْتِير 1:1",
			"Astiir 1:1",
			"أستر 1:1",
			"Ast 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (shu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (shu)", () => {
		assert.equal(p.parse("Ayyuub 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("أيُّوب 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Ayub 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("أيب 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (shu)", () => {
		const samples = [
			"Ayyuub 1:1",
			"أيُّوب 1:1",
			"Ayub 1:1",
			"أيب 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (shu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (shu)", () => {
		assert.equal(p.parse("Zabuur 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("زَبُور 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Zbr 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("زبر 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (shu)", () => {
		const samples = [
			"Zabuur 1:1",
			"زَبُور 1:1",
			"Zbr 1:1",
			"زبر 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (shu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (shu)", () => {
		assert.equal(p.parse("Amsaal 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("أمْثال 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Amsl 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("مسل 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (shu)", () => {
		const samples = [
			"Amsaal 1:1",
			"أمْثال 1:1",
			"Amsl 1:1",
			"مسل 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (shu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (shu)", () => {
		assert.equal(p.parse("Jaamiʼa 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("جامِعة 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Jam 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("جمع 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (shu)", () => {
		const samples = [
			"Jaamiʼa 1:1",
			"جامِعة 1:1",
			"Jam 1:1",
			"جمع 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (shu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (shu)", () => {
		assert.equal(p.parse("Nachiid 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Nchd 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("نشيد 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("نشد 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (shu)", () => {
		const samples = [
			"Nachiid 1:1",
			"Nchd 1:1",
			"نشيد 1:1",
			"نشد 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (shu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (shu)", () => {
		assert.equal(p.parse("إرْمِيا 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Irmiya 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("إرمي 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Irm 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (shu)", () => {
		const samples = [
			"إرْمِيا 1:1",
			"Irmiya 1:1",
			"إرمي 1:1",
			"Irm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (shu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (shu)", () => {
		assert.equal(p.parse("Hizgiyaal 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("حِزْقِيال 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Hzg 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("حزق 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (shu)", () => {
		const samples = [
			"Hizgiyaal 1:1",
			"حِزْقِيال 1:1",
			"Hzg 1:1",
			"حزق 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (shu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (shu)", () => {
		assert.equal(p.parse("Danyaal 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("دَنْيال 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("دنل 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (shu)", () => {
		const samples = [
			"Danyaal 1:1",
			"دَنْيال 1:1",
			"Dan 1:1",
			"دنل 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (shu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (shu)", () => {
		assert.equal(p.parse("Huuchaʼ 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("هُوشَع 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Huch 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("هشع 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (shu)", () => {
		const samples = [
			"Huuchaʼ 1:1",
			"هُوشَع 1:1",
			"Huch 1:1",
			"هشع 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (shu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (shu)", () => {
		assert.equal(p.parse("Yuwiil 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("يُوِيل 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Yuw 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("يول 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (shu)", () => {
		const samples = [
			"Yuwiil 1:1",
			"يُوِيل 1:1",
			"Yuw 1:1",
			"يول 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (shu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (shu)", () => {
		assert.equal(p.parse("عَمُوس 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amuus 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Ams 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("عمس 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (shu)", () => {
		const samples = [
			"عَمُوس 1:1",
			"Amuus 1:1",
			"Ams 1:1",
			"عمس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (shu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (shu)", () => {
		assert.equal(p.parse("عُبَدْيا 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Ubadya 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Ubdy 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("عبد 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (shu)", () => {
		const samples = [
			"عُبَدْيا 1:1",
			"Ubadya 1:1",
			"Ubdy 1:1",
			"عبد 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (shu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (shu)", () => {
		assert.equal(p.parse("Yuunus 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("يُونُس 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Yuns 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("يونس 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (shu)", () => {
		const samples = [
			"Yuunus 1:1",
			"يُونُس 1:1",
			"Yuns 1:1",
			"يونس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (shu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (shu)", () => {
		assert.equal(p.parse("Miikha 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("مِيخا 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mikh 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("ميخ 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (shu)", () => {
		const samples = [
			"Miikha 1:1",
			"مِيخا 1:1",
			"Mikh 1:1",
			"ميخ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (shu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (shu)", () => {
		assert.equal(p.parse("Naahuum 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("نَاحُوم 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Naah 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("نحوم 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (shu)", () => {
		const samples = [
			"Naahuum 1:1",
			"نَاحُوم 1:1",
			"Naah 1:1",
			"نحوم 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (shu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (shu)", () => {
		assert.equal(p.parse("Habaguug 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("حَبَقُوق 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hbg 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("حبق 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (shu)", () => {
		const samples = [
			"Habaguug 1:1",
			"حَبَقُوق 1:1",
			"Hbg 1:1",
			"حبق 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (shu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (shu)", () => {
		assert.equal(p.parse("صَفَنْيا 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Safanya 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Saf 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("صفن 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (shu)", () => {
		const samples = [
			"صَفَنْيا 1:1",
			"Safanya 1:1",
			"Saf 1:1",
			"صفن 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (shu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (shu)", () => {
		assert.equal(p.parse("Haggaay 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("حَقَّاي 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("حقق 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (shu)", () => {
		const samples = [
			"Haggaay 1:1",
			"حَقَّاي 1:1",
			"Hag 1:1",
			"حقق 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (shu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (shu)", () => {
		assert.equal(p.parse("زَكَرِيَّا 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zakariiya 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zak 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("زكر 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (shu)", () => {
		const samples = [
			"زَكَرِيَّا 1:1",
			"Zakariiya 1:1",
			"Zak 1:1",
			"زكر 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (shu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (shu)", () => {
		assert.equal(p.parse("Malaakhi 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("مَلاخِـي 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("ملخ 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (shu)", () => {
		const samples = [
			"Malaakhi 1:1",
			"مَلاخِـي 1:1",
			"Mal 1:1",
			"ملخ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (shu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (shu)", () => {
		assert.equal(p.parse("مَتَّى 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matta 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("متت 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (shu)", () => {
		const samples = [
			"مَتَّى 1:1",
			"Matta 1:1",
			"Mat 1:1",
			"متت 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (shu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (shu)", () => {
		assert.equal(p.parse("مَرْخُوس 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Markhus 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("مرخس 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mar 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (shu)", () => {
		const samples = [
			"مَرْخُوس 1:1",
			"Markhus 1:1",
			"مرخس 1:1",
			"Mar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (shu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (shu)", () => {
		assert.equal(p.parse("Luukha 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("لُوقا 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("لوق 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lu 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (shu)", () => {
		const samples = [
			"Luukha 1:1",
			"لُوقا 1:1",
			"لوق 1:1",
			"Lu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (shu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (shu)", () => {
		assert.equal(p.parse("1يحن 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 يُوحَنَّا 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yuuhanna 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yuuh 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. يُوحَنَّا 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yuuhanna 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yuuh 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (shu)", () => {
		const samples = [
			"1يحن 1:1",
			"1 يُوحَنَّا 1:1",
			"1 Yuuhanna 1:1",
			"1 Yuuh 1:1",
			"1. يُوحَنَّا 1:1",
			"1. Yuuhanna 1:1",
			"1. Yuuh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (shu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (shu)", () => {
		assert.equal(p.parse("2يحن 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 يُوحَنَّا 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yuuhanna 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yuuh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. يُوحَنَّا 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yuuhanna 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yuuh 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (shu)", () => {
		const samples = [
			"2يحن 1:1",
			"2 يُوحَنَّا 1:1",
			"2 Yuuhanna 1:1",
			"2 Yuuh 1:1",
			"2. يُوحَنَّا 1:1",
			"2. Yuuhanna 1:1",
			"2. Yuuh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (shu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (shu)", () => {
		assert.equal(p.parse("3 يُوحَنَّا 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yuuhanna 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yuuh 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3يحن 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (shu)", () => {
		const samples = [
			"3 يُوحَنَّا 1:1",
			"3 Yuuhanna 1:1",
			"3 Yuuh 1:1",
			"3يحن 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (shu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (shu)", () => {
		assert.equal(p.parse("يُوحَنَّا 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yuuhanna 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yuuh 1:1").osis(), "John.1.1");
		assert.equal(p.parse("يحن 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (shu)", () => {
		const samples = [
			"يُوحَنَّا 1:1",
			"Yuuhanna 1:1",
			"Yuuh 1:1",
			"يحن 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (shu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (shu)", () => {
		assert.equal(p.parse("Aʼmaal al-Rusul 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("أعمال الرُسُل 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Amal 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("عمل 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (shu)", () => {
		const samples = [
			"Aʼmaal al-Rusul 1:1",
			"أعمال الرُسُل 1:1",
			"Amal 1:1",
			"عمل 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (shu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (shu)", () => {
		assert.equal(p.parse("رَوْمَا 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rooma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("روم 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (shu)", () => {
		const samples = [
			"رَوْمَا 1:1",
			"Rooma 1:1",
			"روم 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (shu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (shu)", () => {
		assert.equal(p.parse("1 كُرُنْتُس 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kuruntus 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kur 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. كُرُنْتُس 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kuruntus 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kur 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1كرن 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (shu)", () => {
		const samples = [
			"1 كُرُنْتُس 1:1",
			"1 Kuruntus 1:1",
			"1 Kur 1:1",
			"1. كُرُنْتُس 1:1",
			"1. Kuruntus 1:1",
			"1. Kur 1:1",
			"1كرن 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (shu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (shu)", () => {
		assert.equal(p.parse("2 كُرُنْتُس 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kuruntus 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kur 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. كُرُنْتُس 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kuruntus 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kur 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2كرن 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (shu)", () => {
		const samples = [
			"2 كُرُنْتُس 1:1",
			"2 Kuruntus 1:1",
			"2 Kur 1:1",
			"2. كُرُنْتُس 1:1",
			"2. Kuruntus 1:1",
			"2. Kur 1:1",
			"2كرن 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (shu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (shu)", () => {
		assert.equal(p.parse("كُلُوسِي 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kuluusi 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kul 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("كلس 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (shu)", () => {
		const samples = [
			"كُلُوسِي 1:1",
			"Kuluusi 1:1",
			"Kul 1:1",
			"كلس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (shu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (shu)", () => {
		assert.equal(p.parse("Khalaatiya 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("غَلاطِية 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Khal 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("غلط 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (shu)", () => {
		const samples = [
			"Khalaatiya 1:1",
			"غَلاطِية 1:1",
			"Khal 1:1",
			"غلط 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (shu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (shu)", () => {
		assert.equal(p.parse("Afasus 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("أفَسُس 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("أفس 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Af 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (shu)", () => {
		const samples = [
			"Afasus 1:1",
			"أفَسُس 1:1",
			"أفس 1:1",
			"Af 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (shu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (shu)", () => {
		assert.equal(p.parse("فِلِبِّي 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filibbi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filib 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("فلب 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (shu)", () => {
		const samples = [
			"فِلِبِّي 1:1",
			"Filibbi 1:1",
			"Filib 1:1",
			"فلب 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (shu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (shu)", () => {
		assert.equal(p.parse("1 Tasaluuniiki 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 تَسَلونِيكِي 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tasal 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tasaluuniiki 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. تَسَلونِيكِي 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tasal 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1تسل 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (shu)", () => {
		const samples = [
			"1 Tasaluuniiki 1:1",
			"1 تَسَلونِيكِي 1:1",
			"1 Tasal 1:1",
			"1. Tasaluuniiki 1:1",
			"1. تَسَلونِيكِي 1:1",
			"1. Tasal 1:1",
			"1تسل 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (shu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (shu)", () => {
		assert.equal(p.parse("2 Tasaluuniiki 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 تَسَلونِيكِي 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tasal 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tasaluuniiki 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. تَسَلونِيكِي 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tasal 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2تسل 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (shu)", () => {
		const samples = [
			"2 Tasaluuniiki 1:1",
			"2 تَسَلونِيكِي 1:1",
			"2 Tasal 1:1",
			"2. Tasaluuniiki 1:1",
			"2. تَسَلونِيكِي 1:1",
			"2. Tasal 1:1",
			"2تسل 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (shu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (shu)", () => {
		assert.equal(p.parse("1 Timuutaawus 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 تِمُوتَاوُس 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timuutaawus 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. تِمُوتَاوُس 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1تم 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (shu)", () => {
		const samples = [
			"1 Timuutaawus 1:1",
			"1 تِمُوتَاوُس 1:1",
			"1 Tim 1:1",
			"1. Timuutaawus 1:1",
			"1. تِمُوتَاوُس 1:1",
			"1. Tim 1:1",
			"1تم 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (shu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (shu)", () => {
		assert.equal(p.parse("2 Timuutaawus 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 تِمُوتَاوُس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timuutaawus 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. تِمُوتَاوُس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2تم 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (shu)", () => {
		const samples = [
			"2 Timuutaawus 1:1",
			"2 تِمُوتَاوُس 1:1",
			"2 Tim 1:1",
			"2. Timuutaawus 1:1",
			"2. تِمُوتَاوُس 1:1",
			"2. Tim 1:1",
			"2تم 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (shu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (shu)", () => {
		assert.equal(p.parse("Tiitus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("تِيطُس 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tiit 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("تطس 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (shu)", () => {
		const samples = [
			"Tiitus 1:1",
			"تِيطُس 1:1",
			"Tiit 1:1",
			"تطس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (shu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (shu)", () => {
		assert.equal(p.parse("Filimuun 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("فِلِمُون 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filim 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("فلم 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (shu)", () => {
		const samples = [
			"Filimuun 1:1",
			"فِلِمُون 1:1",
			"Filim 1:1",
			"فلم 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (shu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (shu)", () => {
		assert.equal(p.parse("عِبْرَانِيِّين 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ibraaniyiin 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ibra 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("عبر 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (shu)", () => {
		const samples = [
			"عِبْرَانِيِّين 1:1",
			"Ibraaniyiin 1:1",
			"Ibra 1:1",
			"عبر 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (shu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (shu)", () => {
		assert.equal(p.parse("Yaakhuub 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("يَعْقُوب 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yaakh 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("يعقب 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (shu)", () => {
		const samples = [
			"Yaakhuub 1:1",
			"يَعْقُوب 1:1",
			"Yaakh 1:1",
			"يعقب 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (shu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (shu)", () => {
		assert.equal(p.parse("1 بُطْرُس 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Butrus 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 But 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. بُطْرُس 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Butrus 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. But 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1بطرس 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (shu)", () => {
		const samples = [
			"1 بُطْرُس 1:1",
			"1 Butrus 1:1",
			"1 But 1:1",
			"1. بُطْرُس 1:1",
			"1. Butrus 1:1",
			"1. But 1:1",
			"1بطرس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (shu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (shu)", () => {
		assert.equal(p.parse("2 بُطْرُس 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Butrus 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 But 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. بُطْرُس 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Butrus 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. But 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2بطرس 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (shu)", () => {
		const samples = [
			"2 بُطْرُس 1:1",
			"2 Butrus 1:1",
			"2 But 1:1",
			"2. بُطْرُس 1:1",
			"2. Butrus 1:1",
			"2. But 1:1",
			"2بطرس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (shu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (shu)", () => {
		assert.equal(p.parse("يَهُوذَا 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yahuuza 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yahu 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("يهذ 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (shu)", () => {
		const samples = [
			"يَهُوذَا 1:1",
			"Yahuuza 1:1",
			"Yahu 1:1",
			"يهذ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (shu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (shu)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1يحن - 3 يُوحَنَّا").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1يحن – 3 يُوحَنَّا").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1يحن — 3 يُوحَنَّا").osis(), "1John.1-3John.1");
	});
});
