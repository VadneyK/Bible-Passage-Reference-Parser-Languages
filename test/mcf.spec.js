import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/mcf.js";

describe("Localized book Rev (mcf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (mcf)", () => {
		assert.equal(p.parse("Esusën Uan ismiaid 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("E.U.I. 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (mcf)", () => {
		const samples = [
			"Esusën Uan ismiaid 1:1",
			"E.U.I. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (mcf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (mcf)", () => {
		assert.equal(p.parse("Mateo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat. 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (mcf)", () => {
		const samples = [
			"Mateo 1:1",
			"Mat. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (mcf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (mcf)", () => {
		assert.equal(p.parse("Madcos 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Madc. 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (mcf)", () => {
		const samples = [
			"Madcos 1:1",
			"Madc. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (mcf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (mcf)", () => {
		assert.equal(p.parse("Ducas 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Duc. 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (mcf)", () => {
		const samples = [
			"Ducas 1:1",
			"Duc. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (mcf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (mcf)", () => {
		assert.equal(p.parse("Uan 1 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Uan1. 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (mcf)", () => {
		const samples = [
			"Uan 1 1:1",
			"Uan1. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (mcf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (mcf)", () => {
		assert.equal(p.parse("Uan 2 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Uan2. 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (mcf)", () => {
		const samples = [
			"Uan 2 1:1",
			"Uan2. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (mcf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (mcf)", () => {
		assert.equal(p.parse("Uan 3 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Uan3. 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (mcf)", () => {
		const samples = [
			"Uan 3 1:1",
			"Uan3. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (mcf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (mcf)", () => {
		assert.equal(p.parse("Uan 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (mcf)", () => {
		const samples = [
			"Uan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (mcf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (mcf)", () => {
		assert.equal(p.parse("E.Ch.N. 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Hechos 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (mcf)", () => {
		const samples = [
			"E.Ch.N. 1:1",
			"Hechos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (mcf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (mcf)", () => {
		assert.equal(p.parse("Dom. 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Doma 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (mcf)", () => {
		const samples = [
			"Dom. 1:1",
			"Doma 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (mcf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (mcf)", () => {
		assert.equal(p.parse("Codinto 1 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Cod.1. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (mcf)", () => {
		const samples = [
			"Codinto 1 1:1",
			"Cod.1. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (mcf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (mcf)", () => {
		assert.equal(p.parse("Codinto 2 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Cod.2. 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (mcf)", () => {
		const samples = [
			"Codinto 2 1:1",
			"Cod.2. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (mcf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (mcf)", () => {
		assert.equal(p.parse("Codosas 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Codos. 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (mcf)", () => {
		const samples = [
			"Codosas 1:1",
			"Codos. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (mcf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (mcf)", () => {
		assert.equal(p.parse("Cadasia 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Cad. 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (mcf)", () => {
		const samples = [
			"Cadasia 1:1",
			"Cad. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (mcf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (mcf)", () => {
		assert.equal(p.parse("Epeso 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ep. 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (mcf)", () => {
		const samples = [
			"Epeso 1:1",
			"Ep. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (mcf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (mcf)", () => {
		assert.equal(p.parse("Pidipos 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Pid. 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (mcf)", () => {
		const samples = [
			"Pidipos 1:1",
			"Pid. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (mcf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (mcf)", () => {
		assert.equal(p.parse("Tesadonica 1 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Tes.1. 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (mcf)", () => {
		const samples = [
			"Tesadonica 1 1:1",
			"Tes.1. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (mcf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (mcf)", () => {
		assert.equal(p.parse("Tesadonica 2 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Tes.2. 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (mcf)", () => {
		const samples = [
			"Tesadonica 2 1:1",
			"Tes.2. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (mcf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (mcf)", () => {
		assert.equal(p.parse("Timoteo 1 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Tim.1. 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (mcf)", () => {
		const samples = [
			"Timoteo 1 1:1",
			"Tim.1. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (mcf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (mcf)", () => {
		assert.equal(p.parse("Timoteo 2 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Tim.2. 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (mcf)", () => {
		const samples = [
			"Timoteo 2 1:1",
			"Tim.2. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (mcf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (mcf)", () => {
		assert.equal(p.parse("Tit. 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tito 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (mcf)", () => {
		const samples = [
			"Tit. 1:1",
			"Tito 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (mcf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (mcf)", () => {
		assert.equal(p.parse("Pidemon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Pidem. 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (mcf)", () => {
		const samples = [
			"Pidemon 1:1",
			"Pidem. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (mcf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (mcf)", () => {
		assert.equal(p.parse("Ebedeo 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ebed. 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (mcf)", () => {
		const samples = [
			"Ebedeo 1:1",
			"Ebed. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (mcf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (mcf)", () => {
		assert.equal(p.parse("Santiaco 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("San. 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (mcf)", () => {
		const samples = [
			"Santiaco 1:1",
			"San. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (mcf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (mcf)", () => {
		assert.equal(p.parse("Petedo 1 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Pet.1. 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (mcf)", () => {
		const samples = [
			"Petedo 1 1:1",
			"Pet.1. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (mcf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (mcf)", () => {
		assert.equal(p.parse("Petedo 2 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Pet.2. 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (mcf)", () => {
		const samples = [
			"Petedo 2 1:1",
			"Pet.2. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (mcf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (mcf)", () => {
		assert.equal(p.parse("Udas 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Ud. 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (mcf)", () => {
		const samples = [
			"Udas 1:1",
			"Ud. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (mcf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (mcf)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Uan 1 - Uan 3").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Uan 1 – Uan 3").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Uan 1 — Uan 3").osis(), "1John.1-3John.1");
	});
});
