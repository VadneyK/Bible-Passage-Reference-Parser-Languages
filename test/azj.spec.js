import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/azj.js";

describe("Localized book Gen (azj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (azj)", () => {
		assert.equal(p.parse("Yaradılış 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Yar. 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (azj)", () => {
		const samples = [
			"Yaradılış 1:1",
			"Yar. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (azj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (azj)", () => {
		assert.equal(p.parse("Çıxış 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Çıx. 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (azj)", () => {
		const samples = [
			"Çıxış 1:1",
			"Çıx. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (azj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (azj)", () => {
		assert.equal(p.parse("Levililər 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lev. 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (azj)", () => {
		const samples = [
			"Levililər 1:1",
			"Lev. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (azj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (azj)", () => {
		assert.equal(p.parse("Saylar 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Say. 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (azj)", () => {
		const samples = [
			"Saylar 1:1",
			"Say. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (azj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (azj)", () => {
		assert.equal(p.parse("Mərsiyələr 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Mərs. 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (azj)", () => {
		const samples = [
			"Mərsiyələr 1:1",
			"Mərs. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (azj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (azj)", () => {
		assert.equal(p.parse("Vəhy 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (azj)", () => {
		const samples = [
			"Vəhy 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (azj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (azj)", () => {
		assert.equal(p.parse("Qanunun Təkrarı 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Qanun. 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (azj)", () => {
		const samples = [
			"Qanunun Təkrarı 1:1",
			"Qanun. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (azj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (azj)", () => {
		assert.equal(p.parse("Yeşua 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (azj)", () => {
		const samples = [
			"Yeşua 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (azj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (azj)", () => {
		assert.equal(p.parse("Hakimlər 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Hak. 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (azj)", () => {
		const samples = [
			"Hakimlər 1:1",
			"Hak. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (azj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (azj)", () => {
		assert.equal(p.parse("Rut 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (azj)", () => {
		const samples = [
			"Rut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (azj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (azj)", () => {
		assert.equal(p.parse("Yeşaya 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Yeş. 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (azj)", () => {
		const samples = [
			"Yeşaya 1:1",
			"Yeş. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (azj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (azj)", () => {
		assert.equal(p.parse("1 Şamuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Şamuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Birinci Şamuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Birinci. Şamuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Şam. 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (azj)", () => {
		const samples = [
			"1 Şamuel 1:1",
			"1. Şamuel 1:1",
			"Birinci Şamuel 1:1",
			"Birinci. Şamuel 1:1",
			"1Şam. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (azj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (azj)", () => {
		assert.equal(p.parse("2 Şamuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Şamuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("İkinci Şamuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("İkinci. Şamuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Şam. 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (azj)", () => {
		const samples = [
			"2 Şamuel 1:1",
			"2. Şamuel 1:1",
			"İkinci Şamuel 1:1",
			"İkinci. Şamuel 1:1",
			"2Şam. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (azj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (azj)", () => {
		assert.equal(p.parse("1 Padşahlar 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Padşahlar 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Birinci Padşahlar 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Birinci. Padşahlar 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Pad. 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (azj)", () => {
		const samples = [
			"1 Padşahlar 1:1",
			"1. Padşahlar 1:1",
			"Birinci Padşahlar 1:1",
			"Birinci. Padşahlar 1:1",
			"1Pad. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (azj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (azj)", () => {
		assert.equal(p.parse("2 Padşahlar 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Padşahlar 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("İkinci Padşahlar 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("İkinci. Padşahlar 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Pad. 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (azj)", () => {
		const samples = [
			"2 Padşahlar 1:1",
			"2. Padşahlar 1:1",
			"İkinci Padşahlar 1:1",
			"İkinci. Padşahlar 1:1",
			"2Pad. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (azj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (azj)", () => {
		assert.equal(p.parse("1 Salnamələr 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Salnamələr 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Birinci Salnamələr 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Birinci. Salnamələr 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Saln. 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (azj)", () => {
		const samples = [
			"1 Salnamələr 1:1",
			"1. Salnamələr 1:1",
			"Birinci Salnamələr 1:1",
			"Birinci. Salnamələr 1:1",
			"1Saln. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (azj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (azj)", () => {
		assert.equal(p.parse("2 Salnamələr 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Salnamələr 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("İkinci Salnamələr 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("İkinci. Salnamələr 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Saln. 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (azj)", () => {
		const samples = [
			"2 Salnamələr 1:1",
			"2. Salnamələr 1:1",
			"İkinci Salnamələr 1:1",
			"İkinci. Salnamələr 1:1",
			"2Saln. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (azj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (azj)", () => {
		assert.equal(p.parse("Ezr. 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezra 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (azj)", () => {
		const samples = [
			"Ezr. 1:1",
			"Ezra 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (azj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (azj)", () => {
		assert.equal(p.parse("Nehemya 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh. 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (azj)", () => {
		const samples = [
			"Nehemya 1:1",
			"Neh. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (azj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (azj)", () => {
		assert.equal(p.parse("Ester 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Est. 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (azj)", () => {
		const samples = [
			"Ester 1:1",
			"Est. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (azj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (azj)", () => {
		assert.equal(p.parse("Əyyub 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Əyy. 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (azj)", () => {
		const samples = [
			"Əyyub 1:1",
			"Əyy. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (azj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (azj)", () => {
		assert.equal(p.parse("Zəbur 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Zəb. 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (azj)", () => {
		const samples = [
			"Zəbur 1:1",
			"Zəb. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (azj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (azj)", () => {
		assert.equal(p.parse("Süleymanın Məsəlləri 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Sül. 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (azj)", () => {
		const samples = [
			"Süleymanın Məsəlləri 1:1",
			"Sül. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (azj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (azj)", () => {
		assert.equal(p.parse("Vaiz 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (azj)", () => {
		const samples = [
			"Vaiz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (azj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (azj)", () => {
		assert.equal(p.parse("Nəğmələr Nəğməsi 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Nəğ. 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (azj)", () => {
		const samples = [
			"Nəğmələr Nəğməsi 1:1",
			"Nəğ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (azj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (azj)", () => {
		assert.equal(p.parse("Yeremya 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Yer. 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (azj)", () => {
		const samples = [
			"Yeremya 1:1",
			"Yer. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (azj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (azj)", () => {
		assert.equal(p.parse("Yezekel 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Yez. 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (azj)", () => {
		const samples = [
			"Yezekel 1:1",
			"Yez. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (azj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (azj)", () => {
		assert.equal(p.parse("Daniel 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan. 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (azj)", () => {
		const samples = [
			"Daniel 1:1",
			"Dan. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (azj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (azj)", () => {
		assert.equal(p.parse("Huşə 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (azj)", () => {
		const samples = [
			"Huşə 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (azj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (azj)", () => {
		assert.equal(p.parse("Yoel 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (azj)", () => {
		const samples = [
			"Yoel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (azj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (azj)", () => {
		assert.equal(p.parse("Amos 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (azj)", () => {
		const samples = [
			"Amos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (azj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (azj)", () => {
		assert.equal(p.parse("Avdiya 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Avd. 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (azj)", () => {
		const samples = [
			"Avdiya 1:1",
			"Avd. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (azj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (azj)", () => {
		assert.equal(p.parse("Yunus 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Yun. 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (azj)", () => {
		const samples = [
			"Yunus 1:1",
			"Yun. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (azj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (azj)", () => {
		assert.equal(p.parse("Mikeya 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mik. 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (azj)", () => {
		const samples = [
			"Mikeya 1:1",
			"Mik. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (azj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (azj)", () => {
		assert.equal(p.parse("Nahum 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah. 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (azj)", () => {
		const samples = [
			"Nahum 1:1",
			"Nah. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (azj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (azj)", () => {
		assert.equal(p.parse("Habaqquq 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab. 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (azj)", () => {
		const samples = [
			"Habaqquq 1:1",
			"Hab. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (azj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (azj)", () => {
		assert.equal(p.parse("Sefanya 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sef. 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (azj)", () => {
		const samples = [
			"Sefanya 1:1",
			"Sef. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (azj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (azj)", () => {
		assert.equal(p.parse("Haqqay 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Haq. 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (azj)", () => {
		const samples = [
			"Haqqay 1:1",
			"Haq. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (azj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (azj)", () => {
		assert.equal(p.parse("Zəkəriyyə 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zək. 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (azj)", () => {
		const samples = [
			"Zəkəriyyə 1:1",
			"Zək. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (azj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (azj)", () => {
		assert.equal(p.parse("Malaki 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal. 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (azj)", () => {
		const samples = [
			"Malaki 1:1",
			"Mal. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (azj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (azj)", () => {
		assert.equal(p.parse("Matta 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat. 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (azj)", () => {
		const samples = [
			"Matta 1:1",
			"Mat. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (azj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (azj)", () => {
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (azj)", () => {
		const samples = [
			"Mark 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (azj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (azj)", () => {
		assert.equal(p.parse("Luka 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (azj)", () => {
		const samples = [
			"Luka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (azj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (azj)", () => {
		assert.equal(p.parse("1Yəh. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yəhya 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yəhya 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Birinci Yəhya 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Birinci. Yəhya 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (azj)", () => {
		const samples = [
			"1Yəh. 1:1",
			"1 Yəhya 1:1",
			"1. Yəhya 1:1",
			"Birinci Yəhya 1:1",
			"Birinci. Yəhya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (azj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (azj)", () => {
		assert.equal(p.parse("2Yəh. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yəhya 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yəhya 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("İkinci Yəhya 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("İkinci. Yəhya 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (azj)", () => {
		const samples = [
			"2Yəh. 1:1",
			"2 Yəhya 1:1",
			"2. Yəhya 1:1",
			"İkinci Yəhya 1:1",
			"İkinci. Yəhya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (azj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (azj)", () => {
		assert.equal(p.parse("3 Yəhya 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Yəh. 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (azj)", () => {
		const samples = [
			"3 Yəhya 1:1",
			"3Yəh. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (azj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (azj)", () => {
		assert.equal(p.parse("Yəhya 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yəh. 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (azj)", () => {
		const samples = [
			"Yəhya 1:1",
			"Yəh. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (azj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (azj)", () => {
		assert.equal(p.parse("Həvarilərin İşləri 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Həv. 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (azj)", () => {
		const samples = [
			"Həvarilərin İşləri 1:1",
			"Həv. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (azj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (azj)", () => {
		assert.equal(p.parse("Romalılara 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom. 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (azj)", () => {
		const samples = [
			"Romalılara 1:1",
			"Rom. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (azj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (azj)", () => {
		assert.equal(p.parse("1 Korinflilərə 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korinflilərə 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Birinci Korinflilərə 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Birinci. Korinflilərə 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Kor. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (azj)", () => {
		const samples = [
			"1 Korinflilərə 1:1",
			"1. Korinflilərə 1:1",
			"Birinci Korinflilərə 1:1",
			"Birinci. Korinflilərə 1:1",
			"1Kor. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (azj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (azj)", () => {
		assert.equal(p.parse("2 Korinflilərə 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korinflilərə 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("İkinci Korinflilərə 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("İkinci. Korinflilərə 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Kor. 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (azj)", () => {
		const samples = [
			"2 Korinflilərə 1:1",
			"2. Korinflilərə 1:1",
			"İkinci Korinflilərə 1:1",
			"İkinci. Korinflilərə 1:1",
			"2Kor. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (azj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (azj)", () => {
		assert.equal(p.parse("Kolosselilərə 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol. 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (azj)", () => {
		const samples = [
			"Kolosselilərə 1:1",
			"Kol. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (azj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (azj)", () => {
		assert.equal(p.parse("Qalatiyalılara 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Qal. 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (azj)", () => {
		const samples = [
			"Qalatiyalılara 1:1",
			"Qal. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (azj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (azj)", () => {
		assert.equal(p.parse("Efeslilərə 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ef. 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (azj)", () => {
		const samples = [
			"Efeslilərə 1:1",
			"Ef. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (azj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (azj)", () => {
		assert.equal(p.parse("Filipililərə 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Flp. 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (azj)", () => {
		const samples = [
			"Filipililərə 1:1",
			"Flp. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (azj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (azj)", () => {
		assert.equal(p.parse("1 Saloniklilərə 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Saloniklilərə 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Birinci Saloniklilərə 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Birinci. Saloniklilərə 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Sal. 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (azj)", () => {
		const samples = [
			"1 Saloniklilərə 1:1",
			"1. Saloniklilərə 1:1",
			"Birinci Saloniklilərə 1:1",
			"Birinci. Saloniklilərə 1:1",
			"1Sal. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (azj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (azj)", () => {
		assert.equal(p.parse("2 Saloniklilərə 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Saloniklilərə 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("İkinci Saloniklilərə 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("İkinci. Saloniklilərə 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Sal. 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (azj)", () => {
		const samples = [
			"2 Saloniklilərə 1:1",
			"2. Saloniklilərə 1:1",
			"İkinci Saloniklilərə 1:1",
			"İkinci. Saloniklilərə 1:1",
			"2Sal. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (azj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (azj)", () => {
		assert.equal(p.parse("1 Timoteyə 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoteyə 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Birinci Timoteyə 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Birinci. Timoteyə 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim. 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (azj)", () => {
		const samples = [
			"1 Timoteyə 1:1",
			"1. Timoteyə 1:1",
			"Birinci Timoteyə 1:1",
			"Birinci. Timoteyə 1:1",
			"1Tim. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (azj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (azj)", () => {
		assert.equal(p.parse("2 Timoteyə 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoteyə 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("İkinci Timoteyə 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("İkinci. Timoteyə 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim. 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (azj)", () => {
		const samples = [
			"2 Timoteyə 1:1",
			"2. Timoteyə 1:1",
			"İkinci Timoteyə 1:1",
			"İkinci. Timoteyə 1:1",
			"2Tim. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (azj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (azj)", () => {
		assert.equal(p.parse("Titə 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (azj)", () => {
		const samples = [
			"Titə 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (azj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (azj)", () => {
		assert.equal(p.parse("Filimona 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Flm. 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (azj)", () => {
		const samples = [
			"Filimona 1:1",
			"Flm. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (azj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (azj)", () => {
		assert.equal(p.parse("İbranilərə 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("İbr. 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (azj)", () => {
		const samples = [
			"İbranilərə 1:1",
			"İbr. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (azj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (azj)", () => {
		assert.equal(p.parse("Yaqub 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yaq. 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (azj)", () => {
		const samples = [
			"Yaqub 1:1",
			"Yaq. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (azj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (azj)", () => {
		assert.equal(p.parse("1 Peter 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Peter 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Birinci Peter 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Birinci. Peter 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pet. 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (azj)", () => {
		const samples = [
			"1 Peter 1:1",
			"1. Peter 1:1",
			"Birinci Peter 1:1",
			"Birinci. Peter 1:1",
			"1Pet. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (azj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (azj)", () => {
		assert.equal(p.parse("2 Peter 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Peter 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("İkinci Peter 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("İkinci. Peter 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pet. 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (azj)", () => {
		const samples = [
			"2 Peter 1:1",
			"2. Peter 1:1",
			"İkinci Peter 1:1",
			"İkinci. Peter 1:1",
			"2Pet. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (azj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (azj)", () => {
		assert.equal(p.parse("Yəhuda 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yəhd. 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (azj)", () => {
		const samples = [
			"Yəhuda 1:1",
			"Yəhd. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (azj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (azj)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yəh. - 3 Yəhya").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yəh. – 3 Yəhya").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yəh. — 3 Yəhya").osis(), "1John.1-3John.1");
	});
});
