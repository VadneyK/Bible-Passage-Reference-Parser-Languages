import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/sig.js";

describe("Localized book Rev (sig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (sig)", () => {
		assert.equal(p.parse("Wɩlɩɩdagɩya 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (sig)", () => {
		const samples = [
			"Wɩlɩɩdagɩya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (sig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (sig)", () => {
		assert.equal(p.parse("Matiwu 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (sig)", () => {
		const samples = [
			"Matiwu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (sig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (sig)", () => {
		assert.equal(p.parse("Maakɩ 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (sig)", () => {
		const samples = [
			"Maakɩ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (sig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (sig)", () => {
		assert.equal(p.parse("Luka 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (sig)", () => {
		const samples = [
			"Luka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (sig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (sig)", () => {
		assert.equal(p.parse("1 Gyɔɔŋ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Gyɔɔŋ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (sig)", () => {
		const samples = [
			"1 Gyɔɔŋ 1:1",
			"1. Gyɔɔŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (sig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (sig)", () => {
		assert.equal(p.parse("2 Gyɔɔŋ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Gyɔɔŋ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (sig)", () => {
		const samples = [
			"2 Gyɔɔŋ 1:1",
			"2. Gyɔɔŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (sig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (sig)", () => {
		assert.equal(p.parse("3 Gyɔɔŋ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Gyɔɔŋ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (sig)", () => {
		const samples = [
			"3 Gyɔɔŋ 1:1",
			"3. Gyɔɔŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (sig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (sig)", () => {
		assert.equal(p.parse("Gyɔɔŋ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (sig)", () => {
		const samples = [
			"Gyɔɔŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (sig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (sig)", () => {
		assert.equal(p.parse("Yesu Kpambɩsɩ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Kpambɩsɩ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (sig)", () => {
		const samples = [
			"Yesu Kpambɩsɩ 1:1",
			"Kpambɩsɩ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (sig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (sig)", () => {
		assert.equal(p.parse("Roma Tɩmma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Roma 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (sig)", () => {
		const samples = [
			"Roma Tɩmma 1:1",
			"Roma 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (sig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (sig)", () => {
		assert.equal(p.parse("1 Koriŋti Tɩmma 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Koriŋti 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Koriŋti Tɩmma 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Koriŋti 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (sig)", () => {
		const samples = [
			"1 Koriŋti Tɩmma 1:1",
			"1 Koriŋti 1:1",
			"1. Koriŋti Tɩmma 1:1",
			"1. Koriŋti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (sig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (sig)", () => {
		assert.equal(p.parse("2 Koriŋti Tɩmma 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Koriŋti 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Koriŋti Tɩmma 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Koriŋti 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (sig)", () => {
		const samples = [
			"2 Koriŋti Tɩmma 1:1",
			"2 Koriŋti 1:1",
			"2. Koriŋti Tɩmma 1:1",
			"2. Koriŋti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (sig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (sig)", () => {
		assert.equal(p.parse("Kolosi Tɩmma 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (sig)", () => {
		const samples = [
			"Kolosi Tɩmma 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (sig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (sig)", () => {
		assert.equal(p.parse("Galetiya Tɩmma 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Galetiya 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (sig)", () => {
		const samples = [
			"Galetiya Tɩmma 1:1",
			"Galetiya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (sig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (sig)", () => {
		assert.equal(p.parse("Ɛfiso Tɩmma 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ɛfiso 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (sig)", () => {
		const samples = [
			"Ɛfiso Tɩmma 1:1",
			"Ɛfiso 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (sig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (sig)", () => {
		assert.equal(p.parse("Filipi Tɩmma 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (sig)", () => {
		const samples = [
			"Filipi Tɩmma 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (sig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (sig)", () => {
		assert.equal(p.parse("1 Tesaloniika Tɩmma 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesaloniika Tɩmma 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (sig)", () => {
		const samples = [
			"1 Tesaloniika Tɩmma 1:1",
			"1. Tesaloniika Tɩmma 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (sig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (sig)", () => {
		assert.equal(p.parse("2 Tesaloniika Tɩmma 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesaloniika Tɩmma 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (sig)", () => {
		const samples = [
			"2 Tesaloniika Tɩmma 1:1",
			"2. Tesaloniika Tɩmma 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (sig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (sig)", () => {
		assert.equal(p.parse("1 Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoti 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (sig)", () => {
		const samples = [
			"1 Timoti 1:1",
			"1. Timoti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (sig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (sig)", () => {
		assert.equal(p.parse("2 Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoti 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (sig)", () => {
		const samples = [
			"2 Timoti 1:1",
			"2. Timoti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (sig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (sig)", () => {
		assert.equal(p.parse("Titusi 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (sig)", () => {
		const samples = [
			"Titusi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (sig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (sig)", () => {
		assert.equal(p.parse("Filemɔŋ 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (sig)", () => {
		const samples = [
			"Filemɔŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (sig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (sig)", () => {
		assert.equal(p.parse("Hiiburu Tɩmma 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (sig)", () => {
		const samples = [
			"Hiiburu Tɩmma 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (sig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (sig)", () => {
		assert.equal(p.parse("Gyemsi 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (sig)", () => {
		const samples = [
			"Gyemsi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (sig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (sig)", () => {
		assert.equal(p.parse("1 Piita 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Piita 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (sig)", () => {
		const samples = [
			"1 Piita 1:1",
			"1. Piita 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (sig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (sig)", () => {
		assert.equal(p.parse("2 Piita 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Piita 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (sig)", () => {
		const samples = [
			"2 Piita 1:1",
			"2. Piita 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (sig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (sig)", () => {
		assert.equal(p.parse("Gyuudi 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (sig)", () => {
		const samples = [
			"Gyuudi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (sig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (sig)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Gyɔɔŋ - 3 Gyɔɔŋ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Gyɔɔŋ – 3 Gyɔɔŋ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Gyɔɔŋ — 3 Gyɔɔŋ").osis(), "1John.1-3John.1");
	});
});
