import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/nyf.js";

describe("Localized book Rev (nyf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (nyf)", () => {
		assert.equal(p.parse("Ugunulo 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ugun 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (nyf)", () => {
		const samples = [
			"Ugunulo 1:1",
			"Ugun 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (nyf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (nyf)", () => {
		assert.equal(p.parse("Math'ayo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Math' 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (nyf)", () => {
		const samples = [
			"Math'ayo 1:1",
			"Math' 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (nyf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (nyf)", () => {
		assert.equal(p.parse("Mariko 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mar 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (nyf)", () => {
		const samples = [
			"Mariko 1:1",
			"Mar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (nyf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (nyf)", () => {
		assert.equal(p.parse("Luka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (nyf)", () => {
		const samples = [
			"Luka 1:1",
			"Luk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (nyf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (nyf)", () => {
		assert.equal(p.parse("1 Johana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Joh 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Johana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Joh 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (nyf)", () => {
		const samples = [
			"1 Johana 1:1",
			"1 Joh 1:1",
			"1. Johana 1:1",
			"1. Joh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (nyf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (nyf)", () => {
		assert.equal(p.parse("2 Johana 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Joh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Johana 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Joh 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (nyf)", () => {
		const samples = [
			"2 Johana 1:1",
			"2 Joh 1:1",
			"2. Johana 1:1",
			"2. Joh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (nyf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (nyf)", () => {
		assert.equal(p.parse("3 Johana 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Joh 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Johana 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Joh 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (nyf)", () => {
		const samples = [
			"3 Johana 1:1",
			"3 Joh 1:1",
			"3. Johana 1:1",
			"3. Joh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (nyf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (nyf)", () => {
		assert.equal(p.parse("Johana 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Joh 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (nyf)", () => {
		const samples = [
			"Johana 1:1",
			"Joh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (nyf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (nyf)", () => {
		assert.equal(p.parse("Mahendo 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Mahe 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (nyf)", () => {
		const samples = [
			"Mahendo 1:1",
			"Mahe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (nyf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (nyf)", () => {
		assert.equal(p.parse("Arumi 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Arum 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (nyf)", () => {
		const samples = [
			"Arumi 1:1",
			"Arum 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (nyf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (nyf)", () => {
		assert.equal(p.parse("1 Akorintho 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Akor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Akorintho 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Akor 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (nyf)", () => {
		const samples = [
			"1 Akorintho 1:1",
			"1 Akor 1:1",
			"1. Akorintho 1:1",
			"1. Akor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (nyf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (nyf)", () => {
		assert.equal(p.parse("2 Akorintho 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Akor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Akorintho 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Akor 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (nyf)", () => {
		const samples = [
			"2 Akorintho 1:1",
			"2 Akor 1:1",
			"2. Akorintho 1:1",
			"2. Akor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (nyf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (nyf)", () => {
		assert.equal(p.parse("Akolosai 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("aKol 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (nyf)", () => {
		const samples = [
			"Akolosai 1:1",
			"aKol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (nyf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (nyf)", () => {
		assert.equal(p.parse("Agalatia 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("aGal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (nyf)", () => {
		const samples = [
			"Agalatia 1:1",
			"aGal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (nyf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (nyf)", () => {
		assert.equal(p.parse("aEfeso 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Aefe 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (nyf)", () => {
		const samples = [
			"aEfeso 1:1",
			"Aefe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (nyf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (nyf)", () => {
		assert.equal(p.parse("aFilipi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("aFil 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (nyf)", () => {
		const samples = [
			"aFilipi 1:1",
			"aFil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (nyf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (nyf)", () => {
		assert.equal(p.parse("1 Ath'esalonike 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Ath'es 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Ath'esalonike 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Ath'es 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (nyf)", () => {
		const samples = [
			"1 Ath'esalonike 1:1",
			"1 Ath'es 1:1",
			"1. Ath'esalonike 1:1",
			"1. Ath'es 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (nyf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (nyf)", () => {
		assert.equal(p.parse("2 Ath'esalonike 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Ath'es 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Ath'esalonike 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Ath'es 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (nyf)", () => {
		const samples = [
			"2 Ath'esalonike 1:1",
			"2 Ath'es 1:1",
			"2. Ath'esalonike 1:1",
			"2. Ath'es 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (nyf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (nyf)", () => {
		assert.equal(p.parse("1 T'imoth'i 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 T'imo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. T'imoth'i 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. T'imo 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (nyf)", () => {
		const samples = [
			"1 T'imoth'i 1:1",
			"1 T'imo 1:1",
			"1. T'imoth'i 1:1",
			"1. T'imo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (nyf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (nyf)", () => {
		assert.equal(p.parse("2 T'imoth'i 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 T'imo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. T'imoth'i 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. T'imo 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (nyf)", () => {
		const samples = [
			"2 T'imoth'i 1:1",
			"2 T'imo 1:1",
			"2. T'imoth'i 1:1",
			"2. T'imo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (nyf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (nyf)", () => {
		assert.equal(p.parse("Tito 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (nyf)", () => {
		const samples = [
			"Tito 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (nyf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (nyf)", () => {
		assert.equal(p.parse("Filemoni 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("File 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (nyf)", () => {
		const samples = [
			"Filemoni 1:1",
			"File 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (nyf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (nyf)", () => {
		assert.equal(p.parse("Aeburania 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Aebu 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (nyf)", () => {
		const samples = [
			"Aeburania 1:1",
			"Aebu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (nyf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (nyf)", () => {
		assert.equal(p.parse("Jakobu 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jako 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (nyf)", () => {
		const samples = [
			"Jakobu 1:1",
			"Jako 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (nyf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (nyf)", () => {
		assert.equal(p.parse("1 P'et'ero 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 P'et 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. P'et'ero 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. P'et 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (nyf)", () => {
		const samples = [
			"1 P'et'ero 1:1",
			"1 P'et 1:1",
			"1. P'et'ero 1:1",
			"1. P'et 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (nyf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (nyf)", () => {
		assert.equal(p.parse("2 P'et'ero 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 P'et 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. P'et'ero 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. P'et 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (nyf)", () => {
		const samples = [
			"2 P'et'ero 1:1",
			"2 P'et 1:1",
			"2. P'et'ero 1:1",
			"2. P'et 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (nyf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (nyf)", () => {
		assert.equal(p.parse("Juda 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jud 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (nyf)", () => {
		const samples = [
			"Juda 1:1",
			"Jud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (nyf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (nyf)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Johana - 3 Johana").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Johana – 3 Johana").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Johana — 3 Johana").osis(), "1John.1-3John.1");
	});
});
