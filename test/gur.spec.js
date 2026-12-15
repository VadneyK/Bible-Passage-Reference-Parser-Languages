import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/gur.js";

describe("Localized book Rev (gur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (gur)", () => {
		assert.equal(p.parse("Lilegere 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Pukre 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Lil 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Puk 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (gur)", () => {
		const samples = [
			"Lilegere 1:1",
			"Pukre 1:1",
			"Lil 1:1",
			"Puk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (gur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (gur)", () => {
		assert.equal(p.parse("Amatie 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (gur)", () => {
		const samples = [
			"Amatie 1:1",
			"Matu 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (gur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (gur)", () => {
		assert.equal(p.parse("Amarkɩ 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Maki 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mak 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mar 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (gur)", () => {
		const samples = [
			"Amarkɩ 1:1",
			"Maki 1:1",
			"Mak 1:1",
			"Mar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (gur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (gur)", () => {
		assert.equal(p.parse("Aluki 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luki 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (gur)", () => {
		const samples = [
			"Aluki 1:1",
			"Luki 1:1",
			"Luk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (gur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (gur)", () => {
		assert.equal(p.parse("1Zã 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yɔn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Zã 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yɔn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Zã 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (gur)", () => {
		const samples = [
			"1Zã 1:1",
			"1 Yɔn 1:1",
			"1 Zã 1:1",
			"1. Yɔn 1:1",
			"1. Zã 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (gur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (gur)", () => {
		assert.equal(p.parse("2Zã 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yɔn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Zã 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yɔn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Zã 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (gur)", () => {
		const samples = [
			"2Zã 1:1",
			"2 Yɔn 1:1",
			"2 Zã 1:1",
			"2. Yɔn 1:1",
			"2. Zã 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (gur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (gur)", () => {
		assert.equal(p.parse("3 Yɔn 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Zã 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Zã 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (gur)", () => {
		const samples = [
			"3 Yɔn 1:1",
			"3 Zã 1:1",
			"3Zã 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (gur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (gur)", () => {
		assert.equal(p.parse("Azã 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yɔn 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (gur)", () => {
		const samples = [
			"Azã 1:1",
			"Yɔn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (gur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (gur)", () => {
		assert.equal(p.parse("Tõoma 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Tuuma 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Tuum 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Tõo 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (gur)", () => {
		const samples = [
			"Tõoma 1:1",
			"Tuuma 1:1",
			"Tuum 1:1",
			"Tõo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (gur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (gur)", () => {
		assert.equal(p.parse("Aromduma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("aRom 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (gur)", () => {
		const samples = [
			"Aromduma 1:1",
			"aRom 1:1",
			"Rom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (gur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (gur)", () => {
		assert.equal(p.parse("1 Korintiduma 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Korẽntɩ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korintiduma 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korẽntɩ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Ko 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (gur)", () => {
		const samples = [
			"1 Korintiduma 1:1",
			"1 Korẽntɩ 1:1",
			"1 Kor 1:1",
			"1. Korintiduma 1:1",
			"1. Korẽntɩ 1:1",
			"1. Kor 1:1",
			"1Ko 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (gur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (gur)", () => {
		assert.equal(p.parse("2 Korintiduma 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Korẽntɩ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korintiduma 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korẽntɩ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Ko 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (gur)", () => {
		const samples = [
			"2 Korintiduma 1:1",
			"2 Korẽntɩ 1:1",
			"2 Kor 1:1",
			"2. Korintiduma 1:1",
			"2. Korẽntɩ 1:1",
			"2. Kor 1:1",
			"2Ko 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (gur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (gur)", () => {
		assert.equal(p.parse("Kolosiduma 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kolɔsɩ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (gur)", () => {
		const samples = [
			"Kolosiduma 1:1",
			"Kolɔsɩ 1:1",
			"Kol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (gur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (gur)", () => {
		assert.equal(p.parse("Galatiyaduma 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Galatɩ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (gur)", () => {
		const samples = [
			"Galatiyaduma 1:1",
			"Galatɩ 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (gur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (gur)", () => {
		assert.equal(p.parse("Ɛfisuduma 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efɛɛzɩ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efɛ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ɛfi 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (gur)", () => {
		const samples = [
			"Ɛfisuduma 1:1",
			"Efɛɛzɩ 1:1",
			"Efɛ 1:1",
			"Ɛfi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (gur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (gur)", () => {
		assert.equal(p.parse("Filipiduma 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filipi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fil 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (gur)", () => {
		const samples = [
			"Filipiduma 1:1",
			"Filipi 1:1",
			"Fil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (gur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (gur)", () => {
		assert.equal(p.parse("1 Tɛsalonikaduma 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tesaloniki 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tɛs 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tɛsalonikaduma 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesaloniki 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tɛs 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Te 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (gur)", () => {
		const samples = [
			"1 Tɛsalonikaduma 1:1",
			"1 Tesaloniki 1:1",
			"1 Tɛs 1:1",
			"1. Tɛsalonikaduma 1:1",
			"1. Tesaloniki 1:1",
			"1. Tɛs 1:1",
			"1Te 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (gur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (gur)", () => {
		assert.equal(p.parse("2 Tɛsalonikaduma 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tesaloniki 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tɛs 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tɛsalonikaduma 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesaloniki 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tɛs 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Te 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (gur)", () => {
		const samples = [
			"2 Tɛsalonikaduma 1:1",
			"2 Tesaloniki 1:1",
			"2 Tɛs 1:1",
			"2. Tɛsalonikaduma 1:1",
			"2. Tesaloniki 1:1",
			"2. Tɛs 1:1",
			"2Te 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (gur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (gur)", () => {
		assert.equal(p.parse("1 Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timõtɩ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timõtɩ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Ti 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (gur)", () => {
		const samples = [
			"1 Timoti 1:1",
			"1 Timõtɩ 1:1",
			"1 Tim 1:1",
			"1. Timoti 1:1",
			"1. Timõtɩ 1:1",
			"1. Tim 1:1",
			"1Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (gur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (gur)", () => {
		assert.equal(p.parse("2 Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timõtɩ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timõtɩ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Ti 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (gur)", () => {
		const samples = [
			"2 Timoti 1:1",
			"2 Timõtɩ 1:1",
			"2 Tim 1:1",
			"2. Timoti 1:1",
			"2. Timõtɩ 1:1",
			"2. Tim 1:1",
			"2Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (gur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (gur)", () => {
		assert.equal(p.parse("Taitusi 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Atiti 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tait 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (gur)", () => {
		const samples = [
			"Taitusi 1:1",
			"Atiti 1:1",
			"Tait 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (gur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (gur)", () => {
		assert.equal(p.parse("Filemɔn 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Afilmõ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Afi 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Flm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (gur)", () => {
		const samples = [
			"Filemɔn 1:1",
			"Afilmõ 1:1",
			"Afi 1:1",
			"Flm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (gur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (gur)", () => {
		assert.equal(p.parse("Hiburuduma 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ebre 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ebr 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hib 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (gur)", () => {
		const samples = [
			"Hiburuduma 1:1",
			"Ebre 1:1",
			"Ebr 1:1",
			"Hib 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (gur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (gur)", () => {
		assert.equal(p.parse("Yemesi 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Azakɩ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yem 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Zak 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (gur)", () => {
		const samples = [
			"Yemesi 1:1",
			"Azakɩ 1:1",
			"Yem 1:1",
			"Zak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (gur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (gur)", () => {
		assert.equal(p.parse("1 Pɩyɛɛrɩ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pita 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pit 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pɩyɛɛrɩ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pita 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pit 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pɩ 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (gur)", () => {
		const samples = [
			"1 Pɩyɛɛrɩ 1:1",
			"1 Pita 1:1",
			"1 Pit 1:1",
			"1. Pɩyɛɛrɩ 1:1",
			"1. Pita 1:1",
			"1. Pit 1:1",
			"1Pɩ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (gur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (gur)", () => {
		assert.equal(p.parse("2 Pɩyɛɛrɩ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pita 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pit 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pɩyɛɛrɩ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pita 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pit 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pɩ 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (gur)", () => {
		const samples = [
			"2 Pɩyɛɛrɩ 1:1",
			"2 Pita 1:1",
			"2 Pit 1:1",
			"2. Pɩyɛɛrɩ 1:1",
			"2. Pita 1:1",
			"2. Pit 1:1",
			"2Pɩ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (gur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (gur)", () => {
		assert.equal(p.parse("Azudi 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yude 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yud 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Zud 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (gur)", () => {
		const samples = [
			"Azudi 1:1",
			"Yude 1:1",
			"Yud 1:1",
			"Zud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (gur)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (gur)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Zã - 3 Yɔn").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Zã – 3 Yɔn").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Zã — 3 Yɔn").osis(), "1John.1-3John.1");
	});
});
