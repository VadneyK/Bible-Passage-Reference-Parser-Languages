import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/lom.js";

describe("Localized book Rev (lom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (lom)", () => {
		assert.equal(p.parse("Faa Wuloai Kɛnɛ Ma 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (lom)", () => {
		const samples = [
			"Faa Wuloai Kɛnɛ Ma 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (lom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (lom)", () => {
		assert.equal(p.parse("Mafiyu 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (lom)", () => {
		const samples = [
			"Mafiyu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (lom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (lom)", () => {
		assert.equal(p.parse("Maki 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (lom)", () => {
		const samples = [
			"Maki 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (lom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (lom)", () => {
		assert.equal(p.parse("Luki 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (lom)", () => {
		const samples = [
			"Luki 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (lom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (lom)", () => {
		assert.equal(p.parse("1Jɔ̃ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (lom)", () => {
		const samples = [
			"1Jɔ̃ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (lom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (lom)", () => {
		assert.equal(p.parse("2Jɔ̃ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (lom)", () => {
		const samples = [
			"2Jɔ̃ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (lom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (lom)", () => {
		assert.equal(p.parse("3Jɔ̃ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (lom)", () => {
		const samples = [
			"3Jɔ̃ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (lom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (lom)", () => {
		assert.equal(p.parse("Jɔ̃ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (lom)", () => {
		const samples = [
			"Jɔ̃ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (lom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (lom)", () => {
		assert.equal(p.parse("Te Ɣɛɛ Vaitiɛ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (lom)", () => {
		const samples = [
			"Te Ɣɛɛ Vaitiɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (lom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (lom)", () => {
		assert.equal(p.parse("Loomɛitiɛ 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (lom)", () => {
		const samples = [
			"Loomɛitiɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (lom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (lom)", () => {
		assert.equal(p.parse("1Kɔlĩitiɛ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (lom)", () => {
		const samples = [
			"1Kɔlĩitiɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (lom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (lom)", () => {
		assert.equal(p.parse("Kɔlĩitiɛ 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (lom)", () => {
		const samples = [
			"Kɔlĩitiɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (lom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (lom)", () => {
		assert.equal(p.parse("Kolasaitiɛ 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (lom)", () => {
		const samples = [
			"Kolasaitiɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (lom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (lom)", () => {
		assert.equal(p.parse("Galeesiaitiɛ 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (lom)", () => {
		const samples = [
			"Galeesiaitiɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (lom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (lom)", () => {
		assert.equal(p.parse("Ɛfɛsɔitiɛ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (lom)", () => {
		const samples = [
			"Ɛfɛsɔitiɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (lom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (lom)", () => {
		assert.equal(p.parse("Felepaitiɛ 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (lom)", () => {
		const samples = [
			"Felepaitiɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (lom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (lom)", () => {
		assert.equal(p.parse("1 Tɛsɛlonaikaitiɛ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tɛsɛlonaikaitiɛ 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (lom)", () => {
		const samples = [
			"1 Tɛsɛlonaikaitiɛ 1:1",
			"1. Tɛsɛlonaikaitiɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (lom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (lom)", () => {
		assert.equal(p.parse("2 Tɛsɛlonaikaitiɛ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tɛsɛlonaikaitiɛ 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (lom)", () => {
		const samples = [
			"2 Tɛsɛlonaikaitiɛ 1:1",
			"2. Tɛsɛlonaikaitiɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (lom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (lom)", () => {
		assert.equal(p.parse("1 Temete 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Temete 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (lom)", () => {
		const samples = [
			"1 Temete 1:1",
			"1. Temete 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (lom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (lom)", () => {
		assert.equal(p.parse("2 Temete 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Temete 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (lom)", () => {
		const samples = [
			"2 Temete 1:1",
			"2. Temete 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (lom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (lom)", () => {
		assert.equal(p.parse("Taitɔ 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (lom)", () => {
		const samples = [
			"Taitɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (lom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (lom)", () => {
		assert.equal(p.parse("Failimɔ 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (lom)", () => {
		const samples = [
			"Failimɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (lom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (lom)", () => {
		assert.equal(p.parse("Hiiƃuluitiɛ 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (lom)", () => {
		const samples = [
			"Hiiƃuluitiɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (lom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (lom)", () => {
		assert.equal(p.parse("Jĩi 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (lom)", () => {
		const samples = [
			"Jĩi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (lom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (lom)", () => {
		assert.equal(p.parse("1 Pite 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pite 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (lom)", () => {
		const samples = [
			"1 Pite 1:1",
			"1. Pite 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (lom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (lom)", () => {
		assert.equal(p.parse("2 Pite 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pite 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (lom)", () => {
		const samples = [
			"2 Pite 1:1",
			"2. Pite 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (lom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (lom)", () => {
		assert.equal(p.parse("Juu 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (lom)", () => {
		const samples = [
			"Juu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (lom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (lom)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Jɔ̃ - 3Jɔ̃").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Jɔ̃ – 3Jɔ̃").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Jɔ̃ — 3Jɔ̃").osis(), "1John.1-3John.1");
	});
});
