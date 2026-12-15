import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/heb.js";

describe("Localized book Gen (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (heb)", () => {
		assert.equal(p.parse("בראשית 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("בריאה 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gen 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Bereshit 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Bereishith 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Bereshis 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Genesis 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (heb)", () => {
		const samples = [
			"בראשית 1:1",
			"בריאה 1:1",
			"Gen 1:1",
			"Bereshit 1:1",
			"Bereishith 1:1",
			"Bereshis 1:1",
			"Genesis 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (heb)", () => {
		assert.equal(p.parse("יציאת מצרים 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("יציאה 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Exod 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("שמות 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Shemot 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Shemoth 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Exodus 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (heb)", () => {
		const samples = [
			"יציאת מצרים 1:1",
			"יציאה 1:1",
			"Exod 1:1",
			"שמות 1:1",
			"Shemot 1:1",
			"Shemoth 1:1",
			"Exodus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bel (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bel (heb)", () => {
		assert.equal(p.parse("בל והדרקון 1:1").osis(), "Bel.1.1");
		assert.equal(p.parse("התנין בבבל 1:1").osis(), "Bel.1.1");
		assert.equal(p.parse("Bel 1:1").osis(), "Bel.1.1");
	});
	it("should report the position of the whole reference: Bel (heb)", () => {
		const samples = [
			"בל והדרקון 1:1",
			"התנין בבבל 1:1",
			"Bel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (heb)", () => {
		assert.equal(p.parse("ספר הלוויים 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("ויקרא 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lev 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Vayikra 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Vayiqra 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Leviticus 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (heb)", () => {
		const samples = [
			"ספר הלוויים 1:1",
			"ויקרא 1:1",
			"Lev 1:1",
			"Vayikra 1:1",
			"Vayiqra 1:1",
			"Leviticus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (heb)", () => {
		assert.equal(p.parse("במדבר 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("מניין 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("ספירה 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Num 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Bamidbar 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Numbers 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (heb)", () => {
		const samples = [
			"במדבר 1:1",
			"מניין 1:1",
			"ספירה 1:1",
			"Num 1:1",
			"Bamidbar 1:1",
			"Numbers 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (heb)", () => {
		assert.equal(p.parse("משלי בן סירא 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("משלי בן-סירא 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("ספר בן סירא 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Sir 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (heb)", () => {
		const samples = [
			"משלי בן סירא 1:1",
			"משלי בן-סירא 1:1",
			"ספר בן סירא 1:1",
			"Sir 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (heb)", () => {
		assert.equal(p.parse("חכמת שלמה 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Wis 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (heb)", () => {
		const samples = [
			"חכמת שלמה 1:1",
			"Wis 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (heb)", () => {
		assert.equal(p.parse("קינות 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("איכה 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Lam 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Eichah 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Eikhah 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Ekhah 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Lamentations 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (heb)", () => {
		const samples = [
			"קינות 1:1",
			"איכה 1:1",
			"Lam 1:1",
			"Eichah 1:1",
			"Eikhah 1:1",
			"Ekhah 1:1",
			"Lamentations 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book EpJer (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: EpJer (heb)", () => {
		assert.equal(p.parse("איגרת ירמיהו 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("EpJer 1:1").osis(), "EpJer.1.1");
	});
	it("should report the position of the whole reference: EpJer (heb)", () => {
		const samples = [
			"איגרת ירמיהו 1:1",
			"EpJer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (heb)", () => {
		assert.equal(p.parse("חזון יוחנן 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("ההתגלות 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("התגלות 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Rev 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Hisgalus 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (heb)", () => {
		const samples = [
			"חזון יוחנן 1:1",
			"ההתגלות 1:1",
			"התגלות 1:1",
			"Rev 1:1",
			"Hisgalus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrMan (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrMan (heb)", () => {
		assert.equal(p.parse("תפילת מנשה 1:1").osis(), "PrMan.1.1");
		assert.equal(p.parse("PrMan 1:1").osis(), "PrMan.1.1");
	});
	it("should report the position of the whole reference: PrMan (heb)", () => {
		const samples = [
			"תפילת מנשה 1:1",
			"PrMan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (heb)", () => {
		assert.equal(p.parse("משנה תורה 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("דברים 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deut 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Devarim 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deuteronomy 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (heb)", () => {
		const samples = [
			"משנה תורה 1:1",
			"דברים 1:1",
			"Deut 1:1",
			"Devarim 1:1",
			"Deuteronomy 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (heb)", () => {
		assert.equal(p.parse("יהושע 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Josh 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Yehoshua 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Joshua 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (heb)", () => {
		const samples = [
			"יהושע 1:1",
			"Josh 1:1",
			"Yehoshua 1:1",
			"Joshua 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (heb)", () => {
		assert.equal(p.parse("שופטים 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Judg 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Shoftim 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Shofetim 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("שפטים 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Judges 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (heb)", () => {
		const samples = [
			"שופטים 1:1",
			"Judg 1:1",
			"Shoftim 1:1",
			"Shofetim 1:1",
			"שפטים 1:1",
			"Judges 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (heb)", () => {
		assert.equal(p.parse("Ruth 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("רות 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rut 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (heb)", () => {
		const samples = [
			"Ruth 1:1",
			"רות 1:1",
			"Rut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Esd (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Esd (heb)", () => {
		assert.equal(p.parse("חזון עזרא 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1Esd 1:1").osis(), "1Esd.1.1");
	});
	it("should report the position of the whole reference: 1Esd (heb)", () => {
		const samples = [
			"חזון עזרא 1:1",
			"1Esd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Esd (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Esd (heb)", () => {
		assert.equal(p.parse("עזרא החיצוני 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2Esd 1:1").osis(), "2Esd.1.1");
	});
	it("should report the position of the whole reference: 2Esd (heb)", () => {
		const samples = [
			"עזרא החיצוני 1:1",
			"2Esd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (heb)", () => {
		assert.equal(p.parse("ישעיהו 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("ישעיה 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("ישעה 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isa 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Yeshayahu 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Yeshayah 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isaiah 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (heb)", () => {
		const samples = [
			"ישעיהו 1:1",
			"ישעיה 1:1",
			"ישעה 1:1",
			"Isa 1:1",
			"Yeshayahu 1:1",
			"Yeshayah 1:1",
			"Isaiah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (heb)", () => {
		assert.equal(p.parse("שמואל ב' 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("שמואל ב 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Shmuel II 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Shmuel Bais 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Samuel 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (heb)", () => {
		const samples = [
			"שמואל ב' 1:1",
			"שמואל ב 1:1",
			"2Sam 1:1",
			"Shmuel II 1:1",
			"Shmuel Bais 1:1",
			"2 Samuel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (heb)", () => {
		assert.equal(p.parse("שמואל א' 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("שמואל א 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Shmuel I 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Shmuel Alef 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Samuel 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (heb)", () => {
		const samples = [
			"שמואל א' 1:1",
			"שמואל א 1:1",
			"1Sam 1:1",
			"Shmuel I 1:1",
			"Shmuel Alef 1:1",
			"1 Samuel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (heb)", () => {
		assert.equal(p.parse("מלכים ב' 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("מלכים ב 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Kgs 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Melachim II 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Melakhim II 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Melachim Bais 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Kings 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (heb)", () => {
		const samples = [
			"מלכים ב' 1:1",
			"מלכים ב 1:1",
			"2Kgs 1:1",
			"Melachim II 1:1",
			"Melakhim II 1:1",
			"Melachim Bais 1:1",
			"2 Kings 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (heb)", () => {
		assert.equal(p.parse("מלכים א' 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("מלכים א 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Kgs 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Melachim I 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Melakhim I 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Melachim Alef 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Kings 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (heb)", () => {
		const samples = [
			"מלכים א' 1:1",
			"מלכים א 1:1",
			"1Kgs 1:1",
			"Melachim I 1:1",
			"Melakhim I 1:1",
			"Melachim Alef 1:1",
			"1 Kings 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (heb)", () => {
		assert.equal(p.parse("דברי הימים ב' 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("דברי הימים ב 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Chr 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Divrei Hayamim II 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Divrey Hayamim Bais 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Chronicles 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (heb)", () => {
		const samples = [
			"דברי הימים ב' 1:1",
			"דברי הימים ב 1:1",
			"2Chr 1:1",
			"Divrei Hayamim II 1:1",
			"Divrey Hayamim Bais 1:1",
			"2 Chronicles 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (heb)", () => {
		assert.equal(p.parse("דברי הימים א' 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("דברי הימים א 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Chr 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Divrei Hayamim I 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Divrey Hayamim Alef 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Chronicles 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (heb)", () => {
		const samples = [
			"דברי הימים א' 1:1",
			"דברי הימים א 1:1",
			"1Chr 1:1",
			"Divrei Hayamim I 1:1",
			"Divrey Hayamim Alef 1:1",
			"1 Chronicles 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (heb)", () => {
		assert.equal(p.parse("Ezra 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("עזרא 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (heb)", () => {
		const samples = [
			"Ezra 1:1",
			"עזרא 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (heb)", () => {
		assert.equal(p.parse("נחמיה 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nechemiah 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nechemyah 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nehemiah 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (heb)", () => {
		const samples = [
			"נחמיה 1:1",
			"Neh 1:1",
			"Nechemiah 1:1",
			"Nechemyah 1:1",
			"Nehemiah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book GkEsth (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (heb)", () => {
		assert.equal(p.parse("תוספות למגילת אסתר 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("GkEsth 1:1").osis(), "GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (heb)", () => {
		const samples = [
			"תוספות למגילת אסתר 1:1",
			"GkEsth 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (heb)", () => {
		assert.equal(p.parse("אסתר, כולל פרקים גנוזים 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Esth 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("אסתר 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Esther 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (heb)", () => {
		const samples = [
			"אסתר, כולל פרקים גנוזים 1:1",
			"Esth 1:1",
			"אסתר 1:1",
			"Esther 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (heb)", () => {
		assert.equal(p.parse("איוב 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Job 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Iyov 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (heb)", () => {
		const samples = [
			"איוב 1:1",
			"Job 1:1",
			"Iyov 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (heb)", () => {
		assert.equal(p.parse("תהלים 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Psalm 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Psalms 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("מזמורים 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("תהילים 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Ps 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Tehillim 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (heb)", () => {
		const samples = [
			"תהלים 1:1",
			"Psalm 1:1",
			"Psalms 1:1",
			"מזמורים 1:1",
			"תהילים 1:1",
			"Ps 1:1",
			"Tehillim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrAzar (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrAzar (heb)", () => {
		assert.equal(p.parse("תפילת עזריה בתוך הכבשן 1:1").osis(), "PrAzar.1.1");
		assert.equal(p.parse("תפילת עזריה 1:1").osis(), "PrAzar.1.1");
		assert.equal(p.parse("PrAzar 1:1").osis(), "PrAzar.1.1");
	});
	it("should report the position of the whole reference: PrAzar (heb)", () => {
		const samples = [
			"תפילת עזריה בתוך הכבשן 1:1",
			"תפילת עזריה 1:1",
			"PrAzar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (heb)", () => {
		assert.equal(p.parse("פתגמים 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("משלים 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Prov 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("משלי 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Mishlei 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Mishle 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Proverbs 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (heb)", () => {
		const samples = [
			"פתגמים 1:1",
			"משלים 1:1",
			"Prov 1:1",
			"משלי 1:1",
			"Mishlei 1:1",
			"Mishle 1:1",
			"Proverbs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (heb)", () => {
		assert.equal(p.parse("המקהיל 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("המרצה 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eccl 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("קהלת 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Kohelet 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Qoheleth 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ecclesiastes 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (heb)", () => {
		const samples = [
			"המקהיל 1:1",
			"המרצה 1:1",
			"Eccl 1:1",
			"קהלת 1:1",
			"Kohelet 1:1",
			"Qoheleth 1:1",
			"Ecclesiastes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book SgThree (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: SgThree (heb)", () => {
		assert.equal(p.parse("שירת שלושת הנערים בכבשן 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("SgThree 1:1").osis(), "SgThree.1.1");
	});
	it("should report the position of the whole reference: SgThree (heb)", () => {
		const samples = [
			"שירת שלושת הנערים בכבשן 1:1",
			"SgThree 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (heb)", () => {
		assert.equal(p.parse("שיר השירים 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("שירי שלמה 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Song 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Shir Hashirim 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Shir Ha-Shirim 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("The Song of Songs 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (heb)", () => {
		const samples = [
			"שיר השירים 1:1",
			"שירי שלמה 1:1",
			"Song 1:1",
			"Shir Hashirim 1:1",
			"Shir Ha-Shirim 1:1",
			"The Song of Songs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (heb)", () => {
		assert.equal(p.parse("ירמיהו 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("ירמיה 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Yirmiyahu 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Yirmyah 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Yirmeyah 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jeremiah 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (heb)", () => {
		const samples = [
			"ירמיהו 1:1",
			"ירמיה 1:1",
			"Jer 1:1",
			"Yirmiyahu 1:1",
			"Yirmyah 1:1",
			"Yirmeyah 1:1",
			"Jeremiah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (heb)", () => {
		assert.equal(p.parse("יחזקאל 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezek 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Yechezqel 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Yechezkel 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezekiel 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (heb)", () => {
		const samples = [
			"יחזקאל 1:1",
			"Ezek 1:1",
			"Yechezqel 1:1",
			"Yechezkel 1:1",
			"Ezekiel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (heb)", () => {
		assert.equal(p.parse("דניאל 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Daniel 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (heb)", () => {
		const samples = [
			"דניאל 1:1",
			"Dan 1:1",
			"Daniel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (heb)", () => {
		assert.equal(p.parse("הושע 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hoshea 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hosea 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (heb)", () => {
		const samples = [
			"הושע 1:1",
			"Hos 1:1",
			"Hoshea 1:1",
			"Hosea 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (heb)", () => {
		assert.equal(p.parse("Joel 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("יואל 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Yoel 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (heb)", () => {
		const samples = [
			"Joel 1:1",
			"יואל 1:1",
			"Yoel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (heb)", () => {
		assert.equal(p.parse("Amos 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("עמוס 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (heb)", () => {
		const samples = [
			"Amos 1:1",
			"עמוס 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (heb)", () => {
		assert.equal(p.parse("עובדיה 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("עבדיה 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obad 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Ovadiah 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Ovadyah 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obadiah 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (heb)", () => {
		const samples = [
			"עובדיה 1:1",
			"עבדיה 1:1",
			"Obad 1:1",
			"Ovadiah 1:1",
			"Ovadyah 1:1",
			"Obadiah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (heb)", () => {
		assert.equal(p.parse("Jonah 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("יונה 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Yonah 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (heb)", () => {
		const samples = [
			"Jonah 1:1",
			"יונה 1:1",
			"Yonah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (heb)", () => {
		assert.equal(p.parse("מיכה 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mic 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Michah 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mikhah 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Michoh 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Micah 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (heb)", () => {
		const samples = [
			"מיכה 1:1",
			"Mic 1:1",
			"Michah 1:1",
			"Mikhah 1:1",
			"Michoh 1:1",
			"Micah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (heb)", () => {
		assert.equal(p.parse("נחום 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nachum 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nahum 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (heb)", () => {
		const samples = [
			"נחום 1:1",
			"Nah 1:1",
			"Nachum 1:1",
			"Nahum 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (heb)", () => {
		assert.equal(p.parse("חבקוק 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Chavakuk 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Chavaqquq 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Chabakuk 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Habakkuk 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (heb)", () => {
		const samples = [
			"חבקוק 1:1",
			"Hab 1:1",
			"Chavakuk 1:1",
			"Chavaqquq 1:1",
			"Chabakuk 1:1",
			"Habakkuk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (heb)", () => {
		assert.equal(p.parse("צפניה 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zeph 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Tzefaniah 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Tzefanyah 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zephaniah 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (heb)", () => {
		const samples = [
			"צפניה 1:1",
			"Zeph 1:1",
			"Tzefaniah 1:1",
			"Tzefanyah 1:1",
			"Zephaniah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (heb)", () => {
		assert.equal(p.parse("Hag 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("חגי 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Chaggai 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Haggai 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (heb)", () => {
		const samples = [
			"Hag 1:1",
			"חגי 1:1",
			"Chaggai 1:1",
			"Haggai 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (heb)", () => {
		assert.equal(p.parse("זכריה 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zech 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zechariah 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zecharyah 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (heb)", () => {
		const samples = [
			"זכריה 1:1",
			"Zech 1:1",
			"Zechariah 1:1",
			"Zecharyah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (heb)", () => {
		assert.equal(p.parse("מלאכי 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Malachi 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (heb)", () => {
		const samples = [
			"מלאכי 1:1",
			"Mal 1:1",
			"Malachi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (heb)", () => {
		assert.equal(p.parse("הבשורה הקדושה על-פי מתי 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("הבשורה על פי מתי 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("הבשורה על-פי מתי 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("הבשורה לפי מתי 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matt 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("מתי 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mattityahu 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (heb)", () => {
		const samples = [
			"הבשורה הקדושה על-פי מתי 1:1",
			"הבשורה על פי מתי 1:1",
			"הבשורה על-פי מתי 1:1",
			"הבשורה לפי מתי 1:1",
			"Matt 1:1",
			"מתי 1:1",
			"Mattityahu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (heb)", () => {
		assert.equal(p.parse("הבשורה על פי מרקוס 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("הבשורה על-פי מרקוס 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("מרקוס 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Markos 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (heb)", () => {
		const samples = [
			"הבשורה על פי מרקוס 1:1",
			"הבשורה על-פי מרקוס 1:1",
			"מרקוס 1:1",
			"Mark 1:1",
			"Markos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (heb)", () => {
		assert.equal(p.parse("הבשורה על-פי לוקאס 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("הבשורה על פי לוקס 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("הבשורה על-פי לוקס 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luke 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("לוקס 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lukas 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (heb)", () => {
		const samples = [
			"הבשורה על-פי לוקאס 1:1",
			"הבשורה על פי לוקס 1:1",
			"הבשורה על-פי לוקס 1:1",
			"Luke 1:1",
			"לוקס 1:1",
			"Lukas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (heb)", () => {
		assert.equal(p.parse("אגרתו הראשונה של יוחנן השליח 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("אגרתו הראשונה של יוחנן השלי 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("איגרת יוחנן הראשונה 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("הראשונה יוחנן 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1John 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Yochanan I 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("הראשונה של יוחנן 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("הראשונה ליוחנן 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (heb)", () => {
		const samples = [
			"אגרתו הראשונה של יוחנן השליח 1:1",
			"אגרתו הראשונה של יוחנן השלי 1:1",
			"איגרת יוחנן הראשונה 1:1",
			"הראשונה יוחנן 1:1",
			"1John 1:1",
			"Yochanan I 1:1",
			"הראשונה של יוחנן 1:1",
			"הראשונה ליוחנן 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (heb)", () => {
		assert.equal(p.parse("אגרתו השנייה של יוחנן השליח 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("איגרת יוחנן השנייה 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("השנייה יוחנן 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2John 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Yochanan II 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("השנייה של יוחנן 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("השניה ליוחנן 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (heb)", () => {
		const samples = [
			"אגרתו השנייה של יוחנן השליח 1:1",
			"איגרת יוחנן השנייה 1:1",
			"השנייה יוחנן 1:1",
			"2John 1:1",
			"Yochanan II 1:1",
			"השנייה של יוחנן 1:1",
			"השניה ליוחנן 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (heb)", () => {
		assert.equal(p.parse("אגרתו השלישית של יוחנן השליח 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("אגרתו השלישית של יוחנן השלי 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("איגרת יוחנן השלישית 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("השלישית יוחנן 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3John 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Yochanan III 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("השלישית של יוחנן 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("השלישית ליוחנן 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (heb)", () => {
		const samples = [
			"אגרתו השלישית של יוחנן השליח 1:1",
			"אגרתו השלישית של יוחנן השלי 1:1",
			"איגרת יוחנן השלישית 1:1",
			"השלישית יוחנן 1:1",
			"3John 1:1",
			"Yochanan III 1:1",
			"השלישית של יוחנן 1:1",
			"השלישית ליוחנן 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (heb)", () => {
		assert.equal(p.parse("הבשורה על פי יוחנן 1:1").osis(), "John.1.1");
		assert.equal(p.parse("הבשורה על-פי יוחנן 1:1").osis(), "John.1.1");
		assert.equal(p.parse("יוחנן 1:1").osis(), "John.1.1");
		assert.equal(p.parse("John 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yochanan 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (heb)", () => {
		const samples = [
			"הבשורה על פי יוחנן 1:1",
			"הבשורה על-פי יוחנן 1:1",
			"יוחנן 1:1",
			"John 1:1",
			"Yochanan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (heb)", () => {
		assert.equal(p.parse("מעשי השליחים 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Acts 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Gevurot 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (heb)", () => {
		const samples = [
			"מעשי השליחים 1:1",
			"Acts 1:1",
			"Gevurot 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (heb)", () => {
		assert.equal(p.parse("אגרת פולוס השליח אל-הרומיים 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("האיגרת אל הרומאים 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("אל הרומאים 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("אל הרומיים 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("אל הרומים 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Kehillah in Rome 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (heb)", () => {
		const samples = [
			"אגרת פולוס השליח אל-הרומיים 1:1",
			"האיגרת אל הרומאים 1:1",
			"אל הרומאים 1:1",
			"אל הרומיים 1:1",
			"אל הרומים 1:1",
			"Rom 1:1",
			"Kehillah in Rome 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (heb)", () => {
		assert.equal(p.parse("אגרת פולוס השנייה אל-הקורנתים 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("אגרת פולוס השנייה אל-הקורינ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("האיגרת השנייה אל הקורינתים 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("השנייה אל הקורינתים 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("השנייה אל הקורנתים 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Cor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Kehillah in Corinth II 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("השניה אל הקורינתים 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (heb)", () => {
		const samples = [
			"אגרת פולוס השנייה אל-הקורנתים 1:1",
			"אגרת פולוס השנייה אל-הקורינ 1:1",
			"האיגרת השנייה אל הקורינתים 1:1",
			"השנייה אל הקורינתים 1:1",
			"השנייה אל הקורנתים 1:1",
			"2Cor 1:1",
			"Kehillah in Corinth II 1:1",
			"השניה אל הקורינתים 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (heb)", () => {
		assert.equal(p.parse("אגרת פולוס הראשונה אל-הקורנתים 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("אגרת פולוס הראשונה אל-הקורי 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("האיגרת הראשונה אל הקורינתים 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("הראשונה אל הקורינתים 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("הראשונה אל הקורנתים 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Cor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Kehillah in Corinth I 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (heb)", () => {
		const samples = [
			"אגרת פולוס הראשונה אל-הקורנתים 1:1",
			"אגרת פולוס הראשונה אל-הקורי 1:1",
			"האיגרת הראשונה אל הקורינתים 1:1",
			"הראשונה אל הקורינתים 1:1",
			"הראשונה אל הקורנתים 1:1",
			"1Cor 1:1",
			"Kehillah in Corinth I 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (heb)", () => {
		assert.equal(p.parse("אגרת פולוס השליח אל-הגלטים 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("האיגרת אל הגלטים 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("אל הגלטים 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Kehillah in Galatia 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (heb)", () => {
		const samples = [
			"אגרת פולוס השליח אל-הגלטים 1:1",
			"האיגרת אל הגלטים 1:1",
			"אל הגלטים 1:1",
			"Gal 1:1",
			"Kehillah in Galatia 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (heb)", () => {
		assert.equal(p.parse("אגרת פולוס השליח אל האפסיים 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("אגרת פולוס השליח אל-האפסים 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("האיגרת אל האפסים 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("השליח אל האפסיים 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("אל האפסים 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Eph 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Kehillah in Ephesus 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (heb)", () => {
		const samples = [
			"אגרת פולוס השליח אל האפסיים 1:1",
			"אגרת פולוס השליח אל-האפסים 1:1",
			"האיגרת אל האפסים 1:1",
			"השליח אל האפסיים 1:1",
			"אל האפסים 1:1",
			"Eph 1:1",
			"Kehillah in Ephesus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (heb)", () => {
		assert.equal(p.parse("אגרת פולוס השליח אל-הפיליפיים 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("אגרת פולוס השליח אל-הפיליפי 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("האיגרת אל הפיליפים 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("אל הפיליפיים 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("אל הפיליפים 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Phil 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Kehillah in Philippi 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (heb)", () => {
		const samples = [
			"אגרת פולוס השליח אל-הפיליפיים 1:1",
			"אגרת פולוס השליח אל-הפיליפי 1:1",
			"האיגרת אל הפיליפים 1:1",
			"אל הפיליפיים 1:1",
			"אל הפיליפים 1:1",
			"Phil 1:1",
			"Kehillah in Philippi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (heb)", () => {
		assert.equal(p.parse("אגרת פולוס השליח אל-הקולוסים 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("אגרת פולוס השליח אל-הקולוסי 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("האיגרת אל הקולוסים 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("אל הקולוסים 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Col 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kehillah in Colossae 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (heb)", () => {
		const samples = [
			"אגרת פולוס השליח אל-הקולוסים 1:1",
			"אגרת פולוס השליח אל-הקולוסי 1:1",
			"האיגרת אל הקולוסים 1:1",
			"אל הקולוסים 1:1",
			"Col 1:1",
			"Kehillah in Colossae 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (heb)", () => {
		assert.equal(p.parse("אגרת פולוס השנייה אל-התסלוניקים 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("אגרת פולוס השנייה אל-התסלונ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("האיגרת השנייה אל התסלוניקים 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("השנייה אל התסלוניקים 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("השנייה אל-התסלוניקים 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Thess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Kehillah in Thessalonika II 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("השניה אל התסלוניקים 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (heb)", () => {
		const samples = [
			"אגרת פולוס השנייה אל-התסלוניקים 1:1",
			"אגרת פולוס השנייה אל-התסלונ 1:1",
			"האיגרת השנייה אל התסלוניקים 1:1",
			"השנייה אל התסלוניקים 1:1",
			"השנייה אל-התסלוניקים 1:1",
			"2Thess 1:1",
			"Kehillah in Thessalonika II 1:1",
			"השניה אל התסלוניקים 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (heb)", () => {
		assert.equal(p.parse("אגרת פולוס הראשונה אל-התסלוניקים 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("האיגרת הראשונה אל התסלוניקים 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("אגרת פולוס הראשונה אל-התסלו 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("הראשונה אל התסלוניקים 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Thess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Kehillah in Thessalonika I 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (heb)", () => {
		const samples = [
			"אגרת פולוס הראשונה אל-התסלוניקים 1:1",
			"האיגרת הראשונה אל התסלוניקים 1:1",
			"אגרת פולוס הראשונה אל-התסלו 1:1",
			"הראשונה אל התסלוניקים 1:1",
			"1Thess 1:1",
			"Kehillah in Thessalonika I 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (heb)", () => {
		assert.equal(p.parse("אגרת פולוס השנייה אל-טימותיוס 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("אגרת פולוס השנייה אל-טימותי 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("האיגרת השנייה אל טימותיוס 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("השנייה אל טימותיאוס 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("השנייה אל טימותיוס 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Timotiyos II 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("השניה אל טימותיאוס 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (heb)", () => {
		const samples = [
			"אגרת פולוס השנייה אל-טימותיוס 1:1",
			"אגרת פולוס השנייה אל-טימותי 1:1",
			"האיגרת השנייה אל טימותיוס 1:1",
			"השנייה אל טימותיאוס 1:1",
			"השנייה אל טימותיוס 1:1",
			"2Tim 1:1",
			"Timotiyos II 1:1",
			"השניה אל טימותיאוס 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (heb)", () => {
		assert.equal(p.parse("אגרת פולוס הראשונה אל-טימותיוס 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("אגרת פולוס הראשונה אל-טימות 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("האיגרת הראשונה אל טימותיוס 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("הראשונה אל טימותיאוס 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("הראשונה אל טימותיוס 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Timotiyos I 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (heb)", () => {
		const samples = [
			"אגרת פולוס הראשונה אל-טימותיוס 1:1",
			"אגרת פולוס הראשונה אל-טימות 1:1",
			"האיגרת הראשונה אל טימותיוס 1:1",
			"הראשונה אל טימותיאוס 1:1",
			"הראשונה אל טימותיוס 1:1",
			"1Tim 1:1",
			"Timotiyos I 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (heb)", () => {
		assert.equal(p.parse("אגרת פולוס אל-טיטוס 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("האיגרת אל טיטוס 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("אל טיטוס 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Titus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Titos 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (heb)", () => {
		const samples = [
			"אגרת פולוס אל-טיטוס 1:1",
			"האיגרת אל טיטוס 1:1",
			"אל טיטוס 1:1",
			"Titus 1:1",
			"Titos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (heb)", () => {
		assert.equal(p.parse("אגרת פולוס אל-פילימון 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("האיגרת אל פילימון 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("אל פילימון 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Phlm 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Philemon 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (heb)", () => {
		const samples = [
			"אגרת פולוס אל-פילימון 1:1",
			"האיגרת אל פילימון 1:1",
			"אל פילימון 1:1",
			"Phlm 1:1",
			"Philemon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (heb)", () => {
		assert.equal(p.parse("האיגרת אל העברים 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("האיגרת אל-העברים 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("האגרת אל-העברים 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("אל העברים 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Yehudim in Moshiach 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (heb)", () => {
		const samples = [
			"האיגרת אל העברים 1:1",
			"האיגרת אל-העברים 1:1",
			"האגרת אל-העברים 1:1",
			"אל העברים 1:1",
			"Heb 1:1",
			"Yehudim in Moshiach 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (heb)", () => {
		assert.equal(p.parse("איגרת יעקב 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("אגרת יעקב 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("יעקב 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jas 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yaakov 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (heb)", () => {
		const samples = [
			"איגרת יעקב 1:1",
			"אגרת יעקב 1:1",
			"יעקב 1:1",
			"Jas 1:1",
			"Yaakov 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (heb)", () => {
		assert.equal(p.parse("אגרתו השנייה של פטרוס השליח 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("איגרת פטרוס השנייה 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("השנייה פטרוס 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Kefa II 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("השנייה של כיפא 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("השניה לכיפא 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (heb)", () => {
		const samples = [
			"אגרתו השנייה של פטרוס השליח 1:1",
			"איגרת פטרוס השנייה 1:1",
			"השנייה פטרוס 1:1",
			"2Pet 1:1",
			"Kefa II 1:1",
			"השנייה של כיפא 1:1",
			"השניה לכיפא 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (heb)", () => {
		assert.equal(p.parse("אגרתו הראשונה של פטרוס השליח 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("אגרתו הראשונה של פטרוס השלי 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("איגרת פטרוס הראשונה 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("הראשונה פטרוס 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Kefa I 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("הראשונה של כיפא 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("הראשונה לכיפא 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (heb)", () => {
		const samples = [
			"אגרתו הראשונה של פטרוס השליח 1:1",
			"אגרתו הראשונה של פטרוס השלי 1:1",
			"איגרת פטרוס הראשונה 1:1",
			"הראשונה פטרוס 1:1",
			"1Pet 1:1",
			"Kefa I 1:1",
			"הראשונה של כיפא 1:1",
			"הראשונה לכיפא 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (heb)", () => {
		assert.equal(p.parse("איגרת יהודה 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("אגרת יהודה 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("יהודה 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jude 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yehuda 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (heb)", () => {
		const samples = [
			"איגרת יהודה 1:1",
			"אגרת יהודה 1:1",
			"יהודה 1:1",
			"Jude 1:1",
			"Yehuda 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (heb)", () => {
		assert.equal(p.parse("טוביה 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tob 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (heb)", () => {
		const samples = [
			"טוביה 1:1",
			"Tob 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (heb)", () => {
		assert.equal(p.parse("יהודית 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Jdt 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (heb)", () => {
		const samples = [
			"יהודית 1:1",
			"Jdt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (heb)", () => {
		assert.equal(p.parse("ספר ברוך 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("ברוך 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Bar 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (heb)", () => {
		const samples = [
			"ספר ברוך 1:1",
			"ברוך 1:1",
			"Bar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sus (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sus (heb)", () => {
		assert.equal(p.parse("שושנה 1:1").osis(), "Sus.1.1");
		assert.equal(p.parse("Sus 1:1").osis(), "Sus.1.1");
	});
	it("should report the position of the whole reference: Sus (heb)", () => {
		const samples = [
			"שושנה 1:1",
			"Sus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (heb)", () => {
		assert.equal(p.parse("ספר מקבים ב' 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("חשמונאים ב' 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("מקבים ב 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2Macc 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (heb)", () => {
		const samples = [
			"ספר מקבים ב' 1:1",
			"חשמונאים ב' 1:1",
			"מקבים ב 1:1",
			"2Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3Macc (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3Macc (heb)", () => {
		assert.equal(p.parse("ספר מקבים ג' 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("חשמונאים ג' 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("מקבים ג 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3Macc 1:1").osis(), "3Macc.1.1");
	});
	it("should report the position of the whole reference: 3Macc (heb)", () => {
		const samples = [
			"ספר מקבים ג' 1:1",
			"חשמונאים ג' 1:1",
			"מקבים ג 1:1",
			"3Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 4Macc (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 4Macc (heb)", () => {
		assert.equal(p.parse("ספר מקבים ד' 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("חשמונאים ד' 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("מקבים ד 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4Macc 1:1").osis(), "4Macc.1.1");
	});
	it("should report the position of the whole reference: 4Macc (heb)", () => {
		const samples = [
			"ספר מקבים ד' 1:1",
			"חשמונאים ד' 1:1",
			"מקבים ד 1:1",
			"4Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (heb)", () => {
		assert.equal(p.parse("ספר מקבים א' 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("חשמונאים א' 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("מקבים א 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1Macc 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (heb)", () => {
		const samples = [
			"ספר מקבים א' 1:1",
			"חשמונאים א' 1:1",
			"מקבים א 1:1",
			"1Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (heb)", () => {
		assert.equal(p.parse("Titus 1:1 - 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Matt 1-2").osis(), "Matt.1-Matt.2");
		assert.equal(p.parse("Phlm 2 - 3").osis(), "Phlm.1.2-Phlm.1.3");
		assert.equal(p.parse("Titus 1:1 – 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Matt 1–2").osis(), "Matt.1-Matt.2");
		assert.equal(p.parse("Phlm 2 – 3").osis(), "Phlm.1.2-Phlm.1.3");
		assert.equal(p.parse("Titus 1:1 — 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Matt 1—2").osis(), "Matt.1-Matt.2");
		assert.equal(p.parse("Phlm 2 — 3").osis(), "Phlm.1.2-Phlm.1.3");
	});
});
describe("Parser helper should handle chapters (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (heb)", () => {
		assert.equal(p.parse("Titus 1:1, פרקים 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 פרקים 6").osis(), "Matt.3.4,Matt.6");
		assert.equal(p.parse("Titus 1:1, פרק 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 פרק 6").osis(), "Matt.3.4,Matt.6");
	});
});
describe("Parser helper should handle verses (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle verses (heb)", () => {
		assert.equal(p.parse("Exod 1:1 verse 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm verse 6").osis(), "Phlm.1.6");
	});
});
describe("Parser helper should handle 'and' (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'and' (heb)", () => {
		assert.equal(p.parse("Exod 1:1 and 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 and 6").osis(), "Phlm.1.2,Phlm.1.6");
	});
});
describe("Parser helper should handle titles (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle titles (heb)", () => {
		assert.equal(p.parse("Ps 3 title, 4:2, 5:title").osis(), "Ps.3.1,Ps.4.2,Ps.5.1");
	});
});
describe("Parser helper should handle 'ff' (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'ff' (heb)", () => {
		assert.equal(p.parse("Rev 3ff, 4:2ff").osis(), "Rev.3-Rev.22,Rev.4.2-Rev.4.11");
	});
});
describe("Parser helper should handle translations (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle translations (heb)", () => {
		assert.deepEqual(p.parse("Lev 1 (WLC)").osis_and_translations(), [["Lev.1","WLC"]]);
		assert.deepEqual(p.parse("Lev 1 (MASORAH)").osis_and_translations(), [["Lev.1","MASORAH"]]);
	});
});
describe("Parser helper should handle book ranges (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (heb)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("אגרתו הראשונה של יוחנן השליח - אגרתו השלישית של יוחנן השליח").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("אגרתו הראשונה של יוחנן השליח – אגרתו השלישית של יוחנן השליח").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("אגרתו הראשונה של יוחנן השליח — אגרתו השלישית של יוחנן השליח").osis(), "1John.1-3John.1");
	});
});
describe("Parser helper should handle boundaries (heb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle boundaries (heb)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("—Matt—").osis(), "Matt.1-Matt.28");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("“Matt 1:1”").osis(), "Matt.1.1");
	});
});
