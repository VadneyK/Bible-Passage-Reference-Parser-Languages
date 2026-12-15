import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/skr.js";

describe("Localized book Rev (skr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (skr)", () => {
		assert.equal(p.parse("مُکاشفہ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (skr)", () => {
		const samples = [
			"مُکاشفہ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (skr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (skr)", () => {
		assert.equal(p.parse("متّی 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (skr)", () => {
		const samples = [
			"متّی 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (skr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (skr)", () => {
		assert.equal(p.parse("مرقس 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (skr)", () => {
		const samples = [
			"مرقس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (skr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (skr)", () => {
		assert.equal(p.parse("لُوقا 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (skr)", () => {
		const samples = [
			"لُوقا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (skr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (skr)", () => {
		assert.equal(p.parse("1 یُوحنّا 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. یُوحنّا 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (skr)", () => {
		const samples = [
			"1 یُوحنّا 1:1",
			"1. یُوحنّا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (skr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (skr)", () => {
		assert.equal(p.parse("2 یُوحنّا 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. یُوحنّا 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (skr)", () => {
		const samples = [
			"2 یُوحنّا 1:1",
			"2. یُوحنّا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (skr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (skr)", () => {
		assert.equal(p.parse("3 یُوحنّا 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. یُوحنّا 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (skr)", () => {
		const samples = [
			"3 یُوحنّا 1:1",
			"3. یُوحنّا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (skr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (skr)", () => {
		assert.equal(p.parse("یُوحنّا 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (skr)", () => {
		const samples = [
			"یُوحنّا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (skr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (skr)", () => {
		assert.equal(p.parse("اعمال 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (skr)", () => {
		const samples = [
			"اعمال 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (skr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (skr)", () => {
		assert.equal(p.parse("رومیاں 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("رومیوں 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (skr)", () => {
		const samples = [
			"رومیاں 1:1",
			"رومیوں 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (skr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (skr)", () => {
		assert.equal(p.parse("1کُرِنتھِیوں 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (skr)", () => {
		const samples = [
			"1کُرِنتھِیوں 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (skr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (skr)", () => {
		assert.equal(p.parse("2کُرِنتھِیوں 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (skr)", () => {
		const samples = [
			"2کُرِنتھِیوں 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (skr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (skr)", () => {
		assert.equal(p.parse("کلُسِّیوں 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (skr)", () => {
		const samples = [
			"کلُسِّیوں 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (skr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (skr)", () => {
		assert.equal(p.parse("گلتِیوں 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (skr)", () => {
		const samples = [
			"گلتِیوں 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (skr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (skr)", () => {
		assert.equal(p.parse("اِفِسیوں 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (skr)", () => {
		const samples = [
			"اِفِسیوں 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (skr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (skr)", () => {
		assert.equal(p.parse("فِلِپّیوں 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (skr)", () => {
		const samples = [
			"فِلِپّیوں 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (skr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (skr)", () => {
		assert.equal(p.parse("1 تھِسّلُنیکیوں 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. تھِسّلُنیکیوں 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1تھِسّلُنیکیوں 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (skr)", () => {
		const samples = [
			"1 تھِسّلُنیکیوں 1:1",
			"1. تھِسّلُنیکیوں 1:1",
			"1تھِسّلُنیکیوں 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (skr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (skr)", () => {
		assert.equal(p.parse("2 تھِسّلُنیکیوں 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. تھِسّلُنیکیوں 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2تھِسّلُنیکیوں 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (skr)", () => {
		const samples = [
			"2 تھِسّلُنیکیوں 1:1",
			"2. تھِسّلُنیکیوں 1:1",
			"2تھِسّلُنیکیوں 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (skr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (skr)", () => {
		assert.equal(p.parse("1 تِیمُتھِیُس 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. تِیمُتھِیُس 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (skr)", () => {
		const samples = [
			"1 تِیمُتھِیُس 1:1",
			"1. تِیمُتھِیُس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (skr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (skr)", () => {
		assert.equal(p.parse("2 تِیمُتھِیُس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. تِیمُتھِیُس 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (skr)", () => {
		const samples = [
			"2 تِیمُتھِیُس 1:1",
			"2. تِیمُتھِیُس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (skr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (skr)", () => {
		assert.equal(p.parse("طِطُس 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (skr)", () => {
		const samples = [
			"طِطُس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (skr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (skr)", () => {
		assert.equal(p.parse("فِلیمون 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (skr)", () => {
		const samples = [
			"فِلیمون 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (skr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (skr)", () => {
		assert.equal(p.parse("عبرانیاں 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("عبرانیوں 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (skr)", () => {
		const samples = [
			"عبرانیاں 1:1",
			"عبرانیوں 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (skr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (skr)", () => {
		assert.equal(p.parse("یعقُوب 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (skr)", () => {
		const samples = [
			"یعقُوب 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (skr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (skr)", () => {
		assert.equal(p.parse("1 پطرس 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. پطرس 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (skr)", () => {
		const samples = [
			"1 پطرس 1:1",
			"1. پطرس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (skr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (skr)", () => {
		assert.equal(p.parse("2 پطرس 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. پطرس 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (skr)", () => {
		const samples = [
			"2 پطرس 1:1",
			"2. پطرس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (skr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (skr)", () => {
		assert.equal(p.parse("یہُوداہ 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (skr)", () => {
		const samples = [
			"یہُوداہ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (skr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (skr)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 یُوحنّا - 3 یُوحنّا").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 یُوحنّا – 3 یُوحنّا").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 یُوحنّا — 3 یُوحنّا").osis(), "1John.1-3John.1");
	});
});
