import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/lmd.js";

describe("Localized book Rev (lmd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (lmd)", () => {
		assert.equal(p.parse("Thitto 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (lmd)", () => {
		const samples = [
			"Thitto 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (lmd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (lmd)", () => {
		assert.equal(p.parse("Maththa 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (lmd)", () => {
		const samples = [
			"Maththa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (lmd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (lmd)", () => {
		assert.equal(p.parse("Markkoc 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (lmd)", () => {
		const samples = [
			"Markkoc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (lmd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (lmd)", () => {
		assert.equal(p.parse("Lukka 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (lmd)", () => {
		const samples = [
			"Lukka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (lmd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (lmd)", () => {
		assert.equal(p.parse("1 Iuanna 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Iuanna 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (lmd)", () => {
		const samples = [
			"1 Iuanna 1:1",
			"1. Iuanna 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (lmd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (lmd)", () => {
		assert.equal(p.parse("2 Iuanna 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Iuanna 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (lmd)", () => {
		const samples = [
			"2 Iuanna 1:1",
			"2. Iuanna 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (lmd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (lmd)", () => {
		assert.equal(p.parse("3 Iuanna 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Iuanna 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (lmd)", () => {
		const samples = [
			"3 Iuanna 1:1",
			"3. Iuanna 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (lmd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (lmd)", () => {
		assert.equal(p.parse("Iuanna 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (lmd)", () => {
		const samples = [
			"Iuanna 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (lmd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (lmd)", () => {
		assert.equal(p.parse("Ngre 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (lmd)", () => {
		const samples = [
			"Ngre 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (lmd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (lmd)", () => {
		assert.equal(p.parse("Roma 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (lmd)", () => {
		const samples = [
			"Roma 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (lmd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (lmd)", () => {
		assert.equal(p.parse("1 Kurunthuc 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kurunthuc 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (lmd)", () => {
		const samples = [
			"1 Kurunthuc 1:1",
			"1. Kurunthuc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (lmd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (lmd)", () => {
		assert.equal(p.parse("2 Kurunthuc 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kurunthuc 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (lmd)", () => {
		const samples = [
			"2 Kurunthuc 1:1",
			"2. Kurunthuc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (lmd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (lmd)", () => {
		assert.equal(p.parse("Kulucci 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (lmd)", () => {
		const samples = [
			"Kulucci 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (lmd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (lmd)", () => {
		assert.equal(p.parse("Kalaththia 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (lmd)", () => {
		const samples = [
			"Kalaththia 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (lmd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (lmd)", () => {
		assert.equal(p.parse("Apuccuc 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (lmd)", () => {
		const samples = [
			"Apuccuc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (lmd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (lmd)", () => {
		assert.equal(p.parse("Pilippi 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (lmd)", () => {
		const samples = [
			"Pilippi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (lmd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (lmd)", () => {
		assert.equal(p.parse("1 Thocculunukkia 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Thocculunukkia 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Atham iaine ul woThocculunukkia 1 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (lmd)", () => {
		const samples = [
			"1 Thocculunukkia 1:1",
			"1. Thocculunukkia 1:1",
			"Atham iaine ul woThocculunukkia 1 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (lmd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (lmd)", () => {
		assert.equal(p.parse("2 Thocculunukkia 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Thocculunukkia 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (lmd)", () => {
		const samples = [
			"2 Thocculunukkia 1:1",
			"2. Thocculunukkia 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (lmd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (lmd)", () => {
		assert.equal(p.parse("1 Thimiththaoc 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Thimiththaoc 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (lmd)", () => {
		const samples = [
			"1 Thimiththaoc 1:1",
			"1. Thimiththaoc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (lmd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (lmd)", () => {
		assert.equal(p.parse("2 Thimiththaoc 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Thimiththaoc 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (lmd)", () => {
		const samples = [
			"2 Thimiththaoc 1:1",
			"2. Thimiththaoc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (lmd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (lmd)", () => {
		assert.equal(p.parse("Thiththoc 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (lmd)", () => {
		const samples = [
			"Thiththoc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (lmd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (lmd)", () => {
		assert.equal(p.parse("Pelemun 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (lmd)", () => {
		const samples = [
			"Pelemun 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (lmd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (lmd)", () => {
		assert.equal(p.parse("Ipranin 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (lmd)", () => {
		const samples = [
			"Ipranin 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (lmd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (lmd)", () => {
		assert.equal(p.parse("Iakup 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (lmd)", () => {
		const samples = [
			"Iakup 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (lmd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (lmd)", () => {
		assert.equal(p.parse("1 Poththuruc 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Poththuruc 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (lmd)", () => {
		const samples = [
			"1 Poththuruc 1:1",
			"1. Poththuruc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (lmd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (lmd)", () => {
		assert.equal(p.parse("2 Poththuruc 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Poththuruc 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (lmd)", () => {
		const samples = [
			"2 Poththuruc 1:1",
			"2. Poththuruc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (lmd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (lmd)", () => {
		assert.equal(p.parse("Ioutha 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (lmd)", () => {
		const samples = [
			"Ioutha 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (lmd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (lmd)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Iuanna - 3 Iuanna").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Iuanna – 3 Iuanna").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Iuanna — 3 Iuanna").osis(), "1John.1-3John.1");
	});
});
