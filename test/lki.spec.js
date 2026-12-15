import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/lki.js";

describe("Localized book Rev (lki)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (lki)", () => {
		assert.equal(p.parse("مِکاشفَه 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (lki)", () => {
		const samples = [
			"مِکاشفَه 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (lki)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (lki)", () => {
		assert.equal(p.parse("مَتّی 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (lki)", () => {
		const samples = [
			"مَتّی 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (lki)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (lki)", () => {
		assert.equal(p.parse("مَرقُس 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (lki)", () => {
		const samples = [
			"مَرقُس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (lki)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (lki)", () => {
		assert.equal(p.parse("لوقا 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (lki)", () => {
		const samples = [
			"لوقا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (lki)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (lki)", () => {
		assert.equal(p.parse("اول یوحنا 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("اول. یوحنا 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (lki)", () => {
		const samples = [
			"اول یوحنا 1:1",
			"اول. یوحنا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (lki)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (lki)", () => {
		assert.equal(p.parse("دوئِم یوحنا 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("دوئِم. یوحنا 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (lki)", () => {
		const samples = [
			"دوئِم یوحنا 1:1",
			"دوئِم. یوحنا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (lki)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (lki)", () => {
		assert.equal(p.parse("سِئِم یوحنا 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("سِئِم. یوحنا 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (lki)", () => {
		const samples = [
			"سِئِم یوحنا 1:1",
			"سِئِم. یوحنا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (lki)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (lki)", () => {
		assert.equal(p.parse("یوحنا 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (lki)", () => {
		const samples = [
			"یوحنا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (lki)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (lki)", () => {
		assert.equal(p.parse("کارَل رسولَل 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (lki)", () => {
		const samples = [
			"کارَل رسولَل 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (lki)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (lki)", () => {
		assert.equal(p.parse("رومیان 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (lki)", () => {
		const samples = [
			"رومیان 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (lki)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (lki)", () => {
		assert.equal(p.parse("اول قرنتیان 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("اول. قرنتیان 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (lki)", () => {
		const samples = [
			"اول قرنتیان 1:1",
			"اول. قرنتیان 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (lki)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (lki)", () => {
		assert.equal(p.parse("دوئِم قُرَنتیان 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("دوئِم. قُرَنتیان 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (lki)", () => {
		const samples = [
			"دوئِم قُرَنتیان 1:1",
			"دوئِم. قُرَنتیان 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (lki)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (lki)", () => {
		assert.equal(p.parse("کولُسیَل 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (lki)", () => {
		const samples = [
			"کولُسیَل 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (lki)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (lki)", () => {
		assert.equal(p.parse("غَلاطیَل 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (lki)", () => {
		const samples = [
			"غَلاطیَل 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (lki)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (lki)", () => {
		assert.equal(p.parse("اَفِسُسیَل 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (lki)", () => {
		const samples = [
			"اَفِسُسیَل 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (lki)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (lki)", () => {
		assert.equal(p.parse("فیلیپیَل 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (lki)", () => {
		const samples = [
			"فیلیپیَل 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (lki)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (lki)", () => {
		assert.equal(p.parse("اول تِسالونیکیَل 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("اول. تِسالونیکیَل 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (lki)", () => {
		const samples = [
			"اول تِسالونیکیَل 1:1",
			"اول. تِسالونیکیَل 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (lki)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (lki)", () => {
		assert.equal(p.parse("دوئِم تِسالونیکیَل 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("دوئِم. تِسالونیکیَل 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (lki)", () => {
		const samples = [
			"دوئِم تِسالونیکیَل 1:1",
			"دوئِم. تِسالونیکیَل 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (lki)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (lki)", () => {
		assert.equal(p.parse("اول تیموتائوس 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("اول. تیموتائوس 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (lki)", () => {
		const samples = [
			"اول تیموتائوس 1:1",
			"اول. تیموتائوس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (lki)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (lki)", () => {
		assert.equal(p.parse("دوئِم تیموتائوس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("دوئِم. تیموتائوس 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (lki)", () => {
		const samples = [
			"دوئِم تیموتائوس 1:1",
			"دوئِم. تیموتائوس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (lki)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (lki)", () => {
		assert.equal(p.parse("تیتوس 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (lki)", () => {
		const samples = [
			"تیتوس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (lki)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (lki)", () => {
		assert.equal(p.parse("فیلیمون 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (lki)", () => {
		const samples = [
			"فیلیمون 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (lki)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (lki)", () => {
		assert.equal(p.parse("عِبرانیَل 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (lki)", () => {
		const samples = [
			"عِبرانیَل 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (lki)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (lki)", () => {
		assert.equal(p.parse("یعقوب 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (lki)", () => {
		const samples = [
			"یعقوب 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (lki)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (lki)", () => {
		assert.equal(p.parse("اول پطرس 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("اول. پطرس 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (lki)", () => {
		const samples = [
			"اول پطرس 1:1",
			"اول. پطرس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (lki)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (lki)", () => {
		assert.equal(p.parse("دوئِم پطرس 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("دوئِم. پطرس 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (lki)", () => {
		const samples = [
			"دوئِم پطرس 1:1",
			"دوئِم. پطرس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (lki)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (lki)", () => {
		assert.equal(p.parse("یهودا 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (lki)", () => {
		const samples = [
			"یهودا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (lki)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (lki)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("اول یوحنا - سِئِم یوحنا").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("اول یوحنا – سِئِم یوحنا").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("اول یوحنا — سِئِم یوحنا").osis(), "1John.1-3John.1");
	});
});
