import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/mtt.js";

describe("Localized book Exod (mtt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (mtt)", () => {
		assert.equal(p.parse("Exodus 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Exod 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (mtt)", () => {
		const samples = [
			"Exodus 1:1",
			"Exod 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (mtt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (mtt)", () => {
		assert.equal(p.parse("Ŋaŋalue 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ŋaŋa 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (mtt)", () => {
		const samples = [
			"Ŋaŋalue 1:1",
			"Ŋaŋa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (mtt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (mtt)", () => {
		assert.equal(p.parse("Psalms 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Psalm 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (mtt)", () => {
		const samples = [
			"Psalms 1:1",
			"Psalm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (mtt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (mtt)", () => {
		assert.equal(p.parse("Ezekiel 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezek 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (mtt)", () => {
		const samples = [
			"Ezekiel 1:1",
			"Ezek 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (mtt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (mtt)", () => {
		assert.equal(p.parse("Daniel 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (mtt)", () => {
		const samples = [
			"Daniel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (mtt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (mtt)", () => {
		assert.equal(p.parse("Mathew 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (mtt)", () => {
		const samples = [
			"Mathew 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (mtt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (mtt)", () => {
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (mtt)", () => {
		const samples = [
			"Mark 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (mtt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (mtt)", () => {
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (mtt)", () => {
		const samples = [
			"Luk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (mtt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (mtt)", () => {
		assert.equal(p.parse("III John 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 John 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (mtt)", () => {
		const samples = [
			"III John 1:1",
			"3 John 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (mtt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (mtt)", () => {
		assert.equal(p.parse("1 John 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. John 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I John 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. John 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (mtt)", () => {
		const samples = [
			"1 John 1:1",
			"1. John 1:1",
			"I John 1:1",
			"I. John 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (mtt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (mtt)", () => {
		assert.equal(p.parse("2 John 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. John 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II John 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. John 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (mtt)", () => {
		const samples = [
			"2 John 1:1",
			"2. John 1:1",
			"II John 1:1",
			"II. John 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (mtt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (mtt)", () => {
		assert.equal(p.parse("John 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (mtt)", () => {
		const samples = [
			"John 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (mtt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (mtt)", () => {
		assert.equal(p.parse("O Gagagapalag 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Gagag 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (mtt)", () => {
		const samples = [
			"O Gagagapalag 1:1",
			"Gagag 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (mtt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (mtt)", () => {
		assert.equal(p.parse("Munra ta Rom 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (mtt)", () => {
		const samples = [
			"Munra ta Rom 1:1",
			"Rom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (mtt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (mtt)", () => {
		assert.equal(p.parse("1 Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Munra ta Korinth I 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (mtt)", () => {
		const samples = [
			"1 Kor 1:1",
			"1. Kor 1:1",
			"I Kor 1:1",
			"I. Kor 1:1",
			"Munra ta Korinth I 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (mtt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (mtt)", () => {
		assert.equal(p.parse("2 Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Munra ta Korinth II 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (mtt)", () => {
		const samples = [
			"2 Kor 1:1",
			"2. Kor 1:1",
			"II Kor 1:1",
			"II. Kor 1:1",
			"Munra ta Korinth II 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (mtt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (mtt)", () => {
		assert.equal(p.parse("Munra ta Kolose 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (mtt)", () => {
		const samples = [
			"Munra ta Kolose 1:1",
			"Kol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (mtt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (mtt)", () => {
		assert.equal(p.parse("Munra ta Galatia 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (mtt)", () => {
		const samples = [
			"Munra ta Galatia 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (mtt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (mtt)", () => {
		assert.equal(p.parse("Munra ta Ephesus 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ephes 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (mtt)", () => {
		const samples = [
			"Munra ta Ephesus 1:1",
			"Ephes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (mtt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (mtt)", () => {
		assert.equal(p.parse("Munra ta Philipi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Philip 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (mtt)", () => {
		const samples = [
			"Munra ta Philipi 1:1",
			"Philip 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (mtt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (mtt)", () => {
		assert.equal(p.parse("1 Thess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Thess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Thess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Thess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Munra ta Thesalonika I 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (mtt)", () => {
		const samples = [
			"1 Thess 1:1",
			"1. Thess 1:1",
			"I Thess 1:1",
			"I. Thess 1:1",
			"Munra ta Thesalonika I 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (mtt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (mtt)", () => {
		assert.equal(p.parse("2 Thess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Thess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Thess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Thess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Munra ta Thesalonika II 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (mtt)", () => {
		const samples = [
			"2 Thess 1:1",
			"2. Thess 1:1",
			"II Thess 1:1",
			"II. Thess 1:1",
			"Munra ta Thesalonika II 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (mtt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (mtt)", () => {
		assert.equal(p.parse("1 Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Mun i Timothe I 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (mtt)", () => {
		const samples = [
			"1 Tim 1:1",
			"1. Tim 1:1",
			"I Tim 1:1",
			"I. Tim 1:1",
			"Mun i Timothe I 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (mtt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (mtt)", () => {
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Mun i Timothe II 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (mtt)", () => {
		const samples = [
			"2 Tim 1:1",
			"2. Tim 1:1",
			"II Tim 1:1",
			"II. Tim 1:1",
			"Mun i Timothe II 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (mtt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (mtt)", () => {
		assert.equal(p.parse("Mun i Titus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Titus 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (mtt)", () => {
		const samples = [
			"Mun i Titus 1:1",
			"Titus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (mtt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (mtt)", () => {
		assert.equal(p.parse("Mun i Philemon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Philem 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (mtt)", () => {
		const samples = [
			"Mun i Philemon 1:1",
			"Philem 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (mtt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (mtt)", () => {
		assert.equal(p.parse("Munra Hebrew 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hebrew 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (mtt)", () => {
		const samples = [
			"Munra Hebrew 1:1",
			"Hebrew 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (mtt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (mtt)", () => {
		assert.equal(p.parse("James 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (mtt)", () => {
		const samples = [
			"James 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (mtt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (mtt)", () => {
		assert.equal(p.parse("1 Peter 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Peter 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Peter 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Peter 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (mtt)", () => {
		const samples = [
			"1 Peter 1:1",
			"1. Peter 1:1",
			"I Peter 1:1",
			"I. Peter 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (mtt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (mtt)", () => {
		assert.equal(p.parse("2 Peter 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Peter 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Peter 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Peter 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (mtt)", () => {
		const samples = [
			"2 Peter 1:1",
			"2. Peter 1:1",
			"II Peter 1:1",
			"II. Peter 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (mtt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (mtt)", () => {
		assert.equal(p.parse("Juda 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (mtt)", () => {
		const samples = [
			"Juda 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (mtt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (mtt)", () => {
		assert.equal(p.parse("Titus 1:1 - 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Titus 1:1 – 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Titus 1:1 — 2").osis(), "Titus.1.1-Titus.1.2");
	});
});
describe("Parser helper should handle chapters (mtt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (mtt)", () => {
		assert.equal(p.parse("Titus 1:1, chapter 2").osis(), "Titus.1.1,Titus.2");
	});
});
describe("Parser helper should handle verses (mtt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle verses (mtt)", () => {
		assert.equal(p.parse("Exod 1:1 verse 3").osis(), "Exod.1.1,Exod.1.3");
	});
});
describe("Parser helper should handle 'and' (mtt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'and' (mtt)", () => {
		assert.equal(p.parse("Exod 1:1 & 3").osis(), "Exod.1.1,Exod.1.3");
	});
});
describe("Parser helper should handle book ranges (mtt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (mtt)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 John - III John").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 John – III John").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 John — III John").osis(), "1John.1-3John.1");
	});
});
