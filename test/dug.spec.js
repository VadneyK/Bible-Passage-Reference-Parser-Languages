import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/dug.js";

describe("Localized book Rev (dug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (dug)", () => {
		assert.equal(p.parse("Ufunulo 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ufun 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (dug)", () => {
		const samples = [
			"Ufunulo 1:1",
			"Ufun 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (dug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (dug)", () => {
		assert.equal(p.parse("Matayo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (dug)", () => {
		const samples = [
			"Matayo 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (dug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (dug)", () => {
		assert.equal(p.parse("Mariko 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mar 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (dug)", () => {
		const samples = [
			"Mariko 1:1",
			"Mar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (dug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (dug)", () => {
		assert.equal(p.parse("Luka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (dug)", () => {
		const samples = [
			"Luka 1:1",
			"Luk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (dug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (dug)", () => {
		assert.equal(p.parse("1 Johana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Joh 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Johana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Joh 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (dug)", () => {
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
describe("Localized book 2John (dug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (dug)", () => {
		assert.equal(p.parse("2 Johana 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Joh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Johana 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Joh 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (dug)", () => {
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
describe("Localized book 3John (dug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (dug)", () => {
		assert.equal(p.parse("3 Johana 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Joh 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Johana 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Joh 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (dug)", () => {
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
describe("Localized book John (dug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (dug)", () => {
		assert.equal(p.parse("Johana 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Joh 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (dug)", () => {
		const samples = [
			"Johana 1:1",
			"Joh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (dug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (dug)", () => {
		assert.equal(p.parse("Mahendo 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Mahe 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (dug)", () => {
		const samples = [
			"Mahendo 1:1",
			"Mahe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (dug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (dug)", () => {
		assert.equal(p.parse("Arumi 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Arum 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (dug)", () => {
		const samples = [
			"Arumi 1:1",
			"Arum 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (dug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (dug)", () => {
		assert.equal(p.parse("1 Akorito 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Akor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Akorito 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Akor 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (dug)", () => {
		const samples = [
			"1 Akorito 1:1",
			"1 Akor 1:1",
			"1. Akorito 1:1",
			"1. Akor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (dug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (dug)", () => {
		assert.equal(p.parse("2 Akorito 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Akor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Akorito 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Akor 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (dug)", () => {
		const samples = [
			"2 Akorito 1:1",
			"2 Akor 1:1",
			"2. Akorito 1:1",
			"2. Akor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (dug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (dug)", () => {
		assert.equal(p.parse("Akolosai 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("aKol 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (dug)", () => {
		const samples = [
			"Akolosai 1:1",
			"aKol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (dug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (dug)", () => {
		assert.equal(p.parse("aGalatiya 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("aGal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (dug)", () => {
		const samples = [
			"aGalatiya 1:1",
			"aGal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (dug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (dug)", () => {
		assert.equal(p.parse("aEfeso 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("aEf 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (dug)", () => {
		const samples = [
			"aEfeso 1:1",
			"aEf 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (dug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (dug)", () => {
		assert.equal(p.parse("aFilipi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("aFil 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (dug)", () => {
		const samples = [
			"aFilipi 1:1",
			"aFil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (dug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (dug)", () => {
		assert.equal(p.parse("1 Atesalonike 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Ates 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Atesalonike 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Ates 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (dug)", () => {
		const samples = [
			"1 Atesalonike 1:1",
			"1 Ates 1:1",
			"1. Atesalonike 1:1",
			"1. Ates 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (dug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (dug)", () => {
		assert.equal(p.parse("2 Atesalonike 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Ates 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Atesalonike 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Ates 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (dug)", () => {
		const samples = [
			"2 Atesalonike 1:1",
			"2 Ates 1:1",
			"2. Atesalonike 1:1",
			"2. Ates 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (dug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (dug)", () => {
		assert.equal(p.parse("1 Tʼimoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tʼim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tʼimoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tʼim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (dug)", () => {
		const samples = [
			"1 Tʼimoti 1:1",
			"1 Tʼim 1:1",
			"1. Tʼimoti 1:1",
			"1. Tʼim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (dug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (dug)", () => {
		assert.equal(p.parse("2 Tʼimoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tʼim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tʼimoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tʼim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (dug)", () => {
		const samples = [
			"2 Tʼimoti 1:1",
			"2 Tʼim 1:1",
			"2. Tʼimoti 1:1",
			"2. Tʼim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (dug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (dug)", () => {
		assert.equal(p.parse("Tito 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (dug)", () => {
		const samples = [
			"Tito 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (dug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (dug)", () => {
		assert.equal(p.parse("Filemoni 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("File 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (dug)", () => {
		const samples = [
			"Filemoni 1:1",
			"File 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (dug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (dug)", () => {
		assert.equal(p.parse("Aburania 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Abur 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (dug)", () => {
		const samples = [
			"Aburania 1:1",
			"Abur 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (dug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (dug)", () => {
		assert.equal(p.parse("Jakobo 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jak 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (dug)", () => {
		const samples = [
			"Jakobo 1:1",
			"Jak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (dug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (dug)", () => {
		assert.equal(p.parse("1 Pʼetero 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pʼetero 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pet 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (dug)", () => {
		const samples = [
			"1 Pʼetero 1:1",
			"1 Pet 1:1",
			"1. Pʼetero 1:1",
			"1. Pet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (dug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (dug)", () => {
		assert.equal(p.parse("2 Pʼetero 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pʼetero 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pet 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (dug)", () => {
		const samples = [
			"2 Pʼetero 1:1",
			"2 Pet 1:1",
			"2. Pʼetero 1:1",
			"2. Pet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (dug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (dug)", () => {
		assert.equal(p.parse("Juda 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jud 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (dug)", () => {
		const samples = [
			"Juda 1:1",
			"Jud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (dug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (dug)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Johana - 3 Johana").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Johana – 3 Johana").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Johana — 3 Johana").osis(), "1John.1-3John.1");
	});
});
