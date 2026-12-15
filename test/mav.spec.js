import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/mav.js";

describe("Localized book Rev (mav)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (mav)", () => {
		assert.equal(p.parse("Iesui Aru E Hap 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Aru 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (mav)", () => {
		const samples = [
			"Iesui Aru E Hap 1:1",
			"Aru 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (mav)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (mav)", () => {
		assert.equal(p.parse("Mateu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mt 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (mav)", () => {
		const samples = [
			"Mateu 1:1",
			"Mt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (mav)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (mav)", () => {
		assert.equal(p.parse("Maku 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mk 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (mav)", () => {
		const samples = [
			"Maku 1:1",
			"Mk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (mav)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (mav)", () => {
		assert.equal(p.parse("Iruka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Ir 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (mav)", () => {
		const samples = [
			"Iruka 1:1",
			"Ir 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (mav)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (mav)", () => {
		assert.equal(p.parse("1 Iuwãu 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Iuw 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Iuwãu 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Iuw 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (mav)", () => {
		const samples = [
			"1 Iuwãu 1:1",
			"1 Iuw 1:1",
			"1. Iuwãu 1:1",
			"1. Iuw 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (mav)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (mav)", () => {
		assert.equal(p.parse("2 Iuwãu 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Iuw 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Iuwãu 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Iuw 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (mav)", () => {
		const samples = [
			"2 Iuwãu 1:1",
			"2 Iuw 1:1",
			"2. Iuwãu 1:1",
			"2. Iuw 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (mav)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (mav)", () => {
		assert.equal(p.parse("3 Iuwãu 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Iuw 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Iuwãu 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Iuw 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (mav)", () => {
		const samples = [
			"3 Iuwãu 1:1",
			"3 Iuw 1:1",
			"3. Iuwãu 1:1",
			"3. Iuw 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (mav)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (mav)", () => {
		assert.equal(p.parse("Iuwãu 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Iuw 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (mav)", () => {
		const samples = [
			"Iuwãu 1:1",
			"Iuw 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (mav)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (mav)", () => {
		assert.equal(p.parse("Iesui Potmuꞌeria 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Pot 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (mav)", () => {
		const samples = [
			"Iesui Potmuꞌeria 1:1",
			"Pot 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (mav)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (mav)", () => {
		assert.equal(p.parse("Humanu 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Hum 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (mav)", () => {
		const samples = [
			"Humanu 1:1",
			"Hum 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (mav)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (mav)", () => {
		assert.equal(p.parse("1 Kuriniu 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kur 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kuriniu 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kur 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (mav)", () => {
		const samples = [
			"1 Kuriniu 1:1",
			"1 Kur 1:1",
			"1. Kuriniu 1:1",
			"1. Kur 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (mav)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (mav)", () => {
		assert.equal(p.parse("2 Kuriniu 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kur 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kuriniu 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kur 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (mav)", () => {
		const samples = [
			"2 Kuriniu 1:1",
			"2 Kur 1:1",
			"2. Kuriniu 1:1",
			"2. Kur 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (mav)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (mav)", () => {
		assert.equal(p.parse("Korosi 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kor 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (mav)", () => {
		const samples = [
			"Korosi 1:1",
			"Kor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (mav)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (mav)", () => {
		assert.equal(p.parse("Karasia 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Kar 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (mav)", () => {
		const samples = [
			"Karasia 1:1",
			"Kar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (mav)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (mav)", () => {
		assert.equal(p.parse("Ewesu 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ew 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (mav)", () => {
		const samples = [
			"Ewesu 1:1",
			"Ew 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (mav)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (mav)", () => {
		assert.equal(p.parse("Wiripu 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Wrp 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (mav)", () => {
		const samples = [
			"Wiripu 1:1",
			"Wrp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (mav)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (mav)", () => {
		assert.equal(p.parse("1 Tesaronika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesaronika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tes 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (mav)", () => {
		const samples = [
			"1 Tesaronika 1:1",
			"1 Tes 1:1",
			"1. Tesaronika 1:1",
			"1. Tes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (mav)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (mav)", () => {
		assert.equal(p.parse("2 Tesaronika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesaronika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tes 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (mav)", () => {
		const samples = [
			"2 Tesaronika 1:1",
			"2 Tes 1:1",
			"2. Tesaronika 1:1",
			"2. Tes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (mav)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (mav)", () => {
		assert.equal(p.parse("1 Timoteu 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Ti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoteu 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Ti 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (mav)", () => {
		const samples = [
			"1 Timoteu 1:1",
			"1 Ti 1:1",
			"1. Timoteu 1:1",
			"1. Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (mav)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (mav)", () => {
		assert.equal(p.parse("2 Timoteu 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Ti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoteu 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Ti 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (mav)", () => {
		const samples = [
			"2 Timoteu 1:1",
			"2 Ti 1:1",
			"2. Timoteu 1:1",
			"2. Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (mav)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (mav)", () => {
		assert.equal(p.parse("Titu 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (mav)", () => {
		const samples = [
			"Titu 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (mav)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (mav)", () => {
		assert.equal(p.parse("Wiremu 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Wrm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (mav)", () => {
		const samples = [
			"Wiremu 1:1",
			"Wrm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (mav)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (mav)", () => {
		assert.equal(p.parse("Epereu 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ep 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (mav)", () => {
		const samples = [
			"Epereu 1:1",
			"Ep 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (mav)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (mav)", () => {
		assert.equal(p.parse("Tiaku 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Tiak 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (mav)", () => {
		const samples = [
			"Tiaku 1:1",
			"Tiak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (mav)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (mav)", () => {
		assert.equal(p.parse("1 Peteru 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pe 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Peteru 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pe 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (mav)", () => {
		const samples = [
			"1 Peteru 1:1",
			"1 Pe 1:1",
			"1. Peteru 1:1",
			"1. Pe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (mav)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (mav)", () => {
		assert.equal(p.parse("2 Peteru 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pe 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Peteru 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pe 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (mav)", () => {
		const samples = [
			"2 Peteru 1:1",
			"2 Pe 1:1",
			"2. Peteru 1:1",
			"2. Pe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (mav)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (mav)", () => {
		assert.equal(p.parse("Iuta 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Iut 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (mav)", () => {
		const samples = [
			"Iuta 1:1",
			"Iut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (mav)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (mav)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Iuwãu - 3 Iuwãu").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Iuwãu – 3 Iuwãu").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Iuwãu — 3 Iuwãu").osis(), "1John.1-3John.1");
	});
});
