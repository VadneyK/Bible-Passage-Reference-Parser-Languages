import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/ald.js";

describe("Localized book Rev (ald)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (ald)", () => {
		assert.equal(p.parse("Ɔwɔ-mɛ̀n-yrikàn 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (ald)", () => {
		const samples = [
			"Ɔwɔ-mɛ̀n-yrikàn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (ald)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (ald)", () => {
		assert.equal(p.parse("Matie 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (ald)", () => {
		const samples = [
			"Matie 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (ald)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (ald)", () => {
		assert.equal(p.parse("Markɛ̀n 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (ald)", () => {
		const samples = [
			"Markɛ̀n 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (ald)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (ald)", () => {
		assert.equal(p.parse("Lükɛ̀n 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (ald)", () => {
		const samples = [
			"Lükɛ̀n 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (ald)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (ald)", () => {
		assert.equal(p.parse("1 Zhan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Zhan 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (ald)", () => {
		const samples = [
			"1 Zhan 1:1",
			"1. Zhan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (ald)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (ald)", () => {
		assert.equal(p.parse("2 Zhan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Zhan 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (ald)", () => {
		const samples = [
			"2 Zhan 1:1",
			"2. Zhan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (ald)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (ald)", () => {
		assert.equal(p.parse("3 Zhan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Zhan 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (ald)", () => {
		const samples = [
			"3 Zhan 1:1",
			"3. Zhan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (ald)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (ald)", () => {
		assert.equal(p.parse("Zhan 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (ald)", () => {
		const samples = [
			"Zhan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (ald)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (ald)", () => {
		assert.equal(p.parse("Ɔkɔ̀hɔ̀n-wá-bɔ̀ kɔ̀hɔ̀n hán 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (ald)", () => {
		const samples = [
			"Ɔkɔ̀hɔ̀n-wá-bɔ̀ kɔ̀hɔ̀n hán 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (ald)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (ald)", () => {
		assert.equal(p.parse("Rɔmɛ̀n-anmàn-bɔ̀ 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (ald)", () => {
		const samples = [
			"Rɔmɛ̀n-anmàn-bɔ̀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (ald)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (ald)", () => {
		assert.equal(p.parse("1 Korɛntɛ̀n anmàn-bɔ̀ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korɛntɛ̀n anmàn-bɔ̀ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (ald)", () => {
		const samples = [
			"1 Korɛntɛ̀n anmàn-bɔ̀ 1:1",
			"1. Korɛntɛ̀n anmàn-bɔ̀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (ald)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (ald)", () => {
		assert.equal(p.parse("2 Korɛntɛ̀n anmàn-bɔ̀ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korɛntɛ̀n anmàn-bɔ̀ 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (ald)", () => {
		const samples = [
			"2 Korɛntɛ̀n anmàn-bɔ̀ 1:1",
			"2. Korɛntɛ̀n anmàn-bɔ̀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (ald)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (ald)", () => {
		assert.equal(p.parse("Kɔlɔsèn anmàn-bɔ̀ 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (ald)", () => {
		const samples = [
			"Kɔlɔsèn anmàn-bɔ̀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (ald)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (ald)", () => {
		assert.equal(p.parse("Galasi anmàn-bɔ̀ 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (ald)", () => {
		const samples = [
			"Galasi anmàn-bɔ̀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (ald)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (ald)", () => {
		assert.equal(p.parse("Efɛzɛ̀n anmàn-bɔ̀ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (ald)", () => {
		const samples = [
			"Efɛzɛ̀n anmàn-bɔ̀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (ald)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (ald)", () => {
		assert.equal(p.parse("Filipɛ̀n anmàn-bɔ̀ 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (ald)", () => {
		const samples = [
			"Filipɛ̀n anmàn-bɔ̀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (ald)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (ald)", () => {
		assert.equal(p.parse("1 Tesalonikɛ̀n anmàn-bɔ̀ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesalonikɛ̀n anmàn-bɔ̀ 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (ald)", () => {
		const samples = [
			"1 Tesalonikɛ̀n anmàn-bɔ̀ 1:1",
			"1. Tesalonikɛ̀n anmàn-bɔ̀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (ald)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (ald)", () => {
		assert.equal(p.parse("2 Tesalonikɛ̀n anmàn-bɔ̀ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesalonikɛ̀n anmàn-bɔ̀ 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (ald)", () => {
		const samples = [
			"2 Tesalonikɛ̀n anmàn-bɔ̀ 1:1",
			"2. Tesalonikɛ̀n anmàn-bɔ̀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (ald)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (ald)", () => {
		assert.equal(p.parse("Kpàkpà timote 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (ald)", () => {
		const samples = [
			"Kpàkpà timote 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (ald)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (ald)", () => {
		assert.equal(p.parse("Anhyrɛmɛ̀n timote 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (ald)", () => {
		const samples = [
			"Anhyrɛmɛ̀n timote 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (ald)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (ald)", () => {
		assert.equal(p.parse("Titɛ̀n 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (ald)", () => {
		const samples = [
			"Titɛ̀n 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (ald)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (ald)", () => {
		assert.equal(p.parse("Filemɔn 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (ald)", () => {
		const samples = [
			"Filemɔn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (ald)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (ald)", () => {
		assert.equal(p.parse("Ebre-bɔ̀ 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (ald)", () => {
		const samples = [
			"Ebre-bɔ̀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (ald)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (ald)", () => {
		assert.equal(p.parse("Zhakɛ̀n 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (ald)", () => {
		const samples = [
			"Zhakɛ̀n 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (ald)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (ald)", () => {
		assert.equal(p.parse("1 Piɛrɛ̀n 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Piɛrɛ̀n 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (ald)", () => {
		const samples = [
			"1 Piɛrɛ̀n 1:1",
			"1. Piɛrɛ̀n 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (ald)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (ald)", () => {
		assert.equal(p.parse("2 Piɛrɛ̀n 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Piɛrɛ̀n 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (ald)", () => {
		const samples = [
			"2 Piɛrɛ̀n 1:1",
			"2. Piɛrɛ̀n 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (ald)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (ald)", () => {
		assert.equal(p.parse("Zhüdɛ̀n 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (ald)", () => {
		const samples = [
			"Zhüdɛ̀n 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (ald)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (ald)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Zhan - 3 Zhan").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Zhan – 3 Zhan").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Zhan — 3 Zhan").osis(), "1John.1-3John.1");
	});
});
