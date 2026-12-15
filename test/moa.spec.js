import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/moa.js";

describe("Localized book Rev (moa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (moa)", () => {
		assert.equal(p.parse("‑Yrɛ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (moa)", () => {
		const samples = [
			"‑Yrɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (moa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (moa)", () => {
		assert.equal(p.parse("Matie 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (moa)", () => {
		const samples = [
			"Matie 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (moa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (moa)", () => {
		assert.equal(p.parse("Maki 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mak 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (moa)", () => {
		const samples = [
			"Maki 1:1",
			"Mak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (moa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (moa)", () => {
		assert.equal(p.parse("Luki 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (moa)", () => {
		const samples = [
			"Luki 1:1",
			"Luk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (moa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (moa)", () => {
		assert.equal(p.parse("1Za 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Zaan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Zaan 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (moa)", () => {
		const samples = [
			"1Za 1:1",
			"1 Zaan 1:1",
			"1. Zaan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (moa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (moa)", () => {
		assert.equal(p.parse("2Za 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Zaan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Zaan 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (moa)", () => {
		const samples = [
			"2Za 1:1",
			"2 Zaan 1:1",
			"2. Zaan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (moa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (moa)", () => {
		assert.equal(p.parse("3 Zaan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Za 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (moa)", () => {
		const samples = [
			"3 Zaan 1:1",
			"3Za 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (moa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (moa)", () => {
		assert.equal(p.parse("Zaan 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (moa)", () => {
		const samples = [
			"Zaan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (moa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (moa)", () => {
		assert.equal(p.parse("Klɛza 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Klɛ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (moa)", () => {
		const samples = [
			"Klɛza 1:1",
			"Klɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (moa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (moa)", () => {
		assert.equal(p.parse("Romɛ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (moa)", () => {
		const samples = [
			"Romɛ 1:1",
			"Rom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (moa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (moa)", () => {
		assert.equal(p.parse("1 Korɛnti 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korɛnti 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Kor 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (moa)", () => {
		const samples = [
			"1 Korɛnti 1:1",
			"1. Korɛnti 1:1",
			"1Kor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (moa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (moa)", () => {
		assert.equal(p.parse("2 Korɛnti 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korɛnti 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Kor 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (moa)", () => {
		const samples = [
			"2 Korɛnti 1:1",
			"2. Korɛnti 1:1",
			"2Kor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (moa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (moa)", () => {
		assert.equal(p.parse("Kolɔsi 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (moa)", () => {
		const samples = [
			"Kolɔsi 1:1",
			"Kol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (moa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (moa)", () => {
		assert.equal(p.parse("Galasi 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (moa)", () => {
		const samples = [
			"Galasi 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (moa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (moa)", () => {
		assert.equal(p.parse("Efɛzi 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efɛ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (moa)", () => {
		const samples = [
			"Efɛzi 1:1",
			"Efɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (moa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (moa)", () => {
		assert.equal(p.parse("Filipu 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filp 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (moa)", () => {
		const samples = [
			"Filipu 1:1",
			"Filp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (moa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (moa)", () => {
		assert.equal(p.parse("1 Tesaloniki 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesaloniki 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Tes 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (moa)", () => {
		const samples = [
			"1 Tesaloniki 1:1",
			"1. Tesaloniki 1:1",
			"1Tes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (moa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (moa)", () => {
		assert.equal(p.parse("2 Tesaloniki 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesaloniki 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Tes 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (moa)", () => {
		const samples = [
			"2 Tesaloniki 1:1",
			"2. Tesaloniki 1:1",
			"2Tes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (moa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (moa)", () => {
		assert.equal(p.parse("1 Timote 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timote 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (moa)", () => {
		const samples = [
			"1 Timote 1:1",
			"1. Timote 1:1",
			"1Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (moa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (moa)", () => {
		assert.equal(p.parse("2 Timote 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timote 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (moa)", () => {
		const samples = [
			"2 Timote 1:1",
			"2. Timote 1:1",
			"2Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (moa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (moa)", () => {
		assert.equal(p.parse("Titi 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (moa)", () => {
		const samples = [
			"Titi 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (moa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (moa)", () => {
		assert.equal(p.parse("Filemɔ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Film 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (moa)", () => {
		const samples = [
			"Filemɔ 1:1",
			"Film 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (moa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (moa)", () => {
		assert.equal(p.parse("Ebre 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ebr 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (moa)", () => {
		const samples = [
			"Ebre 1:1",
			"Ebr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (moa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (moa)", () => {
		assert.equal(p.parse("Zaki 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Zak 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (moa)", () => {
		const samples = [
			"Zaki 1:1",
			"Zak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (moa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (moa)", () => {
		assert.equal(p.parse("1 Piɛri 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Piɛri 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pi 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (moa)", () => {
		const samples = [
			"1 Piɛri 1:1",
			"1. Piɛri 1:1",
			"1Pi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (moa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (moa)", () => {
		assert.equal(p.parse("2 Piɛri 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Piɛri 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pi 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (moa)", () => {
		const samples = [
			"2 Piɛri 1:1",
			"2. Piɛri 1:1",
			"2Pi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (moa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (moa)", () => {
		assert.equal(p.parse("Zudi 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Zud 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (moa)", () => {
		const samples = [
			"Zudi 1:1",
			"Zud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (moa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (moa)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Za - 3 Zaan").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Za – 3 Zaan").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Za — 3 Zaan").osis(), "1John.1-3John.1");
	});
});
