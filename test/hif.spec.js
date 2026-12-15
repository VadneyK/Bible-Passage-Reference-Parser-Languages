import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/hif.js";

describe("Localized book Rev (hif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (hif)", () => {
		assert.equal(p.parse("Revelaishan 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (hif)", () => {
		const samples = [
			"Revelaishan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (hif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (hif)", () => {
		assert.equal(p.parse("Methiu 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (hif)", () => {
		const samples = [
			"Methiu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (hif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (hif)", () => {
		assert.equal(p.parse("Maak 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (hif)", () => {
		const samples = [
			"Maak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (hif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (hif)", () => {
		assert.equal(p.parse("Luuk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (hif)", () => {
		const samples = [
			"Luuk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (hif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (hif)", () => {
		assert.equal(p.parse("1 Yuhanna 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yuhanna 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (hif)", () => {
		const samples = [
			"1 Yuhanna 1:1",
			"1. Yuhanna 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (hif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (hif)", () => {
		assert.equal(p.parse("2 Yuhanna 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yuhanna 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (hif)", () => {
		const samples = [
			"2 Yuhanna 1:1",
			"2. Yuhanna 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (hif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (hif)", () => {
		assert.equal(p.parse("3 Yuhanna 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yuhanna 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (hif)", () => {
		const samples = [
			"3 Yuhanna 1:1",
			"3. Yuhanna 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (hif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (hif)", () => {
		assert.equal(p.parse("Yuhanna 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (hif)", () => {
		const samples = [
			"Yuhanna 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (hif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (hif)", () => {
		assert.equal(p.parse("Prerito ke Kaam 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (hif)", () => {
		const samples = [
			"Prerito ke Kaam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (hif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (hif)", () => {
		assert.equal(p.parse("Raom 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (hif)", () => {
		const samples = [
			"Raom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (hif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (hif)", () => {
		assert.equal(p.parse("1 Kurinth 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kurinth 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (hif)", () => {
		const samples = [
			"1 Kurinth 1:1",
			"1. Kurinth 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (hif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (hif)", () => {
		assert.equal(p.parse("2 Kurinth 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kurinth 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (hif)", () => {
		const samples = [
			"2 Kurinth 1:1",
			"2. Kurinth 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (hif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (hif)", () => {
		assert.equal(p.parse("Kolosia 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (hif)", () => {
		const samples = [
			"Kolosia 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (hif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (hif)", () => {
		assert.equal(p.parse("Galeshia 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (hif)", () => {
		const samples = [
			"Galeshia 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (hif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (hif)", () => {
		assert.equal(p.parse("Efisia 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (hif)", () => {
		const samples = [
			"Efisia 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (hif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (hif)", () => {
		assert.equal(p.parse("Filippi 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (hif)", () => {
		const samples = [
			"Filippi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (hif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (hif)", () => {
		assert.equal(p.parse("1 Thisluneeka 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Thisluneeka 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (hif)", () => {
		const samples = [
			"1 Thisluneeka 1:1",
			"1. Thisluneeka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (hif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (hif)", () => {
		assert.equal(p.parse("2 Thisluneeka 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Thisluneeka 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (hif)", () => {
		const samples = [
			"2 Thisluneeka 1:1",
			"2. Thisluneeka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (hif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (hif)", () => {
		assert.equal(p.parse("1 Ṭimathi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Ṭimathi 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (hif)", () => {
		const samples = [
			"1 Ṭimathi 1:1",
			"1. Ṭimathi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (hif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (hif)", () => {
		assert.equal(p.parse("2 Ṭimathi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Ṭimathi 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (hif)", () => {
		const samples = [
			"2 Ṭimathi 1:1",
			"2. Ṭimathi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (hif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (hif)", () => {
		assert.equal(p.parse("Ṭaayṭas 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (hif)", () => {
		const samples = [
			"Ṭaayṭas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (hif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (hif)", () => {
		assert.equal(p.parse("Fileman 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (hif)", () => {
		const samples = [
			"Fileman 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (hif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (hif)", () => {
		assert.equal(p.parse("Heebru 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (hif)", () => {
		const samples = [
			"Heebru 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (hif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (hif)", () => {
		assert.equal(p.parse("Jeims 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (hif)", () => {
		const samples = [
			"Jeims 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (hif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (hif)", () => {
		assert.equal(p.parse("1 Peeṭa 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Peeṭa 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (hif)", () => {
		const samples = [
			"1 Peeṭa 1:1",
			"1. Peeṭa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (hif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (hif)", () => {
		assert.equal(p.parse("2 Peeṭa 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Peeṭa 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (hif)", () => {
		const samples = [
			"2 Peeṭa 1:1",
			"2. Peeṭa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (hif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (hif)", () => {
		assert.equal(p.parse("Juuḍ 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (hif)", () => {
		const samples = [
			"Juuḍ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (hif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (hif)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yuhanna - 3 Yuhanna").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yuhanna – 3 Yuhanna").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yuhanna — 3 Yuhanna").osis(), "1John.1-3John.1");
	});
});
