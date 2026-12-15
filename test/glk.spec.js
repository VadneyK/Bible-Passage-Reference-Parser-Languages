import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/glk.js";

describe("Localized book Gen (glk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (glk)", () => {
		assert.equal(p.parse("پیدایش 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (glk)", () => {
		const samples = [
			"پیدایش 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (glk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (glk)", () => {
		assert.equal(p.parse("خروج 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (glk)", () => {
		const samples = [
			"خروج 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (glk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (glk)", () => {
		assert.equal(p.parse("موکأشفه 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (glk)", () => {
		const samples = [
			"موکأشفه 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (glk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (glk)", () => {
		assert.equal(p.parse("روت 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (glk)", () => {
		const samples = [
			"روت 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (glk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (glk)", () => {
		assert.equal(p.parse("عِزرا 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (glk)", () => {
		const samples = [
			"عِزرا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (glk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (glk)", () => {
		assert.equal(p.parse("استر 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (glk)", () => {
		const samples = [
			"استر 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (glk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (glk)", () => {
		assert.equal(p.parse("ایوب 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (glk)", () => {
		const samples = [
			"ایوب 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (glk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (glk)", () => {
		assert.equal(p.parse("مزامیر 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("مزمور 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (glk)", () => {
		const samples = [
			"مزامیر 1:1",
			"مزمور 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (glk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (glk)", () => {
		assert.equal(p.parse("دانیال 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (glk)", () => {
		const samples = [
			"دانیال 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (glk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (glk)", () => {
		assert.equal(p.parse("یونس 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (glk)", () => {
		const samples = [
			"یونس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (glk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (glk)", () => {
		assert.equal(p.parse("متّی 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("متا 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (glk)", () => {
		const samples = [
			"متّی 1:1",
			"متا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (glk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (glk)", () => {
		assert.equal(p.parse("مَرقُس 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (glk)", () => {
		const samples = [
			"مَرقُس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (glk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (glk)", () => {
		assert.equal(p.parse("لوقا 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (glk)", () => {
		const samples = [
			"لوقا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (glk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (glk)", () => {
		assert.equal(p.parse("۱یوحنا 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("اوّل یوحنا 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("اوّل. یوحنا 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (glk)", () => {
		const samples = [
			"۱یوحنا 1:1",
			"اوّل یوحنا 1:1",
			"اوّل. یوحنا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (glk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (glk)", () => {
		assert.equal(p.parse("۲یوحنا 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("دوم یوحنا 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("دوم. یوحنا 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (glk)", () => {
		const samples = [
			"۲یوحنا 1:1",
			"دوم یوحنا 1:1",
			"دوم. یوحنا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (glk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (glk)", () => {
		assert.equal(p.parse("سوم یوحنا 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("۳یوحنا 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (glk)", () => {
		const samples = [
			"سوم یوحنا 1:1",
			"۳یوحنا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (glk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (glk)", () => {
		assert.equal(p.parse("یوحنا 1:1").osis(), "John.1.1");
		assert.equal(p.parse("یوح 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (glk)", () => {
		const samples = [
			"یوحنا 1:1",
			"یوح 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (glk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (glk)", () => {
		assert.equal(p.parse("روسولأنٚ کأرأن 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("اعمالٚ رسولأن 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("اعمال 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("کأرأن 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (glk)", () => {
		const samples = [
			"روسولأنٚ کأرأن 1:1",
			"اعمالٚ رسولأن 1:1",
			"اعمال 1:1",
			"کأرأن 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (glk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (glk)", () => {
		assert.equal(p.parse("رومیأن 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (glk)", () => {
		const samples = [
			"رومیأن 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (glk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (glk)", () => {
		assert.equal(p.parse("اوّل قرنتیان 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("اوّل. قرنتیان 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("۱قرنتیان 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (glk)", () => {
		const samples = [
			"اوّل قرنتیان 1:1",
			"اوّل. قرنتیان 1:1",
			"۱قرنتیان 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (glk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (glk)", () => {
		assert.equal(p.parse("دوم قرنتیان 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("دوم. قرنتیان 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("۲قرنتیان 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (glk)", () => {
		const samples = [
			"دوم قرنتیان 1:1",
			"دوم. قرنتیان 1:1",
			"۲قرنتیان 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (glk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (glk)", () => {
		assert.equal(p.parse("کولسیان 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (glk)", () => {
		const samples = [
			"کولسیان 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (glk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (glk)", () => {
		assert.equal(p.parse("غلاطیأن 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (glk)", () => {
		const samples = [
			"غلاطیأن 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (glk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (glk)", () => {
		assert.equal(p.parse("افسسیان 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (glk)", () => {
		const samples = [
			"افسسیان 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (glk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (glk)", () => {
		assert.equal(p.parse("فیلیپیان 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (glk)", () => {
		const samples = [
			"فیلیپیان 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (glk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (glk)", () => {
		assert.equal(p.parse("اوّل تسالونیکیان 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("اوّل. تسالونیکیان 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("۱تسالونیکیان 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (glk)", () => {
		const samples = [
			"اوّل تسالونیکیان 1:1",
			"اوّل. تسالونیکیان 1:1",
			"۱تسالونیکیان 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (glk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (glk)", () => {
		assert.equal(p.parse("دوم تسالونیکیان 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("دوم. تسالونیکیان 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("۲تسالونیکیان 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (glk)", () => {
		const samples = [
			"دوم تسالونیکیان 1:1",
			"دوم. تسالونیکیان 1:1",
			"۲تسالونیکیان 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (glk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (glk)", () => {
		assert.equal(p.parse("اوّل تیموتائوس 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("اوّل. تیموتائوس 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("۱تیموتائوس 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (glk)", () => {
		const samples = [
			"اوّل تیموتائوس 1:1",
			"اوّل. تیموتائوس 1:1",
			"۱تیموتائوس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (glk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (glk)", () => {
		assert.equal(p.parse("دوم تیموتائوس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("دوم. تیموتائوس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("۲تیموتائوس 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (glk)", () => {
		const samples = [
			"دوم تیموتائوس 1:1",
			"دوم. تیموتائوس 1:1",
			"۲تیموتائوس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (glk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (glk)", () => {
		assert.equal(p.parse("تیتوس 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (glk)", () => {
		const samples = [
			"تیتوس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (glk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (glk)", () => {
		assert.equal(p.parse("فیلیمون 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (glk)", () => {
		const samples = [
			"فیلیمون 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (glk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (glk)", () => {
		assert.equal(p.parse("عبرأنیأن 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (glk)", () => {
		const samples = [
			"عبرأنیأن 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (glk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (glk)", () => {
		assert.equal(p.parse("یعقوب 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (glk)", () => {
		const samples = [
			"یعقوب 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (glk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (glk)", () => {
		assert.equal(p.parse("اوّل پطرس 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("اوّل. پطرس 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("۱پطرس 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (glk)", () => {
		const samples = [
			"اوّل پطرس 1:1",
			"اوّل. پطرس 1:1",
			"۱پطرس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (glk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (glk)", () => {
		assert.equal(p.parse("دوم پطرس 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("دوم. پطرس 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("۲پطرس 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (glk)", () => {
		const samples = [
			"دوم پطرس 1:1",
			"دوم. پطرس 1:1",
			"۲پطرس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (glk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (glk)", () => {
		assert.equal(p.parse("یهودا 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (glk)", () => {
		const samples = [
			"یهودا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (glk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (glk)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("۱یوحنا - سوم یوحنا").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("۱یوحنا – سوم یوحنا").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("۱یوحنا — سوم یوحنا").osis(), "1John.1-3John.1");
	});
});
