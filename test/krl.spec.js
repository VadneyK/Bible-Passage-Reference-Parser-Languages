import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/krl.js";

describe("Localized book Rev (krl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (krl)", () => {
		assert.equal(p.parse("Jiävintä Iivanalla 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Jiäv. 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (krl)", () => {
		const samples = [
			"Jiävintä Iivanalla 1:1",
			"Jiäv. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (krl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (krl)", () => {
		assert.equal(p.parse("Matvein jevanheli 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matv. 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (krl)", () => {
		const samples = [
			"Matvein jevanheli 1:1",
			"Matv. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (krl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (krl)", () => {
		assert.equal(p.parse("Markin jevanheli 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mark. 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (krl)", () => {
		const samples = [
			"Markin jevanheli 1:1",
			"Mark. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (krl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (krl)", () => {
		assert.equal(p.parse("Lukan jevanheli 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk. 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (krl)", () => {
		const samples = [
			"Lukan jevanheli 1:1",
			"Luk. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (krl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (krl)", () => {
		assert.equal(p.parse("Iivanan enšimmäini kirjani 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Iiv. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Enšimmäini Iiv. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Enšimmäini. Iiv. 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (krl)", () => {
		const samples = [
			"Iivanan enšimmäini kirjani 1:1",
			"1. Iiv. 1:1",
			"Enšimmäini Iiv. 1:1",
			"Enšimmäini. Iiv. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (krl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (krl)", () => {
		assert.equal(p.parse("Iivanan toini kirjani 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Iiv. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Toini Iiv. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Toini. Iiv. 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (krl)", () => {
		const samples = [
			"Iivanan toini kirjani 1:1",
			"2. Iiv. 1:1",
			"Toini Iiv. 1:1",
			"Toini. Iiv. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (krl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (krl)", () => {
		assert.equal(p.parse("Iivanan kolmaš kirjani 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Iiv. 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (krl)", () => {
		const samples = [
			"Iivanan kolmaš kirjani 1:1",
			"3. Iiv. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (krl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (krl)", () => {
		assert.equal(p.parse("Iivanan jevanheli 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Iiv. 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (krl)", () => {
		const samples = [
			"Iivanan jevanheli 1:1",
			"Iiv. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (krl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (krl)", () => {
		assert.equal(p.parse("Apostolien kirja 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Ap.k. 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (krl)", () => {
		const samples = [
			"Apostolien kirja 1:1",
			"Ap.k. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (krl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (krl)", () => {
		assert.equal(p.parse("Kirjani riimalaisilla 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Riim. 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (krl)", () => {
		const samples = [
			"Kirjani riimalaisilla 1:1",
			"Riim. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (krl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (krl)", () => {
		assert.equal(p.parse("1. kirjani korinfilaisilla 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kor. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Enšimmäini kirjani korinfilaisilla 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Enšimmäini Kor. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Enšimmäini. kirjani korinfilaisilla 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Enšimmäini. Kor. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (krl)", () => {
		const samples = [
			"1. kirjani korinfilaisilla 1:1",
			"1. Kor. 1:1",
			"Enšimmäini kirjani korinfilaisilla 1:1",
			"Enšimmäini Kor. 1:1",
			"Enšimmäini. kirjani korinfilaisilla 1:1",
			"Enšimmäini. Kor. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (krl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (krl)", () => {
		assert.equal(p.parse("2. kirjani korinfilaisilla 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kor. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Toini kirjani korinfilaisilla 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Toini Kor. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Toini. kirjani korinfilaisilla 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Toini. Kor. 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (krl)", () => {
		const samples = [
			"2. kirjani korinfilaisilla 1:1",
			"2. Kor. 1:1",
			"Toini kirjani korinfilaisilla 1:1",
			"Toini Kor. 1:1",
			"Toini. kirjani korinfilaisilla 1:1",
			"Toini. Kor. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (krl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (krl)", () => {
		assert.equal(p.parse("Kirjani kolossalaisilla 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol. 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (krl)", () => {
		const samples = [
			"Kirjani kolossalaisilla 1:1",
			"Kol. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (krl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (krl)", () => {
		assert.equal(p.parse("Kirjani galatalaisilla 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal. 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (krl)", () => {
		const samples = [
			"Kirjani galatalaisilla 1:1",
			"Gal. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (krl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (krl)", () => {
		assert.equal(p.parse("Kirjani efessalaisilla 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ef. 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (krl)", () => {
		const samples = [
			"Kirjani efessalaisilla 1:1",
			"Ef. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (krl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (krl)", () => {
		assert.equal(p.parse("Kirjani hilippiläisillä 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Hil. 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (krl)", () => {
		const samples = [
			"Kirjani hilippiläisillä 1:1",
			"Hil. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (krl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (krl)", () => {
		assert.equal(p.parse("1. kirjani fessalonikkalaisilla 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Fess. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Enšimmäini kirjani fessalonikkalaisilla 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Enšimmäini Fess. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Enšimmäini. kirjani fessalonikkalaisilla 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Enšimmäini. Fess. 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (krl)", () => {
		const samples = [
			"1. kirjani fessalonikkalaisilla 1:1",
			"1. Fess. 1:1",
			"Enšimmäini kirjani fessalonikkalaisilla 1:1",
			"Enšimmäini Fess. 1:1",
			"Enšimmäini. kirjani fessalonikkalaisilla 1:1",
			"Enšimmäini. Fess. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (krl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (krl)", () => {
		assert.equal(p.parse("2. kirjani fessalonikkalaisilla 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Fess. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Toini kirjani fessalonikkalaisilla 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Toini Fess. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Toini. kirjani fessalonikkalaisilla 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Toini. Fess. 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (krl)", () => {
		const samples = [
			"2. kirjani fessalonikkalaisilla 1:1",
			"2. Fess. 1:1",
			"Toini kirjani fessalonikkalaisilla 1:1",
			"Toini Fess. 1:1",
			"Toini. kirjani fessalonikkalaisilla 1:1",
			"Toini. Fess. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (krl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (krl)", () => {
		assert.equal(p.parse("1. kirjani Timofeilla 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Enšimmäini kirjani Timofeilla 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Enšimmäini Tim. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Enšimmäini. kirjani Timofeilla 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Enšimmäini. Tim. 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (krl)", () => {
		const samples = [
			"1. kirjani Timofeilla 1:1",
			"1. Tim. 1:1",
			"Enšimmäini kirjani Timofeilla 1:1",
			"Enšimmäini Tim. 1:1",
			"Enšimmäini. kirjani Timofeilla 1:1",
			"Enšimmäini. Tim. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (krl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (krl)", () => {
		assert.equal(p.parse("2. kirjani Timofeilla 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Toini kirjani Timofeilla 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Toini Tim. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Toini. kirjani Timofeilla 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Toini. Tim. 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (krl)", () => {
		const samples = [
			"2. kirjani Timofeilla 1:1",
			"2. Tim. 1:1",
			"Toini kirjani Timofeilla 1:1",
			"Toini Tim. 1:1",
			"Toini. kirjani Timofeilla 1:1",
			"Toini. Tim. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (krl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (krl)", () => {
		assert.equal(p.parse("Kirjani Tiitalla 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tiit. 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (krl)", () => {
		const samples = [
			"Kirjani Tiitalla 1:1",
			"Tiit. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (krl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (krl)", () => {
		assert.equal(p.parse("Kirjani Filimonilla 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Fil. 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (krl)", () => {
		const samples = [
			"Kirjani Filimonilla 1:1",
			"Fil. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (krl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (krl)", () => {
		assert.equal(p.parse("Kirjani jevreilöillä 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Jevr. 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (krl)", () => {
		const samples = [
			"Kirjani jevreilöillä 1:1",
			"Jevr. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (krl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (krl)", () => {
		assert.equal(p.parse("Juakon kirjani 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Juak. 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (krl)", () => {
		const samples = [
			"Juakon kirjani 1:1",
			"Juak. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (krl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (krl)", () => {
		assert.equal(p.parse("1. Petr. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Enšimmäini Petr. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Enšimmäini. Petr. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Petrin enšimmäini kirjani 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (krl)", () => {
		const samples = [
			"1. Petr. 1:1",
			"Enšimmäini Petr. 1:1",
			"Enšimmäini. Petr. 1:1",
			"Petrin enšimmäini kirjani 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (krl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (krl)", () => {
		assert.equal(p.parse("2. Petr. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Toini Petr. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Toini. Petr. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Petrin toini kirjani 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (krl)", () => {
		const samples = [
			"2. Petr. 1:1",
			"Toini Petr. 1:1",
			"Toini. Petr. 1:1",
			"Petrin toini kirjani 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (krl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (krl)", () => {
		assert.equal(p.parse("Juutan kirjani 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Juut. 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (krl)", () => {
		const samples = [
			"Juutan kirjani 1:1",
			"Juut. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (krl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (krl)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Iivanan enšimmäini kirjani - Iivanan kolmaš kirjani").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Iivanan enšimmäini kirjani – Iivanan kolmaš kirjani").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Iivanan enšimmäini kirjani — Iivanan kolmaš kirjani").osis(), "1John.1-3John.1");
	});
});
