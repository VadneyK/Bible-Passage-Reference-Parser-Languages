import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/lag.js";

describe("Localized book Rev (lag)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (lag)", () => {
		assert.equal(p.parse("Wiivariyuli 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (lag)", () => {
		const samples = [
			"Wiivariyuli 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (lag)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (lag)", () => {
		assert.equal(p.parse("Matáayo 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (lag)", () => {
		const samples = [
			"Matáayo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (lag)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (lag)", () => {
		assert.equal(p.parse("Maáriki 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (lag)", () => {
		const samples = [
			"Maáriki 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (lag)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (lag)", () => {
		assert.equal(p.parse("Lʉ́ka 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (lag)", () => {
		const samples = [
			"Lʉ́ka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (lag)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (lag)", () => {
		assert.equal(p.parse("1 Yooháani 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yooháani 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (lag)", () => {
		const samples = [
			"1 Yooháani 1:1",
			"1. Yooháani 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (lag)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (lag)", () => {
		assert.equal(p.parse("2 Yooháani 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yooháani 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (lag)", () => {
		const samples = [
			"2 Yooháani 1:1",
			"2. Yooháani 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (lag)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (lag)", () => {
		assert.equal(p.parse("3 Yooháani 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yooháani 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (lag)", () => {
		const samples = [
			"3 Yooháani 1:1",
			"3. Yooháani 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (lag)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (lag)", () => {
		assert.equal(p.parse("Yooháani 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (lag)", () => {
		const samples = [
			"Yooháani 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (lag)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (lag)", () => {
		assert.equal(p.parse("Mɨrɨmo ya Vatumwi 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (lag)", () => {
		const samples = [
			"Mɨrɨmo ya Vatumwi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (lag)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (lag)", () => {
		assert.equal(p.parse("Varúumi 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (lag)", () => {
		const samples = [
			"Varúumi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (lag)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (lag)", () => {
		assert.equal(p.parse("1 Vakoríinto 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Vakoríinto 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (lag)", () => {
		const samples = [
			"1 Vakoríinto 1:1",
			"1. Vakoríinto 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (lag)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (lag)", () => {
		assert.equal(p.parse("2 Vakoríinto 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Vakoríinto 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (lag)", () => {
		const samples = [
			"2 Vakoríinto 1:1",
			"2. Vakoríinto 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (lag)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (lag)", () => {
		assert.equal(p.parse("Vakolosáai 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (lag)", () => {
		const samples = [
			"Vakolosáai 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (lag)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (lag)", () => {
		assert.equal(p.parse("Vagalatía 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (lag)", () => {
		const samples = [
			"Vagalatía 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (lag)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (lag)", () => {
		assert.equal(p.parse("Vaeféeso 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (lag)", () => {
		const samples = [
			"Vaeféeso 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (lag)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (lag)", () => {
		assert.equal(p.parse("Vafilíipi 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (lag)", () => {
		const samples = [
			"Vafilíipi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (lag)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (lag)", () => {
		assert.equal(p.parse("1 Vatesaloníike 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Vatesaloníike 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (lag)", () => {
		const samples = [
			"1 Vatesaloníike 1:1",
			"1. Vatesaloníike 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (lag)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (lag)", () => {
		assert.equal(p.parse("2 Vatesaloníike 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Vatesaloníike 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (lag)", () => {
		const samples = [
			"2 Vatesaloníike 1:1",
			"2. Vatesaloníike 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (lag)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (lag)", () => {
		assert.equal(p.parse("1 Timotéeo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timotéeo 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (lag)", () => {
		const samples = [
			"1 Timotéeo 1:1",
			"1. Timotéeo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (lag)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (lag)", () => {
		assert.equal(p.parse("2 Timotéeo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timotéeo 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (lag)", () => {
		const samples = [
			"2 Timotéeo 1:1",
			"2. Timotéeo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (lag)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (lag)", () => {
		assert.equal(p.parse("Tíito 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (lag)", () => {
		const samples = [
			"Tíito 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (lag)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (lag)", () => {
		assert.equal(p.parse("Filemóoni 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (lag)", () => {
		const samples = [
			"Filemóoni 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (lag)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (lag)", () => {
		assert.equal(p.parse("Vaeburanía 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (lag)", () => {
		const samples = [
			"Vaeburanía 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (lag)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (lag)", () => {
		assert.equal(p.parse("Yaakúupu 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (lag)", () => {
		const samples = [
			"Yaakúupu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (lag)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (lag)", () => {
		assert.equal(p.parse("1 Peéteri 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Peéteri 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (lag)", () => {
		const samples = [
			"1 Peéteri 1:1",
			"1. Peéteri 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (lag)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (lag)", () => {
		assert.equal(p.parse("2 Peéteri 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Peéteri 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (lag)", () => {
		const samples = [
			"2 Peéteri 1:1",
			"2. Peéteri 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (lag)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (lag)", () => {
		assert.equal(p.parse("Yʉ́ʉda 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (lag)", () => {
		const samples = [
			"Yʉ́ʉda 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (lag)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (lag)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yooháani - 3 Yooháani").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yooháani – 3 Yooháani").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yooháani — 3 Yooháani").osis(), "1John.1-3John.1");
	});
});
