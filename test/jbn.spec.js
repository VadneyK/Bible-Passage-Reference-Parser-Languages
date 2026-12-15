import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/jbn.js";

describe("Localized book Gen (jbn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (jbn)", () => {
		assert.equal(p.parse("التَّكوِين 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("تك 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (jbn)", () => {
		const samples = [
			"التَّكوِين 1:1",
			"تك 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (jbn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (jbn)", () => {
		assert.equal(p.parse("رَاعُوثَ 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("را 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (jbn)", () => {
		const samples = [
			"رَاعُوثَ 1:1",
			"را 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (jbn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (jbn)", () => {
		assert.equal(p.parse("دانيال 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("دان 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (jbn)", () => {
		const samples = [
			"دانيال 1:1",
			"دان 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (jbn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (jbn)", () => {
		assert.equal(p.parse("مَرقُس 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("مر 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (jbn)", () => {
		const samples = [
			"مَرقُس 1:1",
			"مر 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (jbn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (jbn)", () => {
		assert.equal(p.parse("لُوقَا 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("لو 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (jbn)", () => {
		const samples = [
			"لُوقَا 1:1",
			"لو 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (jbn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (jbn)", () => {
		assert.equal(p.parse("1يُوحَنَّ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1يو 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (jbn)", () => {
		const samples = [
			"1يُوحَنَّ 1:1",
			"1يو 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (jbn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (jbn)", () => {
		assert.equal(p.parse("2يُوحَنَّ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2يو 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (jbn)", () => {
		const samples = [
			"2يُوحَنَّ 1:1",
			"2يو 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (jbn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (jbn)", () => {
		assert.equal(p.parse("3يُوحَنَّ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3يو 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (jbn)", () => {
		const samples = [
			"3يُوحَنَّ 1:1",
			"3يو 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (jbn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (jbn)", () => {
		assert.equal(p.parse("1كُورِنتُوس 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1كو 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (jbn)", () => {
		const samples = [
			"1كُورِنتُوس 1:1",
			"1كو 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (jbn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (jbn)", () => {
		assert.equal(p.parse("أَفَسُس 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("أف 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (jbn)", () => {
		const samples = [
			"أَفَسُس 1:1",
			"أف 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (jbn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (jbn)", () => {
		assert.equal(p.parse("فِيلِبِّي 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("في 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (jbn)", () => {
		const samples = [
			"فِيلِبِّي 1:1",
			"في 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (jbn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (jbn)", () => {
		assert.equal(p.parse("1تسَلُونِيكِ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1تس 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (jbn)", () => {
		const samples = [
			"1تسَلُونِيكِ 1:1",
			"1تس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (jbn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (jbn)", () => {
		assert.equal(p.parse("يَعقُوب 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("يع 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (jbn)", () => {
		const samples = [
			"يَعقُوب 1:1",
			"يع 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (jbn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (jbn)", () => {
		assert.equal(p.parse("1بُطرُس 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1بط 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (jbn)", () => {
		const samples = [
			"1بُطرُس 1:1",
			"1بط 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (jbn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (jbn)", () => {
		assert.equal(p.parse("2بُطرُس 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2بط 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (jbn)", () => {
		const samples = [
			"2بُطرُس 1:1",
			"2بط 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (jbn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (jbn)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1يُوحَنَّ - 3يُوحَنَّ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1يُوحَنَّ – 3يُوحَنَّ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1يُوحَنَّ — 3يُوحَنَّ").osis(), "1John.1-3John.1");
	});
});
