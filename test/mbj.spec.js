import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/mbj.js";

describe("Localized book Rev (mbj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (mbj)", () => {
		assert.equal(p.parse("Apocalipse 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Apokarip 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (mbj)", () => {
		const samples = [
			"Apocalipse 1:1",
			"Apokarip 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (mbj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (mbj)", () => {
		assert.equal(p.parse("Mateus 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matew 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (mbj)", () => {
		const samples = [
			"Mateus 1:1",
			"Matew 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (mbj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (mbj)", () => {
		assert.equal(p.parse("Maah-Ko 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Marcos 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (mbj)", () => {
		const samples = [
			"Maah-Ko 1:1",
			"Marcos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (mbj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (mbj)", () => {
		assert.equal(p.parse("Lucas 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Rukas 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (mbj)", () => {
		const samples = [
			"Lucas 1:1",
			"Rukas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (mbj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (mbj)", () => {
		assert.equal(p.parse("1 Jowãw 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 João 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jowãw 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. João 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (mbj)", () => {
		const samples = [
			"1 Jowãw 1:1",
			"1 João 1:1",
			"1. Jowãw 1:1",
			"1. João 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (mbj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (mbj)", () => {
		assert.equal(p.parse("2 Jowãw 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 João 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jowãw 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. João 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (mbj)", () => {
		const samples = [
			"2 Jowãw 1:1",
			"2 João 1:1",
			"2. Jowãw 1:1",
			"2. João 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (mbj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (mbj)", () => {
		assert.equal(p.parse("3 Jowãw 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 João 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Jowãw 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. João 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (mbj)", () => {
		const samples = [
			"3 Jowãw 1:1",
			"3 João 1:1",
			"3. Jowãw 1:1",
			"3. João 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (mbj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (mbj)", () => {
		assert.equal(p.parse("Jowãw 1:1").osis(), "John.1.1");
		assert.equal(p.parse("João 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (mbj)", () => {
		const samples = [
			"Jowãw 1:1",
			"João 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (mbj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (mbj)", () => {
		assert.equal(p.parse("Atos 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (mbj)", () => {
		const samples = [
			"Atos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (mbj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (mbj)", () => {
		assert.equal(p.parse("Romanos 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Roma 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (mbj)", () => {
		const samples = [
			"Romanos 1:1",
			"Roma 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (mbj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (mbj)", () => {
		assert.equal(p.parse("1 Coríntios 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Korĩn 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Coríntios 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korĩn 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (mbj)", () => {
		const samples = [
			"1 Coríntios 1:1",
			"1 Korĩn 1:1",
			"1. Coríntios 1:1",
			"1. Korĩn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (mbj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (mbj)", () => {
		assert.equal(p.parse("2 Coríntios 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Korĩn 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Coríntios 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korĩn 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (mbj)", () => {
		const samples = [
			"2 Coríntios 1:1",
			"2 Korĩn 1:1",
			"2. Coríntios 1:1",
			"2. Korĩn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (mbj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (mbj)", () => {
		assert.equal(p.parse("Colossenses 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Korosa 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (mbj)", () => {
		const samples = [
			"Colossenses 1:1",
			"Korosa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (mbj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (mbj)", () => {
		assert.equal(p.parse("Gálatas 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Garata 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (mbj)", () => {
		const samples = [
			"Gálatas 1:1",
			"Garata 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (mbj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (mbj)", () => {
		assert.equal(p.parse("Efésios 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Epeso 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (mbj)", () => {
		const samples = [
			"Efésios 1:1",
			"Epeso 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (mbj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (mbj)", () => {
		assert.equal(p.parse("Filipenses 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Pirip 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (mbj)", () => {
		const samples = [
			"Filipenses 1:1",
			"Pirip 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (mbj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (mbj)", () => {
		assert.equal(p.parse("1 Tessalonicenses 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tesaronika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tessalonicenses 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesaronika 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (mbj)", () => {
		const samples = [
			"1 Tessalonicenses 1:1",
			"1 Tesaronika 1:1",
			"1. Tessalonicenses 1:1",
			"1. Tesaronika 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (mbj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (mbj)", () => {
		assert.equal(p.parse("2 Tessalonicenses 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tesaronika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tessalonicenses 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesaronika 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (mbj)", () => {
		const samples = [
			"2 Tessalonicenses 1:1",
			"2 Tesaronika 1:1",
			"2. Tessalonicenses 1:1",
			"2. Tesaronika 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (mbj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (mbj)", () => {
		assert.equal(p.parse("1 Timóteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tsimoot 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timóteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tsimoot 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (mbj)", () => {
		const samples = [
			"1 Timóteo 1:1",
			"1 Tsimoot 1:1",
			"1. Timóteo 1:1",
			"1. Tsimoot 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (mbj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (mbj)", () => {
		assert.equal(p.parse("2 Tsimoot 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tsimoot 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Timóteo 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (mbj)", () => {
		const samples = [
			"2 Tsimoot 1:1",
			"2. Tsimoot 1:1",
			"Timóteo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (mbj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (mbj)", () => {
		assert.equal(p.parse("Tiit 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tito 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (mbj)", () => {
		const samples = [
			"Tiit 1:1",
			"Tito 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (mbj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (mbj)", () => {
		assert.equal(p.parse("Filemom 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Piremon 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (mbj)", () => {
		const samples = [
			"Filemom 1:1",
			"Piremon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (mbj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (mbj)", () => {
		assert.equal(p.parse("Hebreus 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Eberew 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (mbj)", () => {
		const samples = [
			"Hebreus 1:1",
			"Eberew 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (mbj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (mbj)", () => {
		assert.equal(p.parse("Tsijaag 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Tiago 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (mbj)", () => {
		const samples = [
			"Tsijaag 1:1",
			"Tiago 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (mbj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (mbj)", () => {
		assert.equal(p.parse("1 Pedro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Peed 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pedro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Peed 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (mbj)", () => {
		const samples = [
			"1 Pedro 1:1",
			"1 Peed 1:1",
			"1. Pedro 1:1",
			"1. Peed 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (mbj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (mbj)", () => {
		assert.equal(p.parse("2 Pedro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Peed 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pedro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Peed 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (mbj)", () => {
		const samples = [
			"2 Pedro 1:1",
			"2 Peed 1:1",
			"2. Pedro 1:1",
			"2. Peed 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (mbj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (mbj)", () => {
		assert.equal(p.parse("Judas 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (mbj)", () => {
		const samples = [
			"Judas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (mbj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (mbj)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jowãw - 3 Jowãw").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jowãw – 3 Jowãw").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jowãw — 3 Jowãw").osis(), "1John.1-3John.1");
	});
});
