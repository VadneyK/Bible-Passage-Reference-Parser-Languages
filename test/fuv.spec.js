import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/fuv.js";

describe("Localized book Rev (fuv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (fuv)", () => {
		assert.equal(p.parse("Wahayu Yahaya 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("وَحَيُ يَحَيَ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Wy 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (fuv)", () => {
		const samples = [
			"Wahayu Yahaya 1:1",
			"وَحَيُ يَحَيَ 1:1",
			"Wy 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (fuv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (fuv)", () => {
		assert.equal(p.parse("Maatiyu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("مَاتِيُ 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Maat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (fuv)", () => {
		const samples = [
			"Maatiyu 1:1",
			"مَاتِيُ 1:1",
			"Maat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (fuv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (fuv)", () => {
		assert.equal(p.parse("مَرْکُسْ 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Markus 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mar 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (fuv)", () => {
		const samples = [
			"مَرْکُسْ 1:1",
			"Markus 1:1",
			"Mar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (fuv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (fuv)", () => {
		assert.equal(p.parse("Luka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("لُکَ 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (fuv)", () => {
		const samples = [
			"Luka 1:1",
			"لُکَ 1:1",
			"Luk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (fuv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (fuv)", () => {
		assert.equal(p.parse("1Yah 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yahaya 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 يَحَيَ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yahaya 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. يَحَيَ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (fuv)", () => {
		const samples = [
			"1Yah 1:1",
			"1 Yahaya 1:1",
			"1 يَحَيَ 1:1",
			"1. Yahaya 1:1",
			"1. يَحَيَ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (fuv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (fuv)", () => {
		assert.equal(p.parse("2Yah 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yahaya 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 يَحَيَ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yahaya 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. يَحَيَ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (fuv)", () => {
		const samples = [
			"2Yah 1:1",
			"2 Yahaya 1:1",
			"2 يَحَيَ 1:1",
			"2. Yahaya 1:1",
			"2. يَحَيَ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (fuv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (fuv)", () => {
		assert.equal(p.parse("3 Yahaya 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 يَحَيَ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Yah 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (fuv)", () => {
		const samples = [
			"3 Yahaya 1:1",
			"3 يَحَيَ 1:1",
			"3Yah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (fuv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (fuv)", () => {
		assert.equal(p.parse("Yahaya 1:1").osis(), "John.1.1");
		assert.equal(p.parse("يَحَيَ 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yah 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (fuv)", () => {
		const samples = [
			"Yahaya 1:1",
			"يَحَيَ 1:1",
			"Yah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (fuv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (fuv)", () => {
		assert.equal(p.parse("Kuuɗe Lilaaɓe 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("کُوطٜ لِلَاٻٜ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Kl 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (fuv)", () => {
		const samples = [
			"Kuuɗe Lilaaɓe 1:1",
			"کُوطٜ لِلَاٻٜ 1:1",
			"Kl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (fuv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (fuv)", () => {
		assert.equal(p.parse("رٛومَنْکٛعٜنْ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Roomanko'en 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Room 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (fuv)", () => {
		const samples = [
			"رٛومَنْکٛعٜنْ 1:1",
			"Roomanko'en 1:1",
			"Room 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (fuv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (fuv)", () => {
		assert.equal(p.parse("1 کٛرِنْتِيَنْکٛعٜنْ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Korintiyanko'en 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. کٛرِنْتِيَنْکٛعٜنْ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korintiyanko'en 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Kor 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (fuv)", () => {
		const samples = [
			"1 کٛرِنْتِيَنْکٛعٜنْ 1:1",
			"1 Korintiyanko'en 1:1",
			"1. کٛرِنْتِيَنْکٛعٜنْ 1:1",
			"1. Korintiyanko'en 1:1",
			"1Kor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (fuv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (fuv)", () => {
		assert.equal(p.parse("2 کٛرِنْتِيَنْکٛعٜنْ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Korintiyanko'en 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. کٛرِنْتِيَنْکٛعٜنْ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korintiyanko'en 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Kor 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (fuv)", () => {
		const samples = [
			"2 کٛرِنْتِيَنْکٛعٜنْ 1:1",
			"2 Korintiyanko'en 1:1",
			"2. کٛرِنْتِيَنْکٛعٜنْ 1:1",
			"2. Korintiyanko'en 1:1",
			"2Kor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (fuv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (fuv)", () => {
		assert.equal(p.parse("کٛلٛوسِيَنْکٛعٜنْ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Koloosiyanko'en 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (fuv)", () => {
		const samples = [
			"کٛلٛوسِيَنْکٛعٜنْ 1:1",
			"Koloosiyanko'en 1:1",
			"Kol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (fuv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (fuv)", () => {
		assert.equal(p.parse("غَلَاتِيَنْکٛعٜنْ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Galaatiyanko'en 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (fuv)", () => {
		const samples = [
			"غَلَاتِيَنْکٛعٜنْ 1:1",
			"Galaatiyanko'en 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (fuv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (fuv)", () => {
		assert.equal(p.parse("اَافِسَنْکٛعٜنْ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Aafisanko'en 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Aaf 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (fuv)", () => {
		const samples = [
			"اَافِسَنْکٛعٜنْ 1:1",
			"Aafisanko'en 1:1",
			"Aaf 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (fuv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (fuv)", () => {
		assert.equal(p.parse("فِلِبِيَنْکٛعٜنْ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filibiyanko'en 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filib 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (fuv)", () => {
		const samples = [
			"فِلِبِيَنْکٛعٜنْ 1:1",
			"Filibiyanko'en 1:1",
			"Filib 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (fuv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (fuv)", () => {
		assert.equal(p.parse("1 تَسَلٛونِکَنْکٛعٜنْ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tasaloonikanko'en 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. تَسَلٛونِکَنْکٛعٜنْ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tasaloonikanko'en 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Tas 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (fuv)", () => {
		const samples = [
			"1 تَسَلٛونِکَنْکٛعٜنْ 1:1",
			"1 Tasaloonikanko'en 1:1",
			"1. تَسَلٛونِکَنْکٛعٜنْ 1:1",
			"1. Tasaloonikanko'en 1:1",
			"1Tas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (fuv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (fuv)", () => {
		assert.equal(p.parse("2 تَسَلٛونِکَنْکٛعٜنْ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tasaloonikanko'en 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. تَسَلٛونِکَنْکٛعٜنْ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tasaloonikanko'en 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Tas 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (fuv)", () => {
		const samples = [
			"2 تَسَلٛونِکَنْکٛعٜنْ 1:1",
			"2 Tasaloonikanko'en 1:1",
			"2. تَسَلٛونِکَنْکٛعٜنْ 1:1",
			"2. Tasaloonikanko'en 1:1",
			"2Tas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (fuv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (fuv)", () => {
		assert.equal(p.parse("1 Timooti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 تِمٛوتِ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timooti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. تِمٛوتِ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (fuv)", () => {
		const samples = [
			"1 Timooti 1:1",
			"1 تِمٛوتِ 1:1",
			"1. Timooti 1:1",
			"1. تِمٛوتِ 1:1",
			"1Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (fuv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (fuv)", () => {
		assert.equal(p.parse("2 Timooti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 تِمٛوتِ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timooti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. تِمٛوتِ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (fuv)", () => {
		const samples = [
			"2 Timooti 1:1",
			"2 تِمٛوتِ 1:1",
			"2. Timooti 1:1",
			"2. تِمٛوتِ 1:1",
			"2Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (fuv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (fuv)", () => {
		assert.equal(p.parse("تِيتُسْ 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tiitus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tiit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (fuv)", () => {
		const samples = [
			"تِيتُسْ 1:1",
			"Tiitus 1:1",
			"Tiit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (fuv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (fuv)", () => {
		assert.equal(p.parse("فِلِمٛنْ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filimon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filim 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (fuv)", () => {
		const samples = [
			"فِلِمٛنْ 1:1",
			"Filimon 1:1",
			"Filim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (fuv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (fuv)", () => {
		assert.equal(p.parse("اِبْرَانِيَنْکٛعٜنْ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ibraaniyanko'en 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ibr 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (fuv)", () => {
		const samples = [
			"اِبْرَانِيَنْکٛعٜنْ 1:1",
			"Ibraaniyanko'en 1:1",
			"Ibr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (fuv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (fuv)", () => {
		assert.equal(p.parse("Yaakubu 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("يَاکُبُ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yaak 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (fuv)", () => {
		const samples = [
			"Yaakubu 1:1",
			"يَاکُبُ 1:1",
			"Yaak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (fuv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (fuv)", () => {
		assert.equal(p.parse("1 بِيتُرُسْ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Biiturus 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. بِيتُرُسْ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Biiturus 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Biit 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (fuv)", () => {
		const samples = [
			"1 بِيتُرُسْ 1:1",
			"1 Biiturus 1:1",
			"1. بِيتُرُسْ 1:1",
			"1. Biiturus 1:1",
			"1Biit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (fuv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (fuv)", () => {
		assert.equal(p.parse("2 بِيتُرُسْ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Biiturus 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. بِيتُرُسْ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Biiturus 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Biit 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (fuv)", () => {
		const samples = [
			"2 بِيتُرُسْ 1:1",
			"2 Biiturus 1:1",
			"2. بِيتُرُسْ 1:1",
			"2. Biiturus 1:1",
			"2Biit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (fuv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (fuv)", () => {
		assert.equal(p.parse("Yahuuda 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("يَحُودَ 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yahu 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (fuv)", () => {
		const samples = [
			"Yahuuda 1:1",
			"يَحُودَ 1:1",
			"Yahu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (fuv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (fuv)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yah - 3 Yahaya").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yah – 3 Yahaya").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yah — 3 Yahaya").osis(), "1John.1-3John.1");
	});
});
