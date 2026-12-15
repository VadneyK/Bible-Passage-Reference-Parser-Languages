import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/adj.js";

describe("Localized book Rev (adj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (adj)", () => {
		assert.equal(p.parse("Ów eke Jan ɛkn es ɛkn ɛm 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Es Ɛkn 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (adj)", () => {
		const samples = [
			"Ów eke Jan ɛkn es ɛkn ɛm 1:1",
			"Es Ɛkn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (adj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (adj)", () => {
		assert.equal(p.parse("Matie e lɛl 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matie 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (adj)", () => {
		const samples = [
			"Matie e lɛl 1:1",
			"Matie 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (adj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (adj)", () => {
		assert.equal(p.parse("Mark e lɛl 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (adj)", () => {
		const samples = [
			"Mark e lɛl 1:1",
			"Mark 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (adj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (adj)", () => {
		assert.equal(p.parse("Luk e lɛl 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (adj)", () => {
		const samples = [
			"Luk e lɛl 1:1",
			"Luk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (adj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (adj)", () => {
		assert.equal(p.parse("Jan e lɛl krɛkrɛ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Jan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jan 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (adj)", () => {
		const samples = [
			"Jan e lɛl krɛkrɛ 1:1",
			"1 Jan 1:1",
			"1. Jan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (adj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (adj)", () => {
		assert.equal(p.parse("Jan e lɛl yony ɛm 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Jan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jan 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (adj)", () => {
		const samples = [
			"Jan e lɛl yony ɛm 1:1",
			"2 Jan 1:1",
			"2. Jan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (adj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (adj)", () => {
		assert.equal(p.parse("Jan e lɛl nyahan ɛm 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Jan 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (adj)", () => {
		const samples = [
			"Jan e lɛl nyahan ɛm 1:1",
			"3 Jan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (adj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (adj)", () => {
		assert.equal(p.parse("Jan e lɛl 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jan 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (adj)", () => {
		const samples = [
			"Jan e lɛl 1:1",
			"Jan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (adj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (adj)", () => {
		assert.equal(p.parse("Ɛrm ɛsɛl ecʼob kok e lɛl 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Ob Kok 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (adj)", () => {
		const samples = [
			"Ɛrm ɛsɛl ecʼob kok e lɛl 1:1",
			"Ob Kok 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (adj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (adj)", () => {
		assert.equal(p.parse("Rom eyŋ e lɛl 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (adj)", () => {
		const samples = [
			"Rom eyŋ e lɛl 1:1",
			"Rom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (adj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (adj)", () => {
		assert.equal(p.parse("Korɛnt eyŋ e lɛl krɛkrɛ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Korɛnt 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korɛnt 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (adj)", () => {
		const samples = [
			"Korɛnt eyŋ e lɛl krɛkrɛ 1:1",
			"1 Korɛnt 1:1",
			"1. Korɛnt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (adj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (adj)", () => {
		assert.equal(p.parse("Korɛnt eyŋ e lɛl yony ɛm 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Korɛnt 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korɛnt 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (adj)", () => {
		const samples = [
			"Korɛnt eyŋ e lɛl yony ɛm 1:1",
			"2 Korɛnt 1:1",
			"2. Korɛnt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (adj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (adj)", () => {
		assert.equal(p.parse("Kolↄs eyŋ e lɛl 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kolↄs 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (adj)", () => {
		const samples = [
			"Kolↄs eyŋ e lɛl 1:1",
			"Kolↄs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (adj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (adj)", () => {
		assert.equal(p.parse("Galat eyŋ e lɛl 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Galat 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (adj)", () => {
		const samples = [
			"Galat eyŋ e lɛl 1:1",
			"Galat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (adj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (adj)", () => {
		assert.equal(p.parse("Efɛs eyŋ e lɛl 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efɛs 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (adj)", () => {
		const samples = [
			"Efɛs eyŋ e lɛl 1:1",
			"Efɛs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (adj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (adj)", () => {
		assert.equal(p.parse("Filip eyŋ e lɛl 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filip 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (adj)", () => {
		const samples = [
			"Filip eyŋ e lɛl 1:1",
			"Filip 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (adj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (adj)", () => {
		assert.equal(p.parse("Tesaloni eyŋ e lɛl krɛkrɛ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tesaloni 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesaloni 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (adj)", () => {
		const samples = [
			"Tesaloni eyŋ e lɛl krɛkrɛ 1:1",
			"1 Tesaloni 1:1",
			"1. Tesaloni 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (adj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (adj)", () => {
		assert.equal(p.parse("Tesaloni eyŋ e lɛl yony ɛm 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tesaloni 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesaloni 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (adj)", () => {
		const samples = [
			"Tesaloni eyŋ e lɛl yony ɛm 1:1",
			"2 Tesaloni 1:1",
			"2. Tesaloni 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (adj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (adj)", () => {
		assert.equal(p.parse("Timote e lɛl krɛkrɛ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timote 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timote 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (adj)", () => {
		const samples = [
			"Timote e lɛl krɛkrɛ 1:1",
			"1 Timote 1:1",
			"1. Timote 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (adj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (adj)", () => {
		assert.equal(p.parse("Timote e lɛl yony ɛm 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timote 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timote 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (adj)", () => {
		const samples = [
			"Timote e lɛl yony ɛm 1:1",
			"2 Timote 1:1",
			"2. Timote 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (adj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (adj)", () => {
		assert.equal(p.parse("Tit e lɛl 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (adj)", () => {
		const samples = [
			"Tit e lɛl 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (adj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (adj)", () => {
		assert.equal(p.parse("Filemↄ e lɛl 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filemↄ 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (adj)", () => {
		const samples = [
			"Filemↄ e lɛl 1:1",
			"Filemↄ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (adj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (adj)", () => {
		assert.equal(p.parse("Ebre eyŋ e lɛl 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ebre 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (adj)", () => {
		const samples = [
			"Ebre eyŋ e lɛl 1:1",
			"Ebre 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (adj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (adj)", () => {
		assert.equal(p.parse("Jak e lɛl 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jak 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (adj)", () => {
		const samples = [
			"Jak e lɛl 1:1",
			"Jak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (adj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (adj)", () => {
		assert.equal(p.parse("Piɛr e lɛl krɛkrɛ yony ɛm 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Piɛr 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Piɛr 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (adj)", () => {
		const samples = [
			"Piɛr e lɛl krɛkrɛ yony ɛm 1:1",
			"2 Piɛr 1:1",
			"2. Piɛr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (adj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (adj)", () => {
		assert.equal(p.parse("Piɛr e lɛl krɛkrɛ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Piɛr 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Piɛr 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (adj)", () => {
		const samples = [
			"Piɛr e lɛl krɛkrɛ 1:1",
			"1 Piɛr 1:1",
			"1. Piɛr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (adj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (adj)", () => {
		assert.equal(p.parse("Jud e lɛl ekʼawŋ 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jud 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (adj)", () => {
		const samples = [
			"Jud e lɛl ekʼawŋ 1:1",
			"Jud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (adj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (adj)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Jan e lɛl krɛkrɛ - Jan e lɛl nyahan ɛm").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Jan e lɛl krɛkrɛ – Jan e lɛl nyahan ɛm").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Jan e lɛl krɛkrɛ — Jan e lɛl nyahan ɛm").osis(), "1John.1-3John.1");
	});
});
