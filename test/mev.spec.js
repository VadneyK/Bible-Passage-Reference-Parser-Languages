import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/mev.js";

describe("Localized book Rev (mev)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (mev)", () => {
		assert.equal(p.parse("Wɛ̀lɛ̀vèlésɔ̃̀ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (mev)", () => {
		const samples = [
			"Wɛ̀lɛ̀vèlésɔ̃̀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (mev)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (mev)", () => {
		assert.equal(p.parse("Wúlúfè 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Wúlú 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (mev)", () => {
		const samples = [
			"Wúlúfè 1:1",
			"Wúlú 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (mev)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (mev)", () => {
		assert.equal(p.parse("Zónà 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Zó 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (mev)", () => {
		const samples = [
			"Zónà 1:1",
			"Zó 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (mev)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (mev)", () => {
		assert.equal(p.parse("Máfìù 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (mev)", () => {
		const samples = [
			"Máfìù 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (mev)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (mev)", () => {
		assert.equal(p.parse("Máà 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (mev)", () => {
		const samples = [
			"Máà 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (mev)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (mev)", () => {
		assert.equal(p.parse("Lúù 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (mev)", () => {
		const samples = [
			"Lúù 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (mev)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (mev)", () => {
		assert.equal(p.parse("1 Zɔ̃̀ɔ̃́ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Zɔ̃̀ɔ̃́ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (mev)", () => {
		const samples = [
			"1 Zɔ̃̀ɔ̃́ 1:1",
			"1. Zɔ̃̀ɔ̃́ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (mev)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (mev)", () => {
		assert.equal(p.parse("2 Zɔ̃̀ɔ̃́ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Zɔ̃̀ɔ̃́ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (mev)", () => {
		const samples = [
			"2 Zɔ̃̀ɔ̃́ 1:1",
			"2. Zɔ̃̀ɔ̃́ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (mev)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (mev)", () => {
		assert.equal(p.parse("3 Zɔ̃̀ɔ̃́ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Zɔ̃̀ɔ̃́ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (mev)", () => {
		const samples = [
			"3 Zɔ̃̀ɔ̃́ 1:1",
			"3. Zɔ̃̀ɔ̃́ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (mev)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (mev)", () => {
		assert.equal(p.parse("Zɔ̃̀ɔ̃́ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (mev)", () => {
		const samples = [
			"Zɔ̃̀ɔ̃́ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (mev)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (mev)", () => {
		assert.equal(p.parse("Àpɔ́sɔ̀lɔ̀ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (mev)", () => {
		const samples = [
			"Àpɔ́sɔ̀lɔ̀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (mev)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (mev)", () => {
		assert.equal(p.parse("Wólómà 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (mev)", () => {
		const samples = [
			"Wólómà 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (mev)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (mev)", () => {
		assert.equal(p.parse("1 Kɔ̀léĩ́tĩ̀ã̀ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kɔ̀léĩ́tĩ̀ã̀ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (mev)", () => {
		const samples = [
			"1 Kɔ̀léĩ́tĩ̀ã̀ 1:1",
			"1. Kɔ̀léĩ́tĩ̀ã̀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (mev)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (mev)", () => {
		assert.equal(p.parse("2 Kɔ̀léĩ́tĩ̀ã̀ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kɔ̀léĩ́tĩ̀ã̀ 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (mev)", () => {
		const samples = [
			"2 Kɔ̀léĩ́tĩ̀ã̀ 1:1",
			"2. Kɔ̀léĩ́tĩ̀ã̀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (mev)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (mev)", () => {
		assert.equal(p.parse("Kɔ̀lɔ́sĩã̀ 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (mev)", () => {
		const samples = [
			"Kɔ̀lɔ́sĩã̀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (mev)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (mev)", () => {
		assert.equal(p.parse("Gɛ̀lésìà 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (mev)", () => {
		const samples = [
			"Gɛ̀lésìà 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (mev)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (mev)", () => {
		assert.equal(p.parse("Ìfísɔ̃̀ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (mev)", () => {
		const samples = [
			"Ìfísɔ̃̀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (mev)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (mev)", () => {
		assert.equal(p.parse("Fèlépĩ̀ã̀ 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (mev)", () => {
		const samples = [
			"Fèlépĩ̀ã̀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (mev)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (mev)", () => {
		assert.equal(p.parse("1 Tɛsàlónìà 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tɛsàlónìà 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (mev)", () => {
		const samples = [
			"1 Tɛsàlónìà 1:1",
			"1. Tɛsàlónìà 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (mev)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (mev)", () => {
		assert.equal(p.parse("2 Tɛsàlónìà 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tɛsàlónìà 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (mev)", () => {
		const samples = [
			"2 Tɛsàlónìà 1:1",
			"2. Tɛsàlónìà 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (mev)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (mev)", () => {
		assert.equal(p.parse("1 Témɔ́tè 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Témɔ́tè 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (mev)", () => {
		const samples = [
			"1 Témɔ́tè 1:1",
			"1. Témɔ́tè 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (mev)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (mev)", () => {
		assert.equal(p.parse("2 Témɔ́tè 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Témɔ́tè 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (mev)", () => {
		const samples = [
			"2 Témɔ́tè 1:1",
			"2. Témɔ́tè 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (mev)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (mev)", () => {
		assert.equal(p.parse("Tátɔ̀ 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (mev)", () => {
		const samples = [
			"Tátɔ̀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (mev)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (mev)", () => {
		assert.equal(p.parse("Fàlímà 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (mev)", () => {
		const samples = [
			"Fàlímà 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (mev)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (mev)", () => {
		assert.equal(p.parse("Hííbúlù 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (mev)", () => {
		const samples = [
			"Hííbúlù 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (mev)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (mev)", () => {
		assert.equal(p.parse("Zĩ́ĩ̀ 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (mev)", () => {
		const samples = [
			"Zĩ́ĩ̀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (mev)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (mev)", () => {
		assert.equal(p.parse("1 Pílɛ̀ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pílɛ̀ 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (mev)", () => {
		const samples = [
			"1 Pílɛ̀ 1:1",
			"1. Pílɛ̀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (mev)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (mev)", () => {
		assert.equal(p.parse("2 Pílɛ̀ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pílɛ̀ 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (mev)", () => {
		const samples = [
			"2 Pílɛ̀ 1:1",
			"2. Pílɛ̀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (mev)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (mev)", () => {
		assert.equal(p.parse("Zúdè 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (mev)", () => {
		const samples = [
			"Zúdè 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (mev)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (mev)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Zɔ̃̀ɔ̃́ - 3 Zɔ̃̀ɔ̃́").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Zɔ̃̀ɔ̃́ – 3 Zɔ̃̀ɔ̃́").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Zɔ̃̀ɔ̃́ — 3 Zɔ̃̀ɔ̃́").osis(), "1John.1-3John.1");
	});
});
