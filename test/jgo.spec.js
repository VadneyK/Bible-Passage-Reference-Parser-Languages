import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/jgo.js";

describe("Localized book Rev (jgo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (jgo)", () => {
		assert.equal(p.parse("Mɛnu ɛ́ ńdɑ́Ꞌ ńcẅɛt 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Mdc 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (jgo)", () => {
		const samples = [
			"Mɛnu ɛ́ ńdɑ́Ꞌ ńcẅɛt 1:1",
			"Mdc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (jgo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (jgo)", () => {
		assert.equal(p.parse("Mɑtʉ̈ɔ 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mɑt 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (jgo)", () => {
		const samples = [
			"Mɑtʉ̈ɔ 1:1",
			"Mɑt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (jgo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (jgo)", () => {
		assert.equal(p.parse("Mɑ́lɛ́kúshi 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mɑ́l 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (jgo)", () => {
		const samples = [
			"Mɑ́lɛ́kúshi 1:1",
			"Mɑ́l 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (jgo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (jgo)", () => {
		assert.equal(p.parse("Lúkɑ́shi 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (jgo)", () => {
		const samples = [
			"Lúkɑ́shi 1:1",
			"Luk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (jgo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (jgo)", () => {
		assert.equal(p.parse("1Jŋ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Jɑ̂ŋ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jɑ̂ŋ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (jgo)", () => {
		const samples = [
			"1Jŋ 1:1",
			"1 Jɑ̂ŋ 1:1",
			"1. Jɑ̂ŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (jgo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (jgo)", () => {
		assert.equal(p.parse("2Jŋ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Jɑ̂ŋ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jɑ̂ŋ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (jgo)", () => {
		const samples = [
			"2Jŋ 1:1",
			"2 Jɑ̂ŋ 1:1",
			"2. Jɑ̂ŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (jgo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (jgo)", () => {
		assert.equal(p.parse("3 Jɑ̂ŋ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Jŋ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (jgo)", () => {
		const samples = [
			"3 Jɑ̂ŋ 1:1",
			"3Jŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (jgo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (jgo)", () => {
		assert.equal(p.parse("Jɑ̂ŋ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (jgo)", () => {
		const samples = [
			"Jɑ̂ŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (jgo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (jgo)", () => {
		assert.equal(p.parse("ŊwɑꞋnɛ-Gɑŋntúu Yɛ́su Kɛlístɔ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Gɑŋ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (jgo)", () => {
		const samples = [
			"ŊwɑꞋnɛ-Gɑŋntúu Yɛ́su Kɛlístɔ 1:1",
			"Gɑŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (jgo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (jgo)", () => {
		assert.equal(p.parse("Pʉɔ-Lɔ́mɑ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Lɔ́m 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (jgo)", () => {
		const samples = [
			"Pʉɔ-Lɔ́mɑ 1:1",
			"Lɔ́m 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (jgo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (jgo)", () => {
		assert.equal(p.parse("1 Kɔlɛ̂ŋtɛ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kɔlɛ̂ŋtɛ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Kɔ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (jgo)", () => {
		const samples = [
			"1 Kɔlɛ̂ŋtɛ 1:1",
			"1. Kɔlɛ̂ŋtɛ 1:1",
			"1Kɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (jgo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (jgo)", () => {
		assert.equal(p.parse("2 Kɔlɛ̂ŋtɛ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kɔlɛ̂ŋtɛ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Kɔ 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (jgo)", () => {
		const samples = [
			"2 Kɔlɛ̂ŋtɛ 1:1",
			"2. Kɔlɛ̂ŋtɛ 1:1",
			"2Kɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (jgo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (jgo)", () => {
		assert.equal(p.parse("Kɔlɔsíyɛ̂ŋ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kɔl 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (jgo)", () => {
		const samples = [
			"Kɔlɔsíyɛ̂ŋ 1:1",
			"Kɔl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (jgo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (jgo)", () => {
		assert.equal(p.parse("Ŋɡɑlɑ̂t 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Ŋɡɑ 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (jgo)", () => {
		const samples = [
			"Ŋɡɑlɑ̂t 1:1",
			"Ŋɡɑ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (jgo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (jgo)", () => {
		assert.equal(p.parse("Ɛ́fɛ̂zɛ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ɛ́fɛ̂ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (jgo)", () => {
		const samples = [
			"Ɛ́fɛ̂zɛ 1:1",
			"Ɛ́fɛ̂ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (jgo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (jgo)", () => {
		assert.equal(p.parse("Filipɛ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fil 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (jgo)", () => {
		const samples = [
			"Filipɛ 1:1",
			"Fil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (jgo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (jgo)", () => {
		assert.equal(p.parse("1 Tɛsɑlɔník 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tɛsɑlɔník 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Ts 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (jgo)", () => {
		const samples = [
			"1 Tɛsɑlɔník 1:1",
			"1. Tɛsɑlɔník 1:1",
			"1Ts 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (jgo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (jgo)", () => {
		assert.equal(p.parse("2 Tɛsɑlɔník 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tɛsɑlɔník 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Ts 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (jgo)", () => {
		const samples = [
			"2 Tɛsɑlɔník 1:1",
			"2. Tɛsɑlɔník 1:1",
			"2Ts 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (jgo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (jgo)", () => {
		assert.equal(p.parse("1 Timɔtɛ́ɛ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timɔtɛ́ɛ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tm 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (jgo)", () => {
		const samples = [
			"1 Timɔtɛ́ɛ 1:1",
			"1. Timɔtɛ́ɛ 1:1",
			"1Tm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (jgo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (jgo)", () => {
		assert.equal(p.parse("2 Timɔtɛ́ɛ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timɔtɛ́ɛ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tm 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (jgo)", () => {
		const samples = [
			"2 Timɔtɛ́ɛ 1:1",
			"2. Timɔtɛ́ɛ 1:1",
			"2Tm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (jgo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (jgo)", () => {
		assert.equal(p.parse("Tîtɛ 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tît 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (jgo)", () => {
		const samples = [
			"Tîtɛ 1:1",
			"Tît 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (jgo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (jgo)", () => {
		assert.equal(p.parse("Filɛmɔ̂ŋ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Flm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (jgo)", () => {
		const samples = [
			"Filɛmɔ̂ŋ 1:1",
			"Flm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (jgo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (jgo)", () => {
		assert.equal(p.parse("Ɛ́bɛlʉʉ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ɛ́bɛ 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (jgo)", () => {
		const samples = [
			"Ɛ́bɛlʉʉ 1:1",
			"Ɛ́bɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (jgo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (jgo)", () => {
		assert.equal(p.parse("Jɑ̂k 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (jgo)", () => {
		const samples = [
			"Jɑ̂k 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (jgo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (jgo)", () => {
		assert.equal(p.parse("1 Pyɛ̂ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pyɛ̂ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Py 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (jgo)", () => {
		const samples = [
			"1 Pyɛ̂ 1:1",
			"1. Pyɛ̂ 1:1",
			"1Py 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (jgo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (jgo)", () => {
		assert.equal(p.parse("2 Pyɛ̂ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pyɛ̂ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Py 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (jgo)", () => {
		const samples = [
			"2 Pyɛ̂ 1:1",
			"2. Pyɛ̂ 1:1",
			"2Py 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (jgo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (jgo)", () => {
		assert.equal(p.parse("Jẅidɛ 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jẅd 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (jgo)", () => {
		const samples = [
			"Jẅidɛ 1:1",
			"Jẅd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (jgo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (jgo)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Jŋ - 3 Jɑ̂ŋ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Jŋ – 3 Jɑ̂ŋ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Jŋ — 3 Jɑ̂ŋ").osis(), "1John.1-3John.1");
	});
});
