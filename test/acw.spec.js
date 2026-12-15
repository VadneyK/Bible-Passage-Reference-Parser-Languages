import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/acw.js";

describe("Localized book Joel (acw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (acw)", () => {
		assert.equal(p.parse("يا ويل 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("يوئيل 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (acw)", () => {
		const samples = [
			"يا ويل 1:1",
			"يوئيل 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (acw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (acw)", () => {
		assert.equal(p.parse("عوبديا 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("عو 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (acw)", () => {
		const samples = [
			"عوبديا 1:1",
			"عو 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (acw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (acw)", () => {
		assert.equal(p.parse("ناحوم 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("نا 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (acw)", () => {
		const samples = [
			"ناحوم 1:1",
			"نا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (acw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (acw)", () => {
		assert.equal(p.parse("حبقوق 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("حب 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (acw)", () => {
		const samples = [
			"حبقوق 1:1",
			"حب 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (acw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (acw)", () => {
		assert.equal(p.parse("صفنيا 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (acw)", () => {
		const samples = [
			"صفنيا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (acw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (acw)", () => {
		assert.equal(p.parse("حجي 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("حج 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (acw)", () => {
		const samples = [
			"حجي 1:1",
			"حج 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (acw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (acw)", () => {
		assert.equal(p.parse("يوحنا الأولى 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1يو 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (acw)", () => {
		const samples = [
			"يوحنا الأولى 1:1",
			"1يو 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (acw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (acw)", () => {
		assert.equal(p.parse("يوحنا الثانية 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2يو 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (acw)", () => {
		const samples = [
			"يوحنا الثانية 1:1",
			"2يو 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (acw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (acw)", () => {
		assert.equal(p.parse("يوحنا الثالثة 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3يو 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (acw)", () => {
		const samples = [
			"يوحنا الثالثة 1:1",
			"3يو 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (acw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (acw)", () => {
		assert.equal(p.parse("2 كو 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. كو 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("كورنثوس الثانية 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (acw)", () => {
		const samples = [
			"2 كو 1:1",
			"2. كو 1:1",
			"كورنثوس الثانية 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (acw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (acw)", () => {
		assert.equal(p.parse("كولوسي 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("كو 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (acw)", () => {
		const samples = [
			"كولوسي 1:1",
			"كو 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (acw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (acw)", () => {
		assert.equal(p.parse("غلاطية 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (acw)", () => {
		const samples = [
			"غلاطية 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (acw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (acw)", () => {
		assert.equal(p.parse("أفسس 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("أف 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (acw)", () => {
		const samples = [
			"أفسس 1:1",
			"أف 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (acw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (acw)", () => {
		assert.equal(p.parse("فيلبي 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("في 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (acw)", () => {
		const samples = [
			"فيلبي 1:1",
			"في 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (acw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (acw)", () => {
		assert.equal(p.parse("تسالونيكي الأولى 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 تس 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (acw)", () => {
		const samples = [
			"تسالونيكي الأولى 1:1",
			"1 تس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (acw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (acw)", () => {
		assert.equal(p.parse("2 تس 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. تس 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("تسالونيكي الثانية 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (acw)", () => {
		const samples = [
			"2 تس 1:1",
			"2. تس 1:1",
			"تسالونيكي الثانية 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (acw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (acw)", () => {
		assert.equal(p.parse("تيماثاوس الاولى 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1تي 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (acw)", () => {
		const samples = [
			"تيماثاوس الاولى 1:1",
			"1تي 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (acw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (acw)", () => {
		assert.equal(p.parse("تيموثاس الثانية 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2تي 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (acw)", () => {
		const samples = [
			"تيموثاس الثانية 1:1",
			"2تي 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (acw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (acw)", () => {
		assert.equal(p.parse("تيطوس 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("تي 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (acw)", () => {
		const samples = [
			"تيطوس 1:1",
			"تي 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (acw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (acw)", () => {
		assert.equal(p.parse("فليمون 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("فل 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (acw)", () => {
		const samples = [
			"فليمون 1:1",
			"فل 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (acw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (acw)", () => {
		assert.equal(p.parse("العبرانيين 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("عب 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (acw)", () => {
		const samples = [
			"العبرانيين 1:1",
			"عب 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (acw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (acw)", () => {
		assert.equal(p.parse("يعقوب 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("يع 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (acw)", () => {
		const samples = [
			"يعقوب 1:1",
			"يع 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (acw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (acw)", () => {
		assert.equal(p.parse("بطرس الأولى 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1بط 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (acw)", () => {
		const samples = [
			"بطرس الأولى 1:1",
			"1بط 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (acw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (acw)", () => {
		assert.equal(p.parse("بطرس الثانية 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2بط 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (acw)", () => {
		const samples = [
			"بطرس الثانية 1:1",
			"2بط 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (acw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (acw)", () => {
		assert.equal(p.parse("يهوذا 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("يه 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (acw)", () => {
		const samples = [
			"يهوذا 1:1",
			"يه 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (acw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (acw)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("يوحنا الأولى - يوحنا الثالثة").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("يوحنا الأولى – يوحنا الثالثة").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("يوحنا الأولى — يوحنا الثالثة").osis(), "1John.1-3John.1");
	});
});
