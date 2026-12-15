import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/snd.js";

describe("Localized book Gen (snd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (snd)", () => {
		assert.equal(p.parse("پيدائش 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("پيد 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (snd)", () => {
		const samples = [
			"پيدائش 1:1",
			"پيد 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (snd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (snd)", () => {
		assert.equal(p.parse("خروج 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("خر 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (snd)", () => {
		const samples = [
			"خروج 1:1",
			"خر 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (snd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (snd)", () => {
		assert.equal(p.parse("لاوي سرشتو 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("لاو 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (snd)", () => {
		const samples = [
			"لاوي سرشتو 1:1",
			"لاو 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (snd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (snd)", () => {
		assert.equal(p.parse("ڳاڻاٽو 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("ڳا 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (snd)", () => {
		const samples = [
			"ڳاڻاٽو 1:1",
			"ڳا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (snd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (snd)", () => {
		assert.equal(p.parse("زاريون 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("زار 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (snd)", () => {
		const samples = [
			"زاريون 1:1",
			"زار 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (snd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (snd)", () => {
		assert.equal(p.parse("آڪاش‌واڻي 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("مڪاشفو 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("مڪا 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("آڪ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (snd)", () => {
		const samples = [
			"آڪاش‌واڻي 1:1",
			"مڪاشفو 1:1",
			"مڪا 1:1",
			"آڪ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (snd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (snd)", () => {
		assert.equal(p.parse("شريعت جو دور 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("شر 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (snd)", () => {
		const samples = [
			"شريعت جو دور 1:1",
			"شر 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (snd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (snd)", () => {
		assert.equal(p.parse("يشوع 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("يش 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (snd)", () => {
		const samples = [
			"يشوع 1:1",
			"يش 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (snd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (snd)", () => {
		assert.equal(p.parse("رهبرَ 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("قاضين 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("ره 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("قا 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (snd)", () => {
		const samples = [
			"رهبرَ 1:1",
			"قاضين 1:1",
			"ره 1:1",
			"قا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (snd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (snd)", () => {
		assert.equal(p.parse("رُوت 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("روٿ 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (snd)", () => {
		const samples = [
			"رُوت 1:1",
			"روٿ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (snd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (snd)", () => {
		assert.equal(p.parse("يسعياہ 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("يس 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (snd)", () => {
		const samples = [
			"يسعياہ 1:1",
			"يس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (snd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (snd)", () => {
		assert.equal(p.parse("1 - سموئيل 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 - سم 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. - سموئيل 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. - سم 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1.سموئيل 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1.سم 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (snd)", () => {
		const samples = [
			"1 - سموئيل 1:1",
			"1 - سم 1:1",
			"1. - سموئيل 1:1",
			"1. - سم 1:1",
			"1.سموئيل 1:1",
			"1.سم 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (snd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (snd)", () => {
		assert.equal(p.parse("2 - سموئيل 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 - سم 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. - سموئيل 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. - سم 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2.سموئيل 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2.سم 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (snd)", () => {
		const samples = [
			"2 - سموئيل 1:1",
			"2 - سم 1:1",
			"2. - سموئيل 1:1",
			"2. - سم 1:1",
			"2.سموئيل 1:1",
			"2.سم 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (snd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (snd)", () => {
		assert.equal(p.parse("1 - بادشاهہ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 - با 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. - بادشاهہ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. - با 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1.بادشاهَہ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1.با 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (snd)", () => {
		const samples = [
			"1 - بادشاهہ 1:1",
			"1 - با 1:1",
			"1. - بادشاهہ 1:1",
			"1. - با 1:1",
			"1.بادشاهَہ 1:1",
			"1.با 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (snd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (snd)", () => {
		assert.equal(p.parse("2 - بادشاهہ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 - با 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. - بادشاهہ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. - با 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2.بادشاهَہ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2.با 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (snd)", () => {
		const samples = [
			"2 - بادشاهہ 1:1",
			"2 - با 1:1",
			"2. - بادشاهہ 1:1",
			"2. - با 1:1",
			"2.بادشاهَہ 1:1",
			"2.با 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (snd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (snd)", () => {
		assert.equal(p.parse("1 - تواريخ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 - توا 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. - تواريخ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. - توا 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1.تواريخ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1.توا 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (snd)", () => {
		const samples = [
			"1 - تواريخ 1:1",
			"1 - توا 1:1",
			"1. - تواريخ 1:1",
			"1. - توا 1:1",
			"1.تواريخ 1:1",
			"1.توا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (snd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (snd)", () => {
		assert.equal(p.parse("2 - تواريخ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 - توا 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. - تواريخ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. - توا 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2.تواريخ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2.توا 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (snd)", () => {
		const samples = [
			"2 - تواريخ 1:1",
			"2 - توا 1:1",
			"2. - تواريخ 1:1",
			"2. - توا 1:1",
			"2.تواريخ 1:1",
			"2.توا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (snd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (snd)", () => {
		assert.equal(p.parse("عزرا 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("عز 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (snd)", () => {
		const samples = [
			"عزرا 1:1",
			"عز 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (snd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (snd)", () => {
		assert.equal(p.parse("نحمياہ 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("نحم 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (snd)", () => {
		const samples = [
			"نحمياہ 1:1",
			"نحم 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (snd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (snd)", () => {
		assert.equal(p.parse("آستر 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("آس 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (snd)", () => {
		const samples = [
			"آستر 1:1",
			"آس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (snd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (snd)", () => {
		assert.equal(p.parse("ايوب 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("ايو 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (snd)", () => {
		const samples = [
			"ايوب 1:1",
			"ايو 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (snd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (snd)", () => {
		assert.equal(p.parse("زبور 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("زب 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (snd)", () => {
		const samples = [
			"زبور 1:1",
			"زب 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (snd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (snd)", () => {
		assert.equal(p.parse("چوڻيون 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("چوڻ 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("مثل 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (snd)", () => {
		const samples = [
			"چوڻيون 1:1",
			"چوڻ 1:1",
			"مثل 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (snd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (snd)", () => {
		assert.equal(p.parse("واعظ 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("وا 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (snd)", () => {
		const samples = [
			"واعظ 1:1",
			"وا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (snd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (snd)", () => {
		assert.equal(p.parse("راڳن جو راڳ 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("راڳ 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("را 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (snd)", () => {
		const samples = [
			"راڳن جو راڳ 1:1",
			"راڳ 1:1",
			"را 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (snd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (snd)", () => {
		assert.equal(p.parse("يرمياہ 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("ير 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (snd)", () => {
		const samples = [
			"يرمياہ 1:1",
			"ير 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (snd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (snd)", () => {
		assert.equal(p.parse("حزقي ايل 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("حزقي‌ايل 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("حز 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (snd)", () => {
		const samples = [
			"حزقي ايل 1:1",
			"حزقي‌ايل 1:1",
			"حز 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (snd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (snd)", () => {
		assert.equal(p.parse("داني ايل 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("دانيال 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("دان 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (snd)", () => {
		const samples = [
			"داني ايل 1:1",
			"دانيال 1:1",
			"دان 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (snd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (snd)", () => {
		assert.equal(p.parse("هوسيع 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("هوس 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (snd)", () => {
		const samples = [
			"هوسيع 1:1",
			"هوس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (snd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (snd)", () => {
		assert.equal(p.parse("يوايل 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("يوا 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (snd)", () => {
		const samples = [
			"يوايل 1:1",
			"يوا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (snd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (snd)", () => {
		assert.equal(p.parse("عاموس 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("عا 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (snd)", () => {
		const samples = [
			"عاموس 1:1",
			"عا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (snd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (snd)", () => {
		assert.equal(p.parse("عبدياہ 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("عبد 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (snd)", () => {
		const samples = [
			"عبدياہ 1:1",
			"عبد 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (snd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (snd)", () => {
		assert.equal(p.parse("يوناہ 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("يونس 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("يون 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (snd)", () => {
		const samples = [
			"يوناہ 1:1",
			"يونس 1:1",
			"يون 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (snd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (snd)", () => {
		assert.equal(p.parse("ميڪاہ 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("ميڪ 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (snd)", () => {
		const samples = [
			"ميڪاہ 1:1",
			"ميڪ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (snd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (snd)", () => {
		assert.equal(p.parse("ناحوم 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("ناح 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (snd)", () => {
		const samples = [
			"ناحوم 1:1",
			"ناح 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (snd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (snd)", () => {
		assert.equal(p.parse("حبقوق 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("حبق 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (snd)", () => {
		const samples = [
			"حبقوق 1:1",
			"حبق 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (snd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (snd)", () => {
		assert.equal(p.parse("صفنياہ 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("صف 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (snd)", () => {
		const samples = [
			"صفنياہ 1:1",
			"صف 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (snd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (snd)", () => {
		assert.equal(p.parse("حجيءَ 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("حجي 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (snd)", () => {
		const samples = [
			"حجيءَ 1:1",
			"حجي 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (snd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (snd)", () => {
		assert.equal(p.parse("ذڪرياہ 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("زڪرياہ 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("ذڪ 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("زڪ 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (snd)", () => {
		const samples = [
			"ذڪرياہ 1:1",
			"زڪرياہ 1:1",
			"ذڪ 1:1",
			"زڪ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (snd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (snd)", () => {
		assert.equal(p.parse("ملاڪيءَ 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("ملاڪي 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("ملا 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (snd)", () => {
		const samples = [
			"ملاڪيءَ 1:1",
			"ملاڪي 1:1",
			"ملا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (snd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (snd)", () => {
		assert.equal(p.parse("متي 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("مت 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (snd)", () => {
		const samples = [
			"متي 1:1",
			"مت 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (snd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (snd)", () => {
		assert.equal(p.parse("مرقس 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("مر 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (snd)", () => {
		const samples = [
			"مرقس 1:1",
			"مر 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (snd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (snd)", () => {
		assert.equal(p.parse("لوقا 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("लूका 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("لو 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (snd)", () => {
		const samples = [
			"لوقا 1:1",
			"लूका 1:1",
			"لو 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (snd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (snd)", () => {
		assert.equal(p.parse("1.يوحنا 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1.يو 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 - يوحنا 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 - يو 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. - يوحنا 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. - يو 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (snd)", () => {
		const samples = [
			"1.يوحنا 1:1",
			"1.يو 1:1",
			"1 - يوحنا 1:1",
			"1 - يو 1:1",
			"1. - يوحنا 1:1",
			"1. - يو 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (snd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (snd)", () => {
		assert.equal(p.parse("2.يوحنا 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2.يو 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 - يوحنا 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 - يو 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. - يوحنا 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. - يو 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (snd)", () => {
		const samples = [
			"2.يوحنا 1:1",
			"2.يو 1:1",
			"2 - يوحنا 1:1",
			"2 - يو 1:1",
			"2. - يوحنا 1:1",
			"2. - يو 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (snd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (snd)", () => {
		assert.equal(p.parse("3 - يوحنا 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3.يوحنا 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 - يو 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3.يو 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (snd)", () => {
		const samples = [
			"3 - يوحنا 1:1",
			"3.يوحنا 1:1",
			"3 - يو 1:1",
			"3.يو 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (snd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (snd)", () => {
		assert.equal(p.parse("يوحنا 1:1").osis(), "John.1.1");
		assert.equal(p.parse("يو 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (snd)", () => {
		const samples = [
			"يوحنا 1:1",
			"يو 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (snd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (snd)", () => {
		assert.equal(p.parse("رسولن جا ڪم 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("سنتن جا ڪم 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("رس 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("سن 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (snd)", () => {
		const samples = [
			"رسولن جا ڪم 1:1",
			"سنتن جا ڪم 1:1",
			"رس 1:1",
			"سن 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (snd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (snd)", () => {
		assert.equal(p.parse("رومين 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("رو 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (snd)", () => {
		const samples = [
			"رومين 1:1",
			"رو 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (snd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (snd)", () => {
		assert.equal(p.parse("1 - ڪرنٿين 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 - ڪر 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. - ڪرنٿين 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. - ڪر 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1.ڪرنٿين 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1.ڪر 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (snd)", () => {
		const samples = [
			"1 - ڪرنٿين 1:1",
			"1 - ڪر 1:1",
			"1. - ڪرنٿين 1:1",
			"1. - ڪر 1:1",
			"1.ڪرنٿين 1:1",
			"1.ڪر 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (snd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (snd)", () => {
		assert.equal(p.parse("2 - ڪرنٿين 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 - ڪر 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. - ڪرنٿين 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. - ڪر 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2.ڪرنٿين 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2.ڪر 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (snd)", () => {
		const samples = [
			"2 - ڪرنٿين 1:1",
			"2 - ڪر 1:1",
			"2. - ڪرنٿين 1:1",
			"2. - ڪر 1:1",
			"2.ڪرنٿين 1:1",
			"2.ڪر 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (snd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (snd)", () => {
		assert.equal(p.parse("ڪلسين 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("ڪل 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (snd)", () => {
		const samples = [
			"ڪلسين 1:1",
			"ڪل 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (snd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (snd)", () => {
		assert.equal(p.parse("گلتين 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("گل 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (snd)", () => {
		const samples = [
			"گلتين 1:1",
			"گل 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (snd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (snd)", () => {
		assert.equal(p.parse("اِفسين 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("افسين 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("اف 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (snd)", () => {
		const samples = [
			"اِفسين 1:1",
			"افسين 1:1",
			"اف 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (snd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (snd)", () => {
		assert.equal(p.parse("فلپين 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("فلپ 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (snd)", () => {
		const samples = [
			"فلپين 1:1",
			"فلپ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (snd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (snd)", () => {
		assert.equal(p.parse("1 - ٿسلونيڪين 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 - ٿس 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. - ٿسلونيڪين 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. - ٿس 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1.ٿسلونيڪين 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1.ٿس 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (snd)", () => {
		const samples = [
			"1 - ٿسلونيڪين 1:1",
			"1 - ٿس 1:1",
			"1. - ٿسلونيڪين 1:1",
			"1. - ٿس 1:1",
			"1.ٿسلونيڪين 1:1",
			"1.ٿس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (snd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (snd)", () => {
		assert.equal(p.parse("2 - ٿسلونيڪين 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 - ٿس 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. - ٿسلونيڪين 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. - ٿس 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2.ٿسلونيڪين 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2.ٿس 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (snd)", () => {
		const samples = [
			"2 - ٿسلونيڪين 1:1",
			"2 - ٿس 1:1",
			"2. - ٿسلونيڪين 1:1",
			"2. - ٿس 1:1",
			"2.ٿسلونيڪين 1:1",
			"2.ٿس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (snd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (snd)", () => {
		assert.equal(p.parse("1 - تيمٿيس 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 - تيم 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. - تيمٿيس 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. - تيم 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1.تيمٿيس 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1.تيم 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1.تم 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (snd)", () => {
		const samples = [
			"1 - تيمٿيس 1:1",
			"1 - تيم 1:1",
			"1. - تيمٿيس 1:1",
			"1. - تيم 1:1",
			"1.تيمٿيس 1:1",
			"1.تيم 1:1",
			"1.تم 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (snd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (snd)", () => {
		assert.equal(p.parse("2 - تيمٿيس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 - تيم 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. - تيمٿيس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. - تيم 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2.تيمٿيس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2.تيم 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2.تم 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (snd)", () => {
		const samples = [
			"2 - تيمٿيس 1:1",
			"2 - تيم 1:1",
			"2. - تيمٿيس 1:1",
			"2. - تيم 1:1",
			"2.تيمٿيس 1:1",
			"2.تيم 1:1",
			"2.تم 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (snd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (snd)", () => {
		assert.equal(p.parse("طيطس 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("طيط 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (snd)", () => {
		const samples = [
			"طيطس 1:1",
			"طيط 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (snd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (snd)", () => {
		assert.equal(p.parse("فليمون 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("فل 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (snd)", () => {
		const samples = [
			"فليمون 1:1",
			"فل 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (snd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (snd)", () => {
		assert.equal(p.parse("عبرانين 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("عبر 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (snd)", () => {
		const samples = [
			"عبرانين 1:1",
			"عبر 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (snd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (snd)", () => {
		assert.equal(p.parse("يعقوب 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("يع 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (snd)", () => {
		const samples = [
			"يعقوب 1:1",
			"يع 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (snd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (snd)", () => {
		assert.equal(p.parse("1 - پطرس 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 - پط 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. - پطرس 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. - پط 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1.پطرس 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1.پط 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (snd)", () => {
		const samples = [
			"1 - پطرس 1:1",
			"1 - پط 1:1",
			"1. - پطرس 1:1",
			"1. - پط 1:1",
			"1.پطرس 1:1",
			"1.پط 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (snd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (snd)", () => {
		assert.equal(p.parse("2 - پطرس 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 - پط 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. - پطرس 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. - پط 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2.پطرس 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2.پط 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (snd)", () => {
		const samples = [
			"2 - پطرس 1:1",
			"2 - پط 1:1",
			"2. - پطرس 1:1",
			"2. - پط 1:1",
			"2.پطرس 1:1",
			"2.پط 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (snd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (snd)", () => {
		assert.equal(p.parse("يهوداهہ 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("يهوداہ 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("يهو 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (snd)", () => {
		const samples = [
			"يهوداهہ 1:1",
			"يهوداہ 1:1",
			"يهو 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (snd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (snd)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1.يوحنا - 3 - يوحنا").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1.يوحنا – 3 - يوحنا").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1.يوحنا — 3 - يوحنا").osis(), "1John.1-3John.1");
	});
});
