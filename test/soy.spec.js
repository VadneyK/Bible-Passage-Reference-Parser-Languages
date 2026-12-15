import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/soy.js";

describe("Localized book Rev (soy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (soy)", () => {
		assert.equal(p.parse("Yohɑni Mɛyɛnɛ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (soy)", () => {
		const samples = [
			"Yohɑni Mɛyɛnɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (soy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (soy)", () => {
		assert.equal(p.parse("Mɑtiyee 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (soy)", () => {
		const samples = [
			"Mɑtiyee 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (soy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (soy)", () => {
		assert.equal(p.parse("Mɑriki 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (soy)", () => {
		const samples = [
			"Mɑriki 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (soy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (soy)", () => {
		assert.equal(p.parse("Luki 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (soy)", () => {
		const samples = [
			"Luki 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (soy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (soy)", () => {
		assert.equal(p.parse("1 Yohɑni 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yohɑni 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (soy)", () => {
		const samples = [
			"1 Yohɑni 1:1",
			"1. Yohɑni 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (soy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (soy)", () => {
		assert.equal(p.parse("2 Yohɑni 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yohɑni 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (soy)", () => {
		const samples = [
			"2 Yohɑni 1:1",
			"2. Yohɑni 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (soy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (soy)", () => {
		assert.equal(p.parse("3 Yohɑni 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yohɑni 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (soy)", () => {
		const samples = [
			"3 Yohɑni 1:1",
			"3. Yohɑni 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (soy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (soy)", () => {
		assert.equal(p.parse("Yohɑni 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (soy)", () => {
		const samples = [
			"Yohɑni 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (soy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (soy)", () => {
		assert.equal(p.parse("Uléécɑɑ Pitumɛ Mɛwɑi 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (soy)", () => {
		const samples = [
			"Uléécɑɑ Pitumɛ Mɛwɑi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (soy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (soy)", () => {
		assert.equal(p.parse("Rɔm 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (soy)", () => {
		const samples = [
			"Rɔm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (soy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (soy)", () => {
		assert.equal(p.parse("1 Korɛnti 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korɛnti 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (soy)", () => {
		const samples = [
			"1 Korɛnti 1:1",
			"1. Korɛnti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (soy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (soy)", () => {
		assert.equal(p.parse("2 Korɛnti 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korɛnti 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (soy)", () => {
		const samples = [
			"2 Korɛnti 1:1",
			"2. Korɛnti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (soy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (soy)", () => {
		assert.equal(p.parse("Kolɔɔsi 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (soy)", () => {
		const samples = [
			"Kolɔɔsi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (soy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (soy)", () => {
		assert.equal(p.parse("Kɑlɑɑti 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (soy)", () => {
		const samples = [
			"Kɑlɑɑti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (soy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (soy)", () => {
		assert.equal(p.parse("Efɛɛsi 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (soy)", () => {
		const samples = [
			"Efɛɛsi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (soy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (soy)", () => {
		assert.equal(p.parse("Filipu 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (soy)", () => {
		const samples = [
			"Filipu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (soy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (soy)", () => {
		assert.equal(p.parse("1 Tɛsɑloniki 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tɛsɑloniki 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (soy)", () => {
		const samples = [
			"1 Tɛsɑloniki 1:1",
			"1. Tɛsɑloniki 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (soy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (soy)", () => {
		assert.equal(p.parse("2 Tɛsɑloniki 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tɛsɑloniki 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (soy)", () => {
		const samples = [
			"2 Tɛsɑloniki 1:1",
			"2. Tɛsɑloniki 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (soy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (soy)", () => {
		assert.equal(p.parse("1 Timotee 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timotee 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (soy)", () => {
		const samples = [
			"1 Timotee 1:1",
			"1. Timotee 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (soy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (soy)", () => {
		assert.equal(p.parse("2 Timotee 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timotee 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (soy)", () => {
		const samples = [
			"2 Timotee 1:1",
			"2. Timotee 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (soy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (soy)", () => {
		assert.equal(p.parse("Tiiti 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (soy)", () => {
		const samples = [
			"Tiiti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (soy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (soy)", () => {
		assert.equal(p.parse("Filemɔɔ 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (soy)", () => {
		const samples = [
			"Filemɔɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (soy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (soy)", () => {
		assert.equal(p.parse("Epireeyɛ 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (soy)", () => {
		const samples = [
			"Epireeyɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (soy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (soy)", () => {
		assert.equal(p.parse("Yɑkupu 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (soy)", () => {
		const samples = [
			"Yɑkupu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (soy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (soy)", () => {
		assert.equal(p.parse("1 Piyɛɛ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Piyɛɛ 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (soy)", () => {
		const samples = [
			"1 Piyɛɛ 1:1",
			"1. Piyɛɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (soy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (soy)", () => {
		assert.equal(p.parse("2 Piyɛɛ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Piyɛɛ 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (soy)", () => {
		const samples = [
			"2 Piyɛɛ 1:1",
			"2. Piyɛɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (soy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (soy)", () => {
		assert.equal(p.parse("Yuuti 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (soy)", () => {
		const samples = [
			"Yuuti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (soy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (soy)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yohɑni - 3 Yohɑni").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yohɑni – 3 Yohɑni").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yohɑni — 3 Yohɑni").osis(), "1John.1-3John.1");
	});
});
