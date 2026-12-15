import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/bcc.js";

describe("Localized book Gen (bcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (bcc)", () => {
		assert.equal(p.parse("Pédáesh 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("پێدایش 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Péd 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (bcc)", () => {
		const samples = [
			"Pédáesh 1:1",
			"پێدایش 1:1",
			"Péd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (bcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (bcc)", () => {
		assert.equal(p.parse("Dargwaz 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("دَرگوَز 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (bcc)", () => {
		const samples = [
			"Dargwaz 1:1",
			"دَرگوَز 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (bcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (bcc)", () => {
		assert.equal(p.parse("اِلهام 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Elhám 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (bcc)", () => {
		const samples = [
			"اِلهام 1:1",
			"Elhám 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (bcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (bcc)", () => {
		assert.equal(p.parse("Zabur 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("زَبور 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (bcc)", () => {
		const samples = [
			"Zabur 1:1",
			"زَبور 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (bcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (bcc)", () => {
		assert.equal(p.parse("Dányál 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("دانیال 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (bcc)", () => {
		const samples = [
			"Dányál 1:1",
			"دانیال 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (bcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (bcc)", () => {
		assert.equal(p.parse("Mattá 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("مَتّا 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (bcc)", () => {
		const samples = [
			"Mattá 1:1",
			"مَتّا 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (bcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (bcc)", () => {
		assert.equal(p.parse("Markás 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("مَرکاس 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mar 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (bcc)", () => {
		const samples = [
			"Markás 1:1",
			"مَرکاس 1:1",
			"Mar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (bcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (bcc)", () => {
		assert.equal(p.parse("Luká 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("لوکا 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (bcc)", () => {
		const samples = [
			"Luká 1:1",
			"لوکا 1:1",
			"Luk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (bcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (bcc)", () => {
		assert.equal(p.parse("Yuhannáay Awali Kágad 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("یوهَنّائے ائولی کاگد 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("یوهَنّا1 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Yuh1 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (bcc)", () => {
		const samples = [
			"Yuhannáay Awali Kágad 1:1",
			"یوهَنّائے ائولی کاگد 1:1",
			"یوهَنّا1 1:1",
			"Yuh1 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (bcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (bcc)", () => {
		assert.equal(p.parse("Yuhannáay Domi Kágad 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("یوهَنّائے دومی کاگد 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("یوهَنّا2 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Yuh2 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (bcc)", () => {
		const samples = [
			"Yuhannáay Domi Kágad 1:1",
			"یوهَنّائے دومی کاگد 1:1",
			"یوهَنّا2 1:1",
			"Yuh2 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (bcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (bcc)", () => {
		assert.equal(p.parse("Yuhannáay Saymi Kágad 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("یوهَنّائے سئیمی کاگد 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("یوهَنّا3 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Yuh3 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (bcc)", () => {
		const samples = [
			"Yuhannáay Saymi Kágad 1:1",
			"یوهَنّائے سئیمی کاگد 1:1",
			"یوهَنّا3 1:1",
			"Yuh3 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (bcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (bcc)", () => {
		assert.equal(p.parse("Yuhanná 1:1").osis(), "John.1.1");
		assert.equal(p.parse("یوهَنّا 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yuh 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (bcc)", () => {
		const samples = [
			"Yuhanná 1:1",
			"یوهَنّا 1:1",
			"Yuh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (bcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (bcc)", () => {
		assert.equal(p.parse("Kásedáni Kár 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("کاسِدانی کار 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Kár 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("کار 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (bcc)", () => {
		const samples = [
			"Kásedáni Kár 1:1",
			"کاسِدانی کار 1:1",
			"Kár 1:1",
			"کار 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (bcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (bcc)", () => {
		assert.equal(p.parse("Pulosay kágad pa Rumián 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("پولُسئے کاگد په رومیان 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("رومیان 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rum 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (bcc)", () => {
		const samples = [
			"Pulosay kágad pa Rumián 1:1",
			"پولُسئے کاگد په رومیان 1:1",
			"رومیان 1:1",
			"Rum 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (bcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (bcc)", () => {
		assert.equal(p.parse("Pa Galátián Pulosay kágad 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("په گَلاتیان پولُسئے کاگد 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Galátián 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("گَلاتیان 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (bcc)", () => {
		const samples = [
			"Pa Galátián Pulosay kágad 1:1",
			"په گَلاتیان پولُسئے کاگد 1:1",
			"Galátián 1:1",
			"گَلاتیان 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (bcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (bcc)", () => {
		assert.equal(p.parse("Pa Pilipián Pulosay kágad 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("په پیلیپیان پولُسئے کاگد 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Pilipián 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("پیلیپیان 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (bcc)", () => {
		const samples = [
			"Pa Pilipián Pulosay kágad 1:1",
			"په پیلیپیان پولُسئے کاگد 1:1",
			"Pilipián 1:1",
			"پیلیپیان 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (bcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (bcc)", () => {
		assert.equal(p.parse("Pa Tesálunikián Pulosay awali kágad 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("په تِسالونیکیان پولُسئے ائولی کاگد 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tesálunikián 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 تِسالونیکیان 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesálunikián 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. تِسالونیکیان 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (bcc)", () => {
		const samples = [
			"Pa Tesálunikián Pulosay awali kágad 1:1",
			"په تِسالونیکیان پولُسئے ائولی کاگد 1:1",
			"1 Tesálunikián 1:1",
			"1 تِسالونیکیان 1:1",
			"1. Tesálunikián 1:1",
			"1. تِسالونیکیان 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (bcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (bcc)", () => {
		assert.equal(p.parse("Pa Tesálunikián Pulosay domi kágad 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("په تِسالونیکیان پولُسئے دومی کاگد 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tesálunikián 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 تِسالونیکیان 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (bcc)", () => {
		const samples = [
			"Pa Tesálunikián Pulosay domi kágad 1:1",
			"په تِسالونیکیان پولُسئے دومی کاگد 1:1",
			"2 Tesálunikián 1:1",
			"2 تِسالونیکیان 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (bcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (bcc)", () => {
		assert.equal(p.parse("1 Timutáus 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timutáus 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Pa Timutáusá Pulosay awali kágad 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("په تیموتاووسا پولُسئے ائولی کاگد 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1تیموتاووس 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (bcc)", () => {
		const samples = [
			"1 Timutáus 1:1",
			"1. Timutáus 1:1",
			"Pa Timutáusá Pulosay awali kágad 1:1",
			"په تیموتاووسا پولُسئے ائولی کاگد 1:1",
			"1تیموتاووس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (bcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (bcc)", () => {
		assert.equal(p.parse("Pa Timutáusá Pulosay domi kágad 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("په تیموتاووسا پولُسئے دومی کاگد 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2تیموتاووس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Timutáus 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (bcc)", () => {
		const samples = [
			"Pa Timutáusá Pulosay domi kágad 1:1",
			"په تیموتاووسا پولُسئے دومی کاگد 1:1",
			"2تیموتاووس 1:1",
			"2Timutáus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (bcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (bcc)", () => {
		assert.equal(p.parse("Pa Titusá Pulosay kágad 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("په تیتوسا پولُسئے کاگد 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Titus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("تیتوس 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (bcc)", () => {
		const samples = [
			"Pa Titusá Pulosay kágad 1:1",
			"په تیتوسا پولُسئے کاگد 1:1",
			"Titus 1:1",
			"تیتوس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (bcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (bcc)", () => {
		assert.equal(p.parse("Pa Pilimuná Pulosay kágad 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("په پیلیمونا پولُسئے کاگد 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Pilimun 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("پیلیمون 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (bcc)", () => {
		const samples = [
			"Pa Pilimuná Pulosay kágad 1:1",
			"په پیلیمونا پولُسئے کاگد 1:1",
			"Pilimun 1:1",
			"پیلیمون 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (bcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (bcc)", () => {
		assert.equal(p.parse("Ákub 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("آکوب 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (bcc)", () => {
		const samples = [
			"Ákub 1:1",
			"آکوب 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (bcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (bcc)", () => {
		assert.equal(p.parse("پِتْرُسئے ائولی کاگد 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Petrosay Awal Kágad 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("پِتْرُس1 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Pet1 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (bcc)", () => {
		const samples = [
			"پِتْرُسئے ائولی کاگد 1:1",
			"Petrosay Awal Kágad 1:1",
			"پِتْرُس1 1:1",
			"Pet1 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (bcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (bcc)", () => {
		assert.equal(p.parse("Petrosay Domi Kágad 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("پِتْرُسئے دومی کاگد 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("پِتْرُس2 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Pet2 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (bcc)", () => {
		const samples = [
			"Petrosay Domi Kágad 1:1",
			"پِتْرُسئے دومی کاگد 1:1",
			"پِتْرُس2 1:1",
			"Pet2 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (bcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (bcc)", () => {
		assert.equal(p.parse("Yahudáay Kágad 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("یَهودائے کاگد 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("یَهودا 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yah 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (bcc)", () => {
		const samples = [
			"Yahudáay Kágad 1:1",
			"یَهودائے کاگد 1:1",
			"یَهودا 1:1",
			"Yah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (bcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (bcc)", () => {
		assert.equal(p.parse("Titus 1:1 - 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Titus 1:1 – 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Titus 1:1 — 2").osis(), "Titus.1.1-Titus.1.2");
	});
});
describe("Parser helper should handle chapters (bcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (bcc)", () => {
		assert.equal(p.parse("Titus 1:1, chapter 2").osis(), "Titus.1.1,Titus.2");
	});
});
describe("Parser helper should handle book ranges (bcc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (bcc)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Yuhannáay Awali Kágad - Yuhannáay Saymi Kágad").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Yuhannáay Awali Kágad – Yuhannáay Saymi Kágad").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Yuhannáay Awali Kágad — Yuhannáay Saymi Kágad").osis(), "1John.1-3John.1");
	});
});
