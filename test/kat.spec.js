import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/kat.js";

describe("Localized book Gen (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (kat)", () => {
		assert.equal(p.parse("Genesis 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("დაბ. 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("დაბ 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (kat)", () => {
		const samples = [
			"Genesis 1:1",
			"დაბ. 1:1",
			"დაბ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (kat)", () => {
		assert.equal(p.parse("Exodus 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("გამ. 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("გამ 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (kat)", () => {
		const samples = [
			"Exodus 1:1",
			"გამ. 1:1",
			"გამ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (kat)", () => {
		assert.equal(p.parse("Leviticus 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("ლევ. 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("ლევ 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (kat)", () => {
		const samples = [
			"Leviticus 1:1",
			"ლევ. 1:1",
			"ლევ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (kat)", () => {
		assert.equal(p.parse("Numbers 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("რიცხ. 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("რცხ 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (kat)", () => {
		const samples = [
			"Numbers 1:1",
			"რიცხ. 1:1",
			"რცხ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (kat)", () => {
		assert.equal(p.parse("სიბრძნე ზირაქისა წინათქმა 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Ecclesiasticus 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Sirach 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("ზრქ 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (kat)", () => {
		const samples = [
			"სიბრძნე ზირაქისა წინათქმა 1:1",
			"Ecclesiasticus 1:1",
			"Sirach 1:1",
			"ზრქ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (kat)", () => {
		assert.equal(p.parse("სიბრძნე სოლომონისა 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Wisdom of Solomon 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("სლმ 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (kat)", () => {
		const samples = [
			"სიბრძნე სოლომონისა 1:1",
			"Wisdom of Solomon 1:1",
			"სლმ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (kat)", () => {
		assert.equal(p.parse("Lamentations 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("გოდ. 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("გოდ 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (kat)", () => {
		const samples = [
			"Lamentations 1:1",
			"გოდ. 1:1",
			"გოდ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book EpJer (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: EpJer (kat)", () => {
		assert.equal(p.parse("Letter of Jeremiah 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("ეპისტოლე იერემიასი 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("ეპერ 1:1").osis(), "EpJer.1.1");
	});
	it("should report the position of the whole reference: EpJer (kat)", () => {
		const samples = [
			"Letter of Jeremiah 1:1",
			"ეპისტოლე იერემიასი 1:1",
			"ეპერ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (kat)", () => {
		assert.equal(p.parse("Revelation 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("გამოცხ. 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("გცხ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (kat)", () => {
		const samples = [
			"Revelation 1:1",
			"გამოცხ. 1:1",
			"გცხ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrMan (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrMan (kat)", () => {
		assert.equal(p.parse("იუდაელი მეფის მენაშეს ლოცვა 1:1").osis(), "PrMan.1.1");
		assert.equal(p.parse("Prayer of Manasseh 1:1").osis(), "PrMan.1.1");
		assert.equal(p.parse("მან 1:1").osis(), "PrMan.1.1");
	});
	it("should report the position of the whole reference: PrMan (kat)", () => {
		const samples = [
			"იუდაელი მეფის მენაშეს ლოცვა 1:1",
			"Prayer of Manasseh 1:1",
			"მან 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (kat)", () => {
		assert.equal(p.parse("Deuteronomy 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("რჯლ. 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("რჯ 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (kat)", () => {
		const samples = [
			"Deuteronomy 1:1",
			"რჯლ. 1:1",
			"რჯ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (kat)", () => {
		assert.equal(p.parse("Joshua 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("იესო. 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("ისნ 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (kat)", () => {
		const samples = [
			"Joshua 1:1",
			"იესო. 1:1",
			"ისნ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (kat)", () => {
		assert.equal(p.parse("Judges 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("მსაჯ. 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("მსჯ 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (kat)", () => {
		const samples = [
			"Judges 1:1",
			"მსაჯ. 1:1",
			"მსჯ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (kat)", () => {
		assert.equal(p.parse("Ruth 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("რუთ. 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("რთ 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (kat)", () => {
		const samples = [
			"Ruth 1:1",
			"რუთ. 1:1",
			"რთ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Esd (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Esd (kat)", () => {
		assert.equal(p.parse("1 Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1. Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("მეორე ეზრა 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("2ეზ 1:1").osis(), "1Esd.1.1");
	});
	it("should report the position of the whole reference: 1Esd (kat)", () => {
		const samples = [
			"1 Esdras 1:1",
			"1. Esdras 1:1",
			"მეორე ეზრა 1:1",
			"2ეზ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (kat)", () => {
		assert.equal(p.parse("Isaiah 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("ეს. 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("ესა 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (kat)", () => {
		const samples = [
			"Isaiah 1:1",
			"ეს. 1:1",
			"ესა 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (kat)", () => {
		assert.equal(p.parse("1 Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1მეფ. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1მფ 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (kat)", () => {
		const samples = [
			"1 Samuel 1:1",
			"1. Samuel 1:1",
			"1მეფ. 1:1",
			"1მფ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (kat)", () => {
		assert.equal(p.parse("2 Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2მეფ. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2მფ 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (kat)", () => {
		const samples = [
			"2 Samuel 1:1",
			"2. Samuel 1:1",
			"2მეფ. 1:1",
			"2მფ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (kat)", () => {
		assert.equal(p.parse("1 Kings 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Kings 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3მეფ. 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3მფ 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (kat)", () => {
		const samples = [
			"1 Kings 1:1",
			"1. Kings 1:1",
			"3მეფ. 1:1",
			"3მფ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (kat)", () => {
		assert.equal(p.parse("2 Kings 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Kings 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4მეფ. 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4მფ 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (kat)", () => {
		const samples = [
			"2 Kings 1:1",
			"2. Kings 1:1",
			"4მეფ. 1:1",
			"4მფ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (kat)", () => {
		assert.equal(p.parse("1 Chronicles 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Chronicles 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1ნეშტ. 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1ნშ 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (kat)", () => {
		const samples = [
			"1 Chronicles 1:1",
			"1. Chronicles 1:1",
			"1ნეშტ. 1:1",
			"1ნშ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (kat)", () => {
		assert.equal(p.parse("2 Chronicles 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Chronicles 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2ნეშტ. 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2ნშ 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (kat)", () => {
		const samples = [
			"2 Chronicles 1:1",
			"2. Chronicles 1:1",
			"2ნეშტ. 1:1",
			"2ნშ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (kat)", () => {
		assert.equal(p.parse("Ezra 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("ეზრ. 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("ეზრ 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (kat)", () => {
		const samples = [
			"Ezra 1:1",
			"ეზრ. 1:1",
			"ეზრ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (kat)", () => {
		assert.equal(p.parse("Nehemiah 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("ნეემ. 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("ნეე 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (kat)", () => {
		const samples = [
			"Nehemiah 1:1",
			"ნეემ. 1:1",
			"ნეე 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (kat)", () => {
		assert.equal(p.parse("Esther (Hebrew) 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Esther 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("ესთ. 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("ესთ 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (kat)", () => {
		const samples = [
			"Esther (Hebrew) 1:1",
			"Esther 1:1",
			"ესთ. 1:1",
			"ესთ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (kat)", () => {
		assert.equal(p.parse("იობ. 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Job 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("იობ 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (kat)", () => {
		const samples = [
			"იობ. 1:1",
			"Job 1:1",
			"იობ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (kat)", () => {
		assert.equal(p.parse("Psalms 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("ფსალმ. 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("ფს 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("ფსალმუნი 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("ფსალმუნები 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (kat)", () => {
		const samples = [
			"Psalms 1:1",
			"ფსალმ. 1:1",
			"ფს 1:1",
			"ფსალმუნი 1:1",
			"ფსალმუნები 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (kat)", () => {
		assert.equal(p.parse("Proverbs 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("იგავ. 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("იგვ 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (kat)", () => {
		const samples = [
			"Proverbs 1:1",
			"იგავ. 1:1",
			"იგვ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (kat)", () => {
		assert.equal(p.parse("Ecclesiastes 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("ეკლ. 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("ეკლ 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (kat)", () => {
		const samples = [
			"Ecclesiastes 1:1",
			"ეკლ. 1:1",
			"ეკლ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (kat)", () => {
		assert.equal(p.parse("Song of Songs 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("ქებ. 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("ქბ 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (kat)", () => {
		const samples = [
			"Song of Songs 1:1",
			"ქებ. 1:1",
			"ქბ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (kat)", () => {
		assert.equal(p.parse("Jeremiah 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("იერ. 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("იერ 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (kat)", () => {
		const samples = [
			"Jeremiah 1:1",
			"იერ. 1:1",
			"იერ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (kat)", () => {
		assert.equal(p.parse("Ezekiel 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("ეზეკ. 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("ეზკ 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (kat)", () => {
		const samples = [
			"Ezekiel 1:1",
			"ეზეკ. 1:1",
			"ეზკ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (kat)", () => {
		assert.equal(p.parse("Daniel (Hebrew) 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("დან. 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("დან 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (kat)", () => {
		const samples = [
			"Daniel (Hebrew) 1:1",
			"დან. 1:1",
			"დან 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (kat)", () => {
		assert.equal(p.parse("Hosea 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("ოს. 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("ოს 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (kat)", () => {
		const samples = [
			"Hosea 1:1",
			"ოს. 1:1",
			"ოს 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (kat)", () => {
		assert.equal(p.parse("იოელ. 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Joel 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("იოლ 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (kat)", () => {
		const samples = [
			"იოელ. 1:1",
			"Joel 1:1",
			"იოლ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (kat)", () => {
		assert.equal(p.parse("ამოს. 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amos 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("ამო 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (kat)", () => {
		const samples = [
			"ამოს. 1:1",
			"Amos 1:1",
			"ამო 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (kat)", () => {
		assert.equal(p.parse("Obadiah 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("აბდ. 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("აბდ 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (kat)", () => {
		const samples = [
			"Obadiah 1:1",
			"აბდ. 1:1",
			"აბდ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (kat)", () => {
		assert.equal(p.parse("Jonah 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("იონ. 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("იონ 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (kat)", () => {
		const samples = [
			"Jonah 1:1",
			"იონ. 1:1",
			"იონ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (kat)", () => {
		assert.equal(p.parse("Micah 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("მიქ. 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("მიქ 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (kat)", () => {
		const samples = [
			"Micah 1:1",
			"მიქ. 1:1",
			"მიქ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (kat)", () => {
		assert.equal(p.parse("Nahum 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("ნაუმ. 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("ნამ 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (kat)", () => {
		const samples = [
			"Nahum 1:1",
			"ნაუმ. 1:1",
			"ნამ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (kat)", () => {
		assert.equal(p.parse("Habakkuk 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("აბაკ. 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("აბკ 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (kat)", () => {
		const samples = [
			"Habakkuk 1:1",
			"აბაკ. 1:1",
			"აბკ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (kat)", () => {
		assert.equal(p.parse("Zephaniah 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("სოფ. 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("სოფ 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (kat)", () => {
		const samples = [
			"Zephaniah 1:1",
			"სოფ. 1:1",
			"სოფ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (kat)", () => {
		assert.equal(p.parse("Haggai 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("ანგ. 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("ანგ 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (kat)", () => {
		const samples = [
			"Haggai 1:1",
			"ანგ. 1:1",
			"ანგ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (kat)", () => {
		assert.equal(p.parse("Zechariah 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("ზაქ. 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("ზაქ 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (kat)", () => {
		const samples = [
			"Zechariah 1:1",
			"ზაქ. 1:1",
			"ზაქ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (kat)", () => {
		assert.equal(p.parse("Malachi 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("მალ. 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("მალ 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (kat)", () => {
		const samples = [
			"Malachi 1:1",
			"მალ. 1:1",
			"მალ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (kat)", () => {
		assert.equal(p.parse("Matthew 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("მათ. 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("მთ 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (kat)", () => {
		const samples = [
			"Matthew 1:1",
			"მათ. 1:1",
			"მთ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (kat)", () => {
		assert.equal(p.parse("მარკ. 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("მრკ 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (kat)", () => {
		const samples = [
			"მარკ. 1:1",
			"Mark 1:1",
			"მრკ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (kat)", () => {
		assert.equal(p.parse("Luke 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("ლუკ. 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("ლკ 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (kat)", () => {
		const samples = [
			"Luke 1:1",
			"ლუკ. 1:1",
			"ლკ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (kat)", () => {
		assert.equal(p.parse("1 John 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. John 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1იოან. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1იო 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (kat)", () => {
		const samples = [
			"1 John 1:1",
			"1. John 1:1",
			"1იოან. 1:1",
			"1იო 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (kat)", () => {
		assert.equal(p.parse("2 John 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. John 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2იოან. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2იო 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (kat)", () => {
		const samples = [
			"2 John 1:1",
			"2. John 1:1",
			"2იოან. 1:1",
			"2იო 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (kat)", () => {
		assert.equal(p.parse("3 John 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. John 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3იოან. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3იო 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (kat)", () => {
		const samples = [
			"3 John 1:1",
			"3. John 1:1",
			"3იოან. 1:1",
			"3იო 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (kat)", () => {
		assert.equal(p.parse("იოან. 1:1").osis(), "John.1.1");
		assert.equal(p.parse("John 1:1").osis(), "John.1.1");
		assert.equal(p.parse("იო 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (kat)", () => {
		const samples = [
			"იოან. 1:1",
			"John 1:1",
			"იო 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (kat)", () => {
		assert.equal(p.parse("საქმე. 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Acts 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("საქ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (kat)", () => {
		const samples = [
			"საქმე. 1:1",
			"Acts 1:1",
			"საქ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (kat)", () => {
		assert.equal(p.parse("Romans 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("რომ. 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("რომ 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (kat)", () => {
		const samples = [
			"Romans 1:1",
			"რომ. 1:1",
			"რომ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (kat)", () => {
		assert.equal(p.parse("1 Corinthians 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Corinthians 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1კორ. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1კო 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (kat)", () => {
		const samples = [
			"1 Corinthians 1:1",
			"1. Corinthians 1:1",
			"1კორ. 1:1",
			"1კო 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (kat)", () => {
		assert.equal(p.parse("2 Corinthians 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Corinthians 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2კორ. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2კო 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (kat)", () => {
		const samples = [
			"2 Corinthians 1:1",
			"2. Corinthians 1:1",
			"2კორ. 1:1",
			"2კო 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (kat)", () => {
		assert.equal(p.parse("Colossians 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("კოლ. 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("კლს 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (kat)", () => {
		const samples = [
			"Colossians 1:1",
			"კოლ. 1:1",
			"კლს 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (kat)", () => {
		assert.equal(p.parse("Galatians 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("გალ. 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("გლტ 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (kat)", () => {
		const samples = [
			"Galatians 1:1",
			"გალ. 1:1",
			"გლტ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (kat)", () => {
		assert.equal(p.parse("Ephesians 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ეფეს. 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ეფს 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (kat)", () => {
		const samples = [
			"Ephesians 1:1",
			"ეფეს. 1:1",
			"ეფს 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (kat)", () => {
		assert.equal(p.parse("Philippians 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ფილიპ. 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ფლპ 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (kat)", () => {
		const samples = [
			"Philippians 1:1",
			"ფილიპ. 1:1",
			"ფლპ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (kat)", () => {
		assert.equal(p.parse("1 Thessalonians 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Thessalonians 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1თეს. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1თს 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (kat)", () => {
		const samples = [
			"1 Thessalonians 1:1",
			"1. Thessalonians 1:1",
			"1თეს. 1:1",
			"1თს 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (kat)", () => {
		assert.equal(p.parse("2 Thessalonians 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Thessalonians 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2თეს. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2თს 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (kat)", () => {
		const samples = [
			"2 Thessalonians 1:1",
			"2. Thessalonians 1:1",
			"2თეს. 1:1",
			"2თს 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (kat)", () => {
		assert.equal(p.parse("1 Timothy 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timothy 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1ტიმ. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1ტმ 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (kat)", () => {
		const samples = [
			"1 Timothy 1:1",
			"1. Timothy 1:1",
			"1ტიმ. 1:1",
			"1ტმ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (kat)", () => {
		assert.equal(p.parse("2 Timothy 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timothy 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2ტიმ. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2ტმ 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (kat)", () => {
		const samples = [
			"2 Timothy 1:1",
			"2. Timothy 1:1",
			"2ტიმ. 1:1",
			"2ტმ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (kat)", () => {
		assert.equal(p.parse("Titus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("ტიტ. 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("ტიტ 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (kat)", () => {
		const samples = [
			"Titus 1:1",
			"ტიტ. 1:1",
			"ტიტ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (kat)", () => {
		assert.equal(p.parse("Philemon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ფილ. 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ფლმ 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (kat)", () => {
		const samples = [
			"Philemon 1:1",
			"ფილ. 1:1",
			"ფლმ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (kat)", () => {
		assert.equal(p.parse("Hebrews 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ებრ. 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ებრ 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (kat)", () => {
		const samples = [
			"Hebrews 1:1",
			"ებრ. 1:1",
			"ებრ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (kat)", () => {
		assert.equal(p.parse("James 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("იაკ. 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("იაკ 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (kat)", () => {
		const samples = [
			"James 1:1",
			"იაკ. 1:1",
			"იაკ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (kat)", () => {
		assert.equal(p.parse("1 Peter 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Peter 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1პეტრ. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1პტ 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (kat)", () => {
		const samples = [
			"1 Peter 1:1",
			"1. Peter 1:1",
			"1პეტრ. 1:1",
			"1პტ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (kat)", () => {
		assert.equal(p.parse("2 Peter 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Peter 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2პეტრ. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2პტ 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (kat)", () => {
		const samples = [
			"2 Peter 1:1",
			"2. Peter 1:1",
			"2პეტრ. 1:1",
			"2პტ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (kat)", () => {
		assert.equal(p.parse("Jude 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("იუდ. 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("იუდ 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (kat)", () => {
		const samples = [
			"Jude 1:1",
			"იუდ. 1:1",
			"იუდ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (kat)", () => {
		assert.equal(p.parse("ტობითი 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tobit 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("ტობ. 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("ტობ 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (kat)", () => {
		const samples = [
			"ტობითი 1:1",
			"Tobit 1:1",
			"ტობ. 1:1",
			"ტობ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (kat)", () => {
		assert.equal(p.parse("Judith 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("ივდითი 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("ივდ 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (kat)", () => {
		const samples = [
			"Judith 1:1",
			"ივდითი 1:1",
			"ივდ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (kat)", () => {
		assert.equal(p.parse("ბარუქ წინასწარმეტყველი 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Baruch 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("ბრქ 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (kat)", () => {
		const samples = [
			"ბარუქ წინასწარმეტყველი 1:1",
			"Baruch 1:1",
			"ბრქ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (kat)", () => {
		assert.equal(p.parse("1 Maccabees 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Maccabees 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("პირველი მაკაბელთა 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1მაკ. 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1მკ 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (kat)", () => {
		const samples = [
			"1 Maccabees 1:1",
			"1. Maccabees 1:1",
			"პირველი მაკაბელთა 1:1",
			"1მაკ. 1:1",
			"1მკ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (kat)", () => {
		assert.equal(p.parse("2 Maccabees 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Maccabees 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("მეორე მაკაბელთა 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2მაკ. 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2მკ 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (kat)", () => {
		const samples = [
			"2 Maccabees 1:1",
			"2. Maccabees 1:1",
			"მეორე მაკაბელთა 1:1",
			"2მაკ. 1:1",
			"2მკ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3Macc (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3Macc (kat)", () => {
		assert.equal(p.parse("3 Maccabees 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3. Maccabees 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("მესამე მაკაბელთა 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3მაკ. 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3მკ 1:1").osis(), "3Macc.1.1");
	});
	it("should report the position of the whole reference: 3Macc (kat)", () => {
		const samples = [
			"3 Maccabees 1:1",
			"3. Maccabees 1:1",
			"მესამე მაკაბელთა 1:1",
			"3მაკ. 1:1",
			"3მკ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (kat)", () => {
		assert.equal(p.parse("Titus 1:1 - 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Titus 1:1 – 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Titus 1:1 — 2").osis(), "Titus.1.1-Titus.1.2");
	});
});
describe("Parser helper should handle chapters (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (kat)", () => {
		assert.equal(p.parse("Titus 1:1, chapter 2").osis(), "Titus.1.1,Titus.2");
	});
});
describe("Parser helper should handle book ranges (kat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (kat)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 John - 3 John").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 John – 3 John").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 John — 3 John").osis(), "1John.1-3John.1");
	});
});
