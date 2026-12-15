import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/lbj.js";

describe("Localized book Gen (lbj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (lbj)", () => {
		assert.equal(p.parse("གོ༌ཟུག༌ 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (lbj)", () => {
		const samples = [
			"གོ༌ཟུག༌ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (lbj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (lbj)", () => {
		assert.equal(p.parse("བིང༌ཏེ༌ ཆའ༌ཁན༌ 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Exodus 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (lbj)", () => {
		const samples = [
			"བིང༌ཏེ༌ ཆའ༌ཁན༌ 1:1",
			"Exodus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (lbj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (lbj)", () => {
		assert.equal(p.parse("ཡོང༌ཅེས༌ཅན༌ནི༌ དུས༌ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("یونگچیسچانّی دوس 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("یونگچیسچان 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (lbj)", () => {
		const samples = [
			"ཡོང༌ཅེས༌ཅན༌ནི༌ དུས༌ 1:1",
			"یونگچیسچانّی دوس 1:1",
			"یونگچیسچان 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (lbj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (lbj)", () => {
		assert.equal(p.parse("ཡོ༌ཤུའ༌། 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("ཡོ༌ཤུའ༌ 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (lbj)", () => {
		const samples = [
			"ཡོ༌ཤུའ༌། 1:1",
			"ཡོ༌ཤུའ༌ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (lbj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (lbj)", () => {
		assert.equal(p.parse("སྐྱོབ༌ཁན༌ནི༌ གོ༌ཁྲིད༌གུན༌ 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (lbj)", () => {
		const samples = [
			"སྐྱོབ༌ཁན༌ནི༌ གོ༌ཁྲིད༌གུན༌ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (lbj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (lbj)", () => {
		assert.equal(p.parse("རུཐ༌ 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (lbj)", () => {
		const samples = [
			"རུཐ༌ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (lbj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (lbj)", () => {
		assert.equal(p.parse("དཱ༌ནི༌ཨེལ༌ 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (lbj)", () => {
		const samples = [
			"དཱ༌ནི༌ཨེལ༌ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (lbj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (lbj)", () => {
		assert.equal(p.parse("مادتھا 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("མད༌ཐཱ༌ 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("متّی 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (lbj)", () => {
		const samples = [
			"مادتھا 1:1",
			"མད༌ཐཱ༌ 1:1",
			"متّی 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (lbj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (lbj)", () => {
		assert.equal(p.parse("མར༌ཀུས༌ 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("مارکوس 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("مرقُس 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (lbj)", () => {
		const samples = [
			"མར༌ཀུས༌ 1:1",
			"مارکوس 1:1",
			"مرقُس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (lbj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (lbj)", () => {
		assert.equal(p.parse("ལུ༌ཀ༌ 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("لُوک 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("لوکا 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (lbj)", () => {
		const samples = [
			"ལུ༌ཀ༌ 1:1",
			"لُوک 1:1",
			"لوکا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (lbj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (lbj)", () => {
		assert.equal(p.parse("ཡོ༌ཧཱ༌ནན༌ 1 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1یُوؔحنّا 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("یوہའنའن ۱ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (lbj)", () => {
		const samples = [
			"ཡོ༌ཧཱ༌ནན༌ 1 1:1",
			"1یُوؔحنّا 1:1",
			"یوہའنའن ۱ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (lbj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (lbj)", () => {
		assert.equal(p.parse("ཡོ༌ཧཱ༌ནན༌ 2 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("یوہའنའن ۲ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 یوحنّان 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. یوحنّان 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (lbj)", () => {
		const samples = [
			"ཡོ༌ཧཱ༌ནན༌ 2 1:1",
			"یوہའنའن ۲ 1:1",
			"2 یوحنّان 1:1",
			"2. یوحنّان 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (lbj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (lbj)", () => {
		assert.equal(p.parse("ཡོ༌ཧཱ༌ནན༌ 3 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 یوحنّان 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("یوہའنའن ۳ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (lbj)", () => {
		const samples = [
			"ཡོ༌ཧཱ༌ནན༌ 3 1:1",
			"3 یوحنّان 1:1",
			"یوہའنའن ۳ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (lbj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (lbj)", () => {
		assert.equal(p.parse("ཡོ༌ཧཱ༌ནན༌ 1:1").osis(), "John.1.1");
		assert.equal(p.parse("یوہانان 1:1").osis(), "John.1.1");
		assert.equal(p.parse("یوحنّا 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (lbj)", () => {
		const samples = [
			"ཡོ༌ཧཱ༌ནན༌ 1:1",
			"یوہانان 1:1",
			"یوحنّا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (lbj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (lbj)", () => {
		assert.equal(p.parse("چھاگلاسگون 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("ཆག༌ལས༌གུན༌ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("چھاگلاس 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (lbj)", () => {
		const samples = [
			"چھاگلاسگون 1:1",
			"ཆག༌ལས༌གུན༌ 1:1",
			"چھاگلاس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (lbj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (lbj)", () => {
		assert.equal(p.parse("རོམ༌པ༌ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("رومپا 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("روم 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (lbj)", () => {
		const samples = [
			"རོམ༌པ༌ 1:1",
			"رومپا 1:1",
			"روم 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (lbj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (lbj)", () => {
		assert.equal(p.parse("ཀོ༌རིན༌ཐི༌པ༌ 1 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("کورینتھیپའ ۱ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1کرِنت 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (lbj)", () => {
		const samples = [
			"ཀོ༌རིན༌ཐི༌པ༌ 1 1:1",
			"کورینتھیپའ ۱ 1:1",
			"1کرِنت 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (lbj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (lbj)", () => {
		assert.equal(p.parse("ཀོ༌རིན༌ཐི༌པ༌ 2 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("کورینتھیپའ ۲ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2کرِنت 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (lbj)", () => {
		const samples = [
			"ཀོ༌རིན༌ཐི༌པ༌ 2 1:1",
			"کورینتھیپའ ۲ 1:1",
			"2کرِنت 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (lbj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (lbj)", () => {
		assert.equal(p.parse("ཀོ༌ལོ༌སིའི༌པ༌ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("کولوسیپا 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("کولوسی 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (lbj)", () => {
		const samples = [
			"ཀོ༌ལོ༌སིའི༌པ༌ 1:1",
			"کولوسیپا 1:1",
			"کولوسی 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (lbj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (lbj)", () => {
		assert.equal(p.parse("གཱ༌ལ༌ཏི༌ཡཱ༌པ༌ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("گالاتییاپا 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("گلَتیہ 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (lbj)", () => {
		const samples = [
			"གཱ༌ལ༌ཏི༌ཡཱ༌པ༌ 1:1",
			"گالاتییاپا 1:1",
			"گلَتیہ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (lbj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (lbj)", () => {
		assert.equal(p.parse("ཨེ༌ཕེ༌སུས༌པ༌ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ایپھیسوسپا 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("اِفسُس 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (lbj)", () => {
		const samples = [
			"ཨེ༌ཕེ༌སུས༌པ༌ 1:1",
			"ایپھیسوسپا 1:1",
			"اِفسُس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (lbj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (lbj)", () => {
		assert.equal(p.parse("ཕི༌ལི༌པི༌པ༌ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("پھیلیپیپا 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("فِلپّی 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (lbj)", () => {
		const samples = [
			"ཕི༌ལི༌པི༌པ༌ 1:1",
			"پھیلیپیپا 1:1",
			"فِلپّی 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (lbj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (lbj)", () => {
		assert.equal(p.parse("ཐེ༌ས༌ལོ༌ནི༌ཀ༌པ༌ 1 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("تھیسའلونیکའپའ ۱ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1تھسلُنیکے 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (lbj)", () => {
		const samples = [
			"ཐེ༌ས༌ལོ༌ནི༌ཀ༌པ༌ 1 1:1",
			"تھیسའلونیکའپའ ۱ 1:1",
			"1تھسلُنیکے 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (lbj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (lbj)", () => {
		assert.equal(p.parse("ཐེ༌ས༌ལོ༌ནི༌ཀ༌པ༌ 2 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("تھیسའلونیکའپའ ۲ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2تھسلُنیکے 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (lbj)", () => {
		const samples = [
			"ཐེ༌ས༌ལོ༌ནི༌ཀ༌པ༌ 2 1:1",
			"تھیسའلونیکའپའ ۲ 1:1",
			"2تھسلُنیکے 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (lbj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (lbj)", () => {
		assert.equal(p.parse("ཏི༌མོ༌ཐི༌ 1 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("تیموتھِی ۱ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1تِیمُتی 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (lbj)", () => {
		const samples = [
			"ཏི༌མོ༌ཐི༌ 1 1:1",
			"تیموتھِی ۱ 1:1",
			"1تِیمُتی 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (lbj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (lbj)", () => {
		assert.equal(p.parse("ཏི༌མོ༌ཐི༌ 2 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("تیموتھِی ۲ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2تِیمُتی 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (lbj)", () => {
		const samples = [
			"ཏི༌མོ༌ཐི༌ 2 1:1",
			"تیموتھِی ۲ 1:1",
			"2تِیمُتی 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (lbj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (lbj)", () => {
		assert.equal(p.parse("ཏི༌ཏུས༌ 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("تیتوس 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("طِطُس 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (lbj)", () => {
		const samples = [
			"ཏི༌ཏུས༌ 1:1",
			"تیتوس 1:1",
			"طِطُس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (lbj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (lbj)", () => {
		assert.equal(p.parse("ཕི༌ལི༌མོན༌ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("پھیلیمون 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (lbj)", () => {
		const samples = [
			"ཕི༌ལི༌མོན༌ 1:1",
			"پھیلیمون 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (lbj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (lbj)", () => {
		assert.equal(p.parse("عبرانی پا 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ཨིབ༌རི༌པ༌ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("عِبرانی 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (lbj)", () => {
		const samples = [
			"عبرانی پا 1:1",
			"ཨིབ༌རི༌པ༌ 1:1",
			"عِبرانی 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (lbj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (lbj)", () => {
		assert.equal(p.parse("یعقُوبؔ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ཡ༌ཀོབ༌ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("یاکوب 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (lbj)", () => {
		const samples = [
			"یعقُوبؔ 1:1",
			"ཡ༌ཀོབ༌ 1:1",
			"یاکوب 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (lbj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (lbj)", () => {
		assert.equal(p.parse("2 پطرؔس 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. پطرؔس 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("པི༌ཏྲར༌ 2 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("پیٹའر ۲ 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (lbj)", () => {
		const samples = [
			"2 پطرؔس 1:1",
			"2. پطرؔس 1:1",
			"པི༌ཏྲར༌ 2 1:1",
			"پیٹའر ۲ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (lbj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (lbj)", () => {
		assert.equal(p.parse("པི༌ཏྲར༌ 1 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1پطرؔس 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("پیٹའر 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (lbj)", () => {
		const samples = [
			"པི༌ཏྲར༌ 1 1:1",
			"1پطرؔس 1:1",
			"پیٹའر 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (lbj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (lbj)", () => {
		assert.equal(p.parse("ཡུ༌དཱ༌ 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("یودا 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (lbj)", () => {
		const samples = [
			"ཡུ༌དཱ༌ 1:1",
			"یودا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (lbj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (lbj)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("ཡོ༌ཧཱ༌ནན༌ 1 - ཡོ༌ཧཱ༌ནན༌ 3").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("ཡོ༌ཧཱ༌ནན༌ 1 – ཡོ༌ཧཱ༌ནན༌ 3").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("ཡོ༌ཧཱ༌ནན༌ 1 — ཡོ༌ཧཱ༌ནན༌ 3").osis(), "1John.1-3John.1");
	});
});
