import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/aeb.js";

describe("Localized book Rev (aeb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (aeb)", () => {
		assert.equal(p.parse("الرُّؤْيَا 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (aeb)", () => {
		const samples = [
			"الرُّؤْيَا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (aeb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (aeb)", () => {
		assert.equal(p.parse("مَتَّى 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (aeb)", () => {
		const samples = [
			"مَتَّى 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (aeb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (aeb)", () => {
		assert.equal(p.parse("مُرْقُسْ 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (aeb)", () => {
		const samples = [
			"مُرْقُسْ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (aeb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (aeb)", () => {
		assert.equal(p.parse("لُوقَا 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (aeb)", () => {
		const samples = [
			"لُوقَا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (aeb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (aeb)", () => {
		assert.equal(p.parse("يُوحَنَّا الأُولَى 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (aeb)", () => {
		const samples = [
			"يُوحَنَّا الأُولَى 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (aeb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (aeb)", () => {
		assert.equal(p.parse("يُوحَنَّا الثَّانْيَة 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (aeb)", () => {
		const samples = [
			"يُوحَنَّا الثَّانْيَة 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (aeb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (aeb)", () => {
		assert.equal(p.parse("يُوحَنَّا الثَّالْثَة 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (aeb)", () => {
		const samples = [
			"يُوحَنَّا الثَّالْثَة 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (aeb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (aeb)", () => {
		assert.equal(p.parse("يُوحَنَّا 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (aeb)", () => {
		const samples = [
			"يُوحَنَّا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (aeb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (aeb)", () => {
		assert.equal(p.parse("أَعْمَالْ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (aeb)", () => {
		const samples = [
			"أَعْمَالْ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (aeb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (aeb)", () => {
		assert.equal(p.parse("رُومَا 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (aeb)", () => {
		const samples = [
			"رُومَا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (aeb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (aeb)", () => {
		assert.equal(p.parse("كُورِنْثُوسْ الأُولَى 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (aeb)", () => {
		const samples = [
			"كُورِنْثُوسْ الأُولَى 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (aeb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (aeb)", () => {
		assert.equal(p.parse("كُورِنْثُوسْ الثَّانْيَة 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (aeb)", () => {
		const samples = [
			"كُورِنْثُوسْ الثَّانْيَة 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (aeb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (aeb)", () => {
		assert.equal(p.parse("كُولُوسِي 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (aeb)", () => {
		const samples = [
			"كُولُوسِي 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (aeb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (aeb)", () => {
		assert.equal(p.parse("غَلَاطْيَة 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (aeb)", () => {
		const samples = [
			"غَلَاطْيَة 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (aeb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (aeb)", () => {
		assert.equal(p.parse("أَفَسُسْ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (aeb)", () => {
		const samples = [
			"أَفَسُسْ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (aeb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (aeb)", () => {
		assert.equal(p.parse("فِيلِپِّي 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (aeb)", () => {
		const samples = [
			"فِيلِپِّي 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (aeb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (aeb)", () => {
		assert.equal(p.parse("تْسَالُونِيكِي الأُولَى 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (aeb)", () => {
		const samples = [
			"تْسَالُونِيكِي الأُولَى 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (aeb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (aeb)", () => {
		assert.equal(p.parse("تْسَالُونِيكِي الثَّانْيَة 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (aeb)", () => {
		const samples = [
			"تْسَالُونِيكِي الثَّانْيَة 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (aeb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (aeb)", () => {
		assert.equal(p.parse("تِيمُوثَاوُسْ الأُولَى 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (aeb)", () => {
		const samples = [
			"تِيمُوثَاوُسْ الأُولَى 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (aeb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (aeb)", () => {
		assert.equal(p.parse("تِيمُوثَاوُسْ الثَّانْيَة 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (aeb)", () => {
		const samples = [
			"تِيمُوثَاوُسْ الثَّانْيَة 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (aeb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (aeb)", () => {
		assert.equal(p.parse("تِيطُسْ 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (aeb)", () => {
		const samples = [
			"تِيطُسْ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (aeb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (aeb)", () => {
		assert.equal(p.parse("فِلِيمُونْ 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (aeb)", () => {
		const samples = [
			"فِلِيمُونْ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (aeb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (aeb)", () => {
		assert.equal(p.parse("العِبْرَانِيِّينْ 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (aeb)", () => {
		const samples = [
			"العِبْرَانِيِّينْ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (aeb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (aeb)", () => {
		assert.equal(p.parse("يَعْقُوبْ 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (aeb)", () => {
		const samples = [
			"يَعْقُوبْ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (aeb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (aeb)", () => {
		assert.equal(p.parse("بُطْرُسْ الأُولَى 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (aeb)", () => {
		const samples = [
			"بُطْرُسْ الأُولَى 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (aeb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (aeb)", () => {
		assert.equal(p.parse("بُطْرُسْ الثَّانْيَة 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (aeb)", () => {
		const samples = [
			"بُطْرُسْ الثَّانْيَة 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (aeb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (aeb)", () => {
		assert.equal(p.parse("يَهُوذَا 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (aeb)", () => {
		const samples = [
			"يَهُوذَا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (aeb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (aeb)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("يُوحَنَّا الأُولَى - يُوحَنَّا الثَّالْثَة").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("يُوحَنَّا الأُولَى – يُوحَنَّا الثَّالْثَة").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("يُوحَنَّا الأُولَى — يُوحَنَّا الثَّالْثَة").osis(), "1John.1-3John.1");
	});
});
