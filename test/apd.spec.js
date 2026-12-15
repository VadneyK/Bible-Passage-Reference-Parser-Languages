import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/apd.js";

describe("Localized book Rev (apd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (apd)", () => {
		assert.equal(p.parse("Ru’ya 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("رؤيا 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (apd)", () => {
		const samples = [
			"Ru’ya 1:1",
			"رؤيا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (apd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (apd)", () => {
		assert.equal(p.parse("مَتَّى 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matta 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (apd)", () => {
		const samples = [
			"مَتَّى 1:1",
			"Matta 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (apd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (apd)", () => {
		assert.equal(p.parse("Ingīl Marqus 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("مَرْقُس 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Markus 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Marqus 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (apd)", () => {
		const samples = [
			"Ingīl Marqus 1:1",
			"مَرْقُس 1:1",
			"Markus 1:1",
			"Marqus 1:1",
			"Mark 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (apd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (apd)", () => {
		assert.equal(p.parse("لُوقَا 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luuga 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (apd)", () => {
		const samples = [
			"لُوقَا 1:1",
			"Luuga 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (apd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (apd)", () => {
		assert.equal(p.parse("٣ يُوحَنَّا 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yuuḥanna 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yuuḥ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (apd)", () => {
		const samples = [
			"٣ يُوحَنَّا 1:1",
			"3 Yuuḥanna 1:1",
			"3 Yuuḥ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (apd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (apd)", () => {
		assert.equal(p.parse("1 يُوحَنَّا 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yuuḥanna 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yuuḥ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. يُوحَنَّا 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yuuḥanna 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yuuḥ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("١ يُوحَنَّا 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("١ Yuuḥanna 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("١ Yuuḥ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("١. يُوحَنَّا 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("١. Yuuḥanna 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("١. Yuuḥ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (apd)", () => {
		const samples = [
			"1 يُوحَنَّا 1:1",
			"1 Yuuḥanna 1:1",
			"1 Yuuḥ 1:1",
			"1. يُوحَنَّا 1:1",
			"1. Yuuḥanna 1:1",
			"1. Yuuḥ 1:1",
			"١ يُوحَنَّا 1:1",
			"١ Yuuḥanna 1:1",
			"١ Yuuḥ 1:1",
			"١. يُوحَنَّا 1:1",
			"١. Yuuḥanna 1:1",
			"١. Yuuḥ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (apd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (apd)", () => {
		assert.equal(p.parse("2 يُوحَنَّا 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yuuḥanna 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yuuḥ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. يُوحَنَّا 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yuuḥanna 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yuuḥ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("٢ يُوحَنَّا 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("٢ Yuuḥanna 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("٢ Yuuḥ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("٢. يُوحَنَّا 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("٢. Yuuḥanna 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("٢. Yuuḥ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (apd)", () => {
		const samples = [
			"2 يُوحَنَّا 1:1",
			"2 Yuuḥanna 1:1",
			"2 Yuuḥ 1:1",
			"2. يُوحَنَّا 1:1",
			"2. Yuuḥanna 1:1",
			"2. Yuuḥ 1:1",
			"٢ يُوحَنَّا 1:1",
			"٢ Yuuḥanna 1:1",
			"٢ Yuuḥ 1:1",
			"٢. يُوحَنَّا 1:1",
			"٢. Yuuḥanna 1:1",
			"٢. Yuuḥ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (apd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (apd)", () => {
		assert.equal(p.parse("يُوحَنَّا 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yuuḥanna 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yuuḥ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (apd)", () => {
		const samples = [
			"يُوحَنَّا 1:1",
			"Yuuḥanna 1:1",
			"Yuuḥ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (apd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (apd)", () => {
		assert.equal(p.parse("أعمال الرُّسُل 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Avmaal 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Avm 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (apd)", () => {
		const samples = [
			"أعمال الرُّسُل 1:1",
			"Avmaal 1:1",
			"Avm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (apd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (apd)", () => {
		assert.equal(p.parse("رُومِيَه 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Ruumiya 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Ruum 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (apd)", () => {
		const samples = [
			"رُومِيَه 1:1",
			"Ruumiya 1:1",
			"Ruum 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (apd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (apd)", () => {
		assert.equal(p.parse("1 كُورِنْثُوس 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kuurintuus 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kuur 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. كُورِنْثُوس 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kuurintuus 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kuur 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("١ كُورِنْثُوس 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("١ Kuurintuus 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("١ Kuur 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("١. كُورِنْثُوس 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("١. Kuurintuus 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("١. Kuur 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (apd)", () => {
		const samples = [
			"1 كُورِنْثُوس 1:1",
			"1 Kuurintuus 1:1",
			"1 Kuur 1:1",
			"1. كُورِنْثُوس 1:1",
			"1. Kuurintuus 1:1",
			"1. Kuur 1:1",
			"١ كُورِنْثُوس 1:1",
			"١ Kuurintuus 1:1",
			"١ Kuur 1:1",
			"١. كُورِنْثُوس 1:1",
			"١. Kuurintuus 1:1",
			"١. Kuur 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (apd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (apd)", () => {
		assert.equal(p.parse("2 كُورِنْثُوس 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kuurintuus 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kuur 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. كُورِنْثُوس 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kuurintuus 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kuur 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("٢ كُورِنْثُوس 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("٢ Kuurintuus 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("٢ Kuur 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("٢. كُورِنْثُوس 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("٢. Kuurintuus 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("٢. Kuur 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (apd)", () => {
		const samples = [
			"2 كُورِنْثُوس 1:1",
			"2 Kuurintuus 1:1",
			"2 Kuur 1:1",
			"2. كُورِنْثُوس 1:1",
			"2. Kuurintuus 1:1",
			"2. Kuur 1:1",
			"٢ كُورِنْثُوس 1:1",
			"٢ Kuurintuus 1:1",
			"٢ Kuur 1:1",
			"٢. كُورِنْثُوس 1:1",
			"٢. Kuurintuus 1:1",
			"٢. Kuur 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (apd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (apd)", () => {
		assert.equal(p.parse("كُولُوسِّي 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kuuluussi 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kuul 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (apd)", () => {
		const samples = [
			"كُولُوسِّي 1:1",
			"Kuuluussi 1:1",
			"Kuul 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (apd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (apd)", () => {
		assert.equal(p.parse("Ghalaaṭiyya 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("غَلَاطِيَّه 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Ghal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (apd)", () => {
		const samples = [
			"Ghalaaṭiyya 1:1",
			"غَلَاطِيَّه 1:1",
			"Ghal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (apd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (apd)", () => {
		assert.equal(p.parse("Afasus 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("أفَسُس 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Afas 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (apd)", () => {
		const samples = [
			"Afasus 1:1",
			"أفَسُس 1:1",
			"Afas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (apd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (apd)", () => {
		assert.equal(p.parse("Fiilibbi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("فيلِبّي 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fiilib 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (apd)", () => {
		const samples = [
			"Fiilibbi 1:1",
			"فيلِبّي 1:1",
			"Fiilib 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (apd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (apd)", () => {
		assert.equal(p.parse("1 تَسَالُونِيكِي 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tasaluniiki 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tas 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. تَسَالُونِيكِي 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tasaluniiki 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tas 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("١ تَسَالُونِيكِي 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("١ Tasaluniiki 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("١ Tas 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("١. تَسَالُونِيكِي 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("١. Tasaluniiki 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("١. Tas 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (apd)", () => {
		const samples = [
			"1 تَسَالُونِيكِي 1:1",
			"1 Tasaluniiki 1:1",
			"1 Tas 1:1",
			"1. تَسَالُونِيكِي 1:1",
			"1. Tasaluniiki 1:1",
			"1. Tas 1:1",
			"١ تَسَالُونِيكِي 1:1",
			"١ Tasaluniiki 1:1",
			"١ Tas 1:1",
			"١. تَسَالُونِيكِي 1:1",
			"١. Tasaluniiki 1:1",
			"١. Tas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (apd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (apd)", () => {
		assert.equal(p.parse("2 تَسَالُونِيكِي 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tasaluniiki 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tas 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. تَسَالُونِيكِي 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tasaluniiki 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tas 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("٢ تَسَالُونِيكِي 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("٢ Tasaluniiki 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("٢ Tas 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("٢. تَسَالُونِيكِي 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("٢. Tasaluniiki 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("٢. Tas 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (apd)", () => {
		const samples = [
			"2 تَسَالُونِيكِي 1:1",
			"2 Tasaluniiki 1:1",
			"2 Tas 1:1",
			"2. تَسَالُونِيكِي 1:1",
			"2. Tasaluniiki 1:1",
			"2. Tas 1:1",
			"٢ تَسَالُونِيكِي 1:1",
			"٢ Tasaluniiki 1:1",
			"٢ Tas 1:1",
			"٢. تَسَالُونِيكِي 1:1",
			"٢. Tasaluniiki 1:1",
			"٢. Tas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (apd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (apd)", () => {
		assert.equal(p.parse("1 تِيمُوثَاوُس 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timutaawus 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. تِيمُوثَاوُس 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timutaawus 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("١ تِيمُوثَاوُس 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("١ Timutaawus 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("١ Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("١. تِيمُوثَاوُس 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("١. Timutaawus 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("١. Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (apd)", () => {
		const samples = [
			"1 تِيمُوثَاوُس 1:1",
			"1 Timutaawus 1:1",
			"1 Tim 1:1",
			"1. تِيمُوثَاوُس 1:1",
			"1. Timutaawus 1:1",
			"1. Tim 1:1",
			"١ تِيمُوثَاوُس 1:1",
			"١ Timutaawus 1:1",
			"١ Tim 1:1",
			"١. تِيمُوثَاوُس 1:1",
			"١. Timutaawus 1:1",
			"١. Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (apd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (apd)", () => {
		assert.equal(p.parse("2 تِيمُوثَاوُس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timutaawus 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. تِيمُوثَاوُس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timutaawus 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("٢ تِيمُوثَاوُس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("٢ Timutaawus 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("٢ Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("٢. تِيمُوثَاوُس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("٢. Timutaawus 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("٢. Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (apd)", () => {
		const samples = [
			"2 تِيمُوثَاوُس 1:1",
			"2 Timutaawus 1:1",
			"2 Tim 1:1",
			"2. تِيمُوثَاوُس 1:1",
			"2. Timutaawus 1:1",
			"2. Tim 1:1",
			"٢ تِيمُوثَاوُس 1:1",
			"٢ Timutaawus 1:1",
			"٢ Tim 1:1",
			"٢. تِيمُوثَاوُس 1:1",
			"٢. Timutaawus 1:1",
			"٢. Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (apd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (apd)", () => {
		assert.equal(p.parse("Tiiṭus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("تِيطُس 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tiiṭ 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (apd)", () => {
		const samples = [
			"Tiiṭus 1:1",
			"تِيطُس 1:1",
			"Tiiṭ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (apd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (apd)", () => {
		assert.equal(p.parse("فِلِيمُون 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filimuun 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filiim 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (apd)", () => {
		const samples = [
			"فِلِيمُون 1:1",
			"Filimuun 1:1",
			"Filiim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (apd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (apd)", () => {
		assert.equal(p.parse("Vibraaniyyiin 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("عِبرانيين 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Vib 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (apd)", () => {
		const samples = [
			"Vibraaniyyiin 1:1",
			"عِبرانيين 1:1",
			"Vib 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (apd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (apd)", () => {
		assert.equal(p.parse("يَعْقُوب 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yavkuub 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yav 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (apd)", () => {
		const samples = [
			"يَعْقُوب 1:1",
			"Yavkuub 1:1",
			"Yav 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (apd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (apd)", () => {
		assert.equal(p.parse("1 بُطْرُس 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Buṭrus 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Buṭ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. بُطْرُس 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Buṭrus 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Buṭ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("١ بُطْرُس 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("١ Buṭrus 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("١ Buṭ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("١. بُطْرُس 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("١. Buṭrus 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("١. Buṭ 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (apd)", () => {
		const samples = [
			"1 بُطْرُس 1:1",
			"1 Buṭrus 1:1",
			"1 Buṭ 1:1",
			"1. بُطْرُس 1:1",
			"1. Buṭrus 1:1",
			"1. Buṭ 1:1",
			"١ بُطْرُس 1:1",
			"١ Buṭrus 1:1",
			"١ Buṭ 1:1",
			"١. بُطْرُس 1:1",
			"١. Buṭrus 1:1",
			"١. Buṭ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (apd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (apd)", () => {
		assert.equal(p.parse("2 بُطْرُس 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Buṭrus 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Buṭ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. بُطْرُس 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Buṭrus 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Buṭ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("٢ بُطْرُس 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("٢ Buṭrus 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("٢ Buṭ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("٢. بُطْرُس 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("٢. Buṭrus 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("٢. Buṭ 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (apd)", () => {
		const samples = [
			"2 بُطْرُس 1:1",
			"2 Buṭrus 1:1",
			"2 Buṭ 1:1",
			"2. بُطْرُس 1:1",
			"2. Buṭrus 1:1",
			"2. Buṭ 1:1",
			"٢ بُطْرُس 1:1",
			"٢ Buṭrus 1:1",
			"٢ Buṭ 1:1",
			"٢. بُطْرُس 1:1",
			"٢. Buṭrus 1:1",
			"٢. Buṭ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (apd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (apd)", () => {
		assert.equal(p.parse("يَهُوذَا 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yahuuza 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yah 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (apd)", () => {
		const samples = [
			"يَهُوذَا 1:1",
			"Yahuuza 1:1",
			"Yah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (apd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (apd)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 يُوحَنَّا - ٣ يُوحَنَّا").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 يُوحَنَّا – ٣ يُوحَنَّا").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 يُوحَنَّا — ٣ يُوحَنَّا").osis(), "1John.1-3John.1");
	});
});
