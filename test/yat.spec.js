import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/yat.js";

describe("Localized book Rev (yat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (yat)", () => {
		assert.equal(p.parse("Yiífínínin 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Yií 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (yat)", () => {
		const samples = [
			"Yiífínínin 1:1",
			"Yií 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (yat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (yat)", () => {
		assert.equal(p.parse("Maʼtɛ́as 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Maʼt 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (yat)", () => {
		const samples = [
			"Maʼtɛ́as 1:1",
			"Maʼt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (yat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (yat)", () => {
		assert.equal(p.parse("Mə́líʼkus 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mə́l 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (yat)", () => {
		const samples = [
			"Mə́líʼkus 1:1",
			"Mə́l 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (yat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (yat)", () => {
		assert.equal(p.parse("Lóʼkas 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lóʼk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (yat)", () => {
		const samples = [
			"Lóʼkas 1:1",
			"Lóʼk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (yat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (yat)", () => {
		assert.equal(p.parse("1Sŋ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Sɛ́aŋ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Sɛ́aŋ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (yat)", () => {
		const samples = [
			"1Sŋ 1:1",
			"1 Sɛ́aŋ 1:1",
			"1. Sɛ́aŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (yat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (yat)", () => {
		assert.equal(p.parse("2Sŋ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Sɛ́aŋ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Sɛ́aŋ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (yat)", () => {
		const samples = [
			"2Sŋ 1:1",
			"2 Sɛ́aŋ 1:1",
			"2. Sɛ́aŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (yat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (yat)", () => {
		assert.equal(p.parse("3 Sɛ́aŋ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Sŋ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (yat)", () => {
		const samples = [
			"3 Sɛ́aŋ 1:1",
			"3Sŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (yat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (yat)", () => {
		assert.equal(p.parse("Sɛ́aŋ 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Sɛ́a 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (yat)", () => {
		const samples = [
			"Sɛ́aŋ 1:1",
			"Sɛ́a 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (yat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (yat)", () => {
		assert.equal(p.parse("Pigólí 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Pig 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (yat)", () => {
		const samples = [
			"Pigólí 1:1",
			"Pig 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (yat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (yat)", () => {
		assert.equal(p.parse("Ɔlɔ́ma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Ɔlɔ́ 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (yat)", () => {
		const samples = [
			"Ɔlɔ́ma 1:1",
			"Ɔlɔ́ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (yat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (yat)", () => {
		assert.equal(p.parse("1 Kɔlɛ́ɛnt 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kɔlɛ́ɛnt 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Kɔ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (yat)", () => {
		const samples = [
			"1 Kɔlɛ́ɛnt 1:1",
			"1. Kɔlɛ́ɛnt 1:1",
			"1Kɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (yat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (yat)", () => {
		assert.equal(p.parse("2 Kɔlɛ́ɛnt 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kɔlɛ́ɛnt 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Kɔ 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (yat)", () => {
		const samples = [
			"2 Kɔlɛ́ɛnt 1:1",
			"2. Kɔlɛ́ɛnt 1:1",
			"2Kɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (yat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (yat)", () => {
		assert.equal(p.parse("Kolóos 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (yat)", () => {
		const samples = [
			"Kolóos 1:1",
			"Kol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (yat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (yat)", () => {
		assert.equal(p.parse("Kalasíi 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Kal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (yat)", () => {
		const samples = [
			"Kalasíi 1:1",
			"Kal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (yat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (yat)", () => {
		assert.equal(p.parse("Ɛfɛ́ɛs 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ɛfɛ́ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (yat)", () => {
		const samples = [
			"Ɛfɛ́ɛs 1:1",
			"Ɛfɛ́ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (yat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (yat)", () => {
		assert.equal(p.parse("Filíib 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fil 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (yat)", () => {
		const samples = [
			"Filíib 1:1",
			"Fil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (yat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (yat)", () => {
		assert.equal(p.parse("1 Təsaloníig 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Təsaloníig 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Tə 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (yat)", () => {
		const samples = [
			"1 Təsaloníig 1:1",
			"1. Təsaloníig 1:1",
			"1Tə 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (yat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (yat)", () => {
		assert.equal(p.parse("2 Təsaloníig 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Təsaloníig 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Tə 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (yat)", () => {
		const samples = [
			"2 Təsaloníig 1:1",
			"2. Təsaloníig 1:1",
			"2Tə 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (yat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (yat)", () => {
		assert.equal(p.parse("1 Timoʼtə́ə 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoʼtə́ə 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Ti 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (yat)", () => {
		const samples = [
			"1 Timoʼtə́ə 1:1",
			"1. Timoʼtə́ə 1:1",
			"1Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (yat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (yat)", () => {
		assert.equal(p.parse("2 Timoʼtə́ə 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoʼtə́ə 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Ti 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (yat)", () => {
		const samples = [
			"2 Timoʼtə́ə 1:1",
			"2. Timoʼtə́ə 1:1",
			"2Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (yat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (yat)", () => {
		assert.equal(p.parse("Tíid 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tíi 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (yat)", () => {
		const samples = [
			"Tíid 1:1",
			"Tíi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (yat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (yat)", () => {
		assert.equal(p.parse("Fɛlɛmɔ́ɔŋ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Fɛl 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (yat)", () => {
		const samples = [
			"Fɛlɛmɔ́ɔŋ 1:1",
			"Fɛl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (yat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (yat)", () => {
		assert.equal(p.parse("Əbələ́ə 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Əbə 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (yat)", () => {
		const samples = [
			"Əbələ́ə 1:1",
			"Əbə 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (yat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (yat)", () => {
		assert.equal(p.parse("Sɛ́ag 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Sag 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (yat)", () => {
		const samples = [
			"Sɛ́ag 1:1",
			"Sag 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (yat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (yat)", () => {
		assert.equal(p.parse("1 Píɛ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Píɛ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pí 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (yat)", () => {
		const samples = [
			"1 Píɛ 1:1",
			"1. Píɛ 1:1",
			"1Pí 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (yat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (yat)", () => {
		assert.equal(p.parse("2 Píɛ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Píɛ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pí 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (yat)", () => {
		const samples = [
			"2 Píɛ 1:1",
			"2. Píɛ 1:1",
			"2Pí 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (yat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (yat)", () => {
		assert.equal(p.parse("Síud 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Síu 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (yat)", () => {
		const samples = [
			"Síud 1:1",
			"Síu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (yat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (yat)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Sŋ - 3 Sɛ́aŋ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Sŋ – 3 Sɛ́aŋ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Sŋ — 3 Sɛ́aŋ").osis(), "1John.1-3John.1");
	});
});
