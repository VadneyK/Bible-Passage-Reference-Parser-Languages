import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/thk.js";

describe("Localized book Rev (thk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (thk)", () => {
		assert.equal(p.parse("Kûgwûrîrwa 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (thk)", () => {
		const samples = [
			"Kûgwûrîrwa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (thk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (thk)", () => {
		assert.equal(p.parse("Mathayo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Math. 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (thk)", () => {
		const samples = [
			"Mathayo 1:1",
			"Math. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (thk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (thk)", () => {
		assert.equal(p.parse("Maariko 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mko. 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (thk)", () => {
		const samples = [
			"Maariko 1:1",
			"Mko. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (thk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (thk)", () => {
		assert.equal(p.parse("Ruka 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (thk)", () => {
		const samples = [
			"Ruka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (thk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (thk)", () => {
		assert.equal(p.parse("1 Njoana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Njoana 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (thk)", () => {
		const samples = [
			"1 Njoana 1:1",
			"1. Njoana 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (thk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (thk)", () => {
		assert.equal(p.parse("2 Njoana 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Njoana 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (thk)", () => {
		const samples = [
			"2 Njoana 1:1",
			"2. Njoana 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (thk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (thk)", () => {
		assert.equal(p.parse("3 Njoana 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Njoana 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (thk)", () => {
		const samples = [
			"3 Njoana 1:1",
			"3. Njoana 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (thk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (thk)", () => {
		assert.equal(p.parse("Njoana 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Njo. 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (thk)", () => {
		const samples = [
			"Njoana 1:1",
			"Njo. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (thk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (thk)", () => {
		assert.equal(p.parse("Ngûgî 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Ngû. 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (thk)", () => {
		const samples = [
			"Ngûgî 1:1",
			"Ngû. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (thk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (thk)", () => {
		assert.equal(p.parse("aRooma 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (thk)", () => {
		const samples = [
			"aRooma 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (thk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (thk)", () => {
		assert.equal(p.parse("1 Akorintho 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Akor. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Akorintho 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Akor. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (thk)", () => {
		const samples = [
			"1 Akorintho 1:1",
			"1 Akor. 1:1",
			"1. Akorintho 1:1",
			"1. Akor. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (thk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (thk)", () => {
		assert.equal(p.parse("2 Akorintho 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Akor. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Akorintho 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Akor. 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (thk)", () => {
		const samples = [
			"2 Akorintho 1:1",
			"2 Akor. 1:1",
			"2. Akorintho 1:1",
			"2. Akor. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (thk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (thk)", () => {
		assert.equal(p.parse("Akorosai 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (thk)", () => {
		const samples = [
			"Akorosai 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (thk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (thk)", () => {
		assert.equal(p.parse("Agaratia 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (thk)", () => {
		const samples = [
			"Agaratia 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (thk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (thk)", () => {
		assert.equal(p.parse("Aebeeso 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (thk)", () => {
		const samples = [
			"Aebeeso 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (thk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (thk)", () => {
		assert.equal(p.parse("Apiripi 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (thk)", () => {
		const samples = [
			"Apiripi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (thk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (thk)", () => {
		assert.equal(p.parse("1 Athesaronike 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Athesaronike 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (thk)", () => {
		const samples = [
			"1 Athesaronike 1:1",
			"1. Athesaronike 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (thk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (thk)", () => {
		assert.equal(p.parse("2 Athesaronike 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Athesaronike 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (thk)", () => {
		const samples = [
			"2 Athesaronike 1:1",
			"2. Athesaronike 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (thk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (thk)", () => {
		assert.equal(p.parse("1 Timotheo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timotheo 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (thk)", () => {
		const samples = [
			"1 Timotheo 1:1",
			"1. Timotheo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (thk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (thk)", () => {
		assert.equal(p.parse("2 Timotheo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timotheo 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (thk)", () => {
		const samples = [
			"2 Timotheo 1:1",
			"2. Timotheo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (thk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (thk)", () => {
		assert.equal(p.parse("Tito 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (thk)", () => {
		const samples = [
			"Tito 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (thk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (thk)", () => {
		assert.equal(p.parse("Piremoni 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (thk)", () => {
		const samples = [
			"Piremoni 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (thk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (thk)", () => {
		assert.equal(p.parse("Aibirania 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (thk)", () => {
		const samples = [
			"Aibirania 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (thk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (thk)", () => {
		assert.equal(p.parse("Njakubu 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (thk)", () => {
		const samples = [
			"Njakubu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (thk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (thk)", () => {
		assert.equal(p.parse("1 Petûrû 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Petûrû 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (thk)", () => {
		const samples = [
			"1 Petûrû 1:1",
			"1. Petûrû 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (thk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (thk)", () => {
		assert.equal(p.parse("2 Petûrû 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Petûrû 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (thk)", () => {
		const samples = [
			"2 Petûrû 1:1",
			"2. Petûrû 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (thk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (thk)", () => {
		assert.equal(p.parse("Njunda 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (thk)", () => {
		const samples = [
			"Njunda 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (thk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (thk)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Njoana - 3 Njoana").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Njoana – 3 Njoana").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Njoana — 3 Njoana").osis(), "1John.1-3John.1");
	});
});
