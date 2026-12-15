import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/cul.js";

describe("Localized book Rev (cul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (cul)", () => {
		assert.equal(p.parse("Apocalipsis 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Apocaripisi 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ap 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (cul)", () => {
		const samples = [
			"Apocalipsis 1:1",
			"Apocaripisi 1:1",
			"Ap 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (cul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (cul)", () => {
		assert.equal(p.parse("Mateo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mt 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (cul)", () => {
		const samples = [
			"Mateo 1:1",
			"Mt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (cul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (cul)", () => {
		assert.equal(p.parse("Maraco 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mc 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (cul)", () => {
		const samples = [
			"Maraco 1:1",
			"Mc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (cul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (cul)", () => {
		assert.equal(p.parse("Roca 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Rc 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (cul)", () => {
		const samples = [
			"Roca 1:1",
			"Rc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (cul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (cul)", () => {
		assert.equal(p.parse("1Hn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Huanocca 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Zouao 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Huanocca 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Zouao 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (cul)", () => {
		const samples = [
			"1Hn 1:1",
			"1 Huanocca 1:1",
			"1 Zouao 1:1",
			"1. Huanocca 1:1",
			"1. Zouao 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (cul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (cul)", () => {
		assert.equal(p.parse("2Hn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Huanocca 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Zouao 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Huanocca 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Zouao 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (cul)", () => {
		const samples = [
			"2Hn 1:1",
			"2 Huanocca 1:1",
			"2 Zouao 1:1",
			"2. Huanocca 1:1",
			"2. Zouao 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (cul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (cul)", () => {
		assert.equal(p.parse("3 Huanocca 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Zouao 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Hn 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (cul)", () => {
		const samples = [
			"3 Huanocca 1:1",
			"3 Zouao 1:1",
			"3Hn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (cul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (cul)", () => {
		assert.equal(p.parse("Huano 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Zouao 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Hn 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (cul)", () => {
		const samples = [
			"Huano 1:1",
			"Zouao 1:1",
			"Hn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (cul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (cul)", () => {
		assert.equal(p.parse("Tahimarideni 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Atos 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Tah 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (cul)", () => {
		const samples = [
			"Tahimarideni 1:1",
			"Atos 1:1",
			"Tah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (cul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (cul)", () => {
		assert.equal(p.parse("Romanodenidsa 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rromanodeniza 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (cul)", () => {
		const samples = [
			"Romanodenidsa 1:1",
			"Rromanodeniza 1:1",
			"Rom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (cul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (cul)", () => {
		assert.equal(p.parse("1 Corintodenidsa 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Corintodeniza 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Corintodenidsa 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Corintodeniza 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Co 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (cul)", () => {
		const samples = [
			"1 Corintodenidsa 1:1",
			"1 Corintodeniza 1:1",
			"1. Corintodenidsa 1:1",
			"1. Corintodeniza 1:1",
			"1Co 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (cul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (cul)", () => {
		assert.equal(p.parse("2 Corintodenidsa 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Corintodeniza 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Corintodenidsa 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Corintodeniza 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Co 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (cul)", () => {
		const samples = [
			"2 Corintodenidsa 1:1",
			"2 Corintodeniza 1:1",
			"2. Corintodenidsa 1:1",
			"2. Corintodeniza 1:1",
			"2Co 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (cul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (cul)", () => {
		assert.equal(p.parse("Corosadenidsa 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Corosadeniza 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Cor 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (cul)", () => {
		const samples = [
			"Corosadenidsa 1:1",
			"Corosadeniza 1:1",
			"Cor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (cul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (cul)", () => {
		assert.equal(p.parse("Carasiadenidsa 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Carasiadeniza 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Car 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (cul)", () => {
		const samples = [
			"Carasiadenidsa 1:1",
			"Carasiadeniza 1:1",
			"Car 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (cul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (cul)", () => {
		assert.equal(p.parse("Epesodenidsa 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Epesodeniza 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ep 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (cul)", () => {
		const samples = [
			"Epesodenidsa 1:1",
			"Epesodeniza 1:1",
			"Ep 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (cul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (cul)", () => {
		assert.equal(p.parse("Piripodenidsa 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Piripodeniza 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Prp 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (cul)", () => {
		const samples = [
			"Piripodenidsa 1:1",
			"Piripodeniza 1:1",
			"Prp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (cul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (cul)", () => {
		assert.equal(p.parse("1 Tesaronicadenidsa 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tesaronicadeniza 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesaronicadenidsa 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesaronicadeniza 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Te 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (cul)", () => {
		const samples = [
			"1 Tesaronicadenidsa 1:1",
			"1 Tesaronicadeniza 1:1",
			"1. Tesaronicadenidsa 1:1",
			"1. Tesaronicadeniza 1:1",
			"1Te 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (cul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (cul)", () => {
		assert.equal(p.parse("2 Tesaronicadenidsa 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tesaronicadeniza 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesaronicadenidsa 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesaronicadeniza 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Te 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (cul)", () => {
		const samples = [
			"2 Tesaronicadenidsa 1:1",
			"2 Tesaronicadeniza 1:1",
			"2. Tesaronicadenidsa 1:1",
			"2. Tesaronicadeniza 1:1",
			"2Te 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (cul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (cul)", () => {
		assert.equal(p.parse("1 Timoteodsa 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoteodsa 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Ti 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (cul)", () => {
		const samples = [
			"1 Timoteodsa 1:1",
			"1 Timoti 1:1",
			"1. Timoteodsa 1:1",
			"1. Timoti 1:1",
			"1Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (cul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (cul)", () => {
		assert.equal(p.parse("2 Timoteodsa 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoteodsa 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Ti 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (cul)", () => {
		const samples = [
			"2 Timoteodsa 1:1",
			"2 Timoti 1:1",
			"2. Timoteodsa 1:1",
			"2. Timoti 1:1",
			"2Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (cul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (cul)", () => {
		assert.equal(p.parse("Titodsa 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tito 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (cul)", () => {
		const samples = [
			"Titodsa 1:1",
			"Tito 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (cul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (cul)", () => {
		assert.equal(p.parse("Piremaodsa 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Piremao 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Prm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (cul)", () => {
		const samples = [
			"Piremaodsa 1:1",
			"Piremao 1:1",
			"Prm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (cul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (cul)", () => {
		assert.equal(p.parse("Ebreodenidsa 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ebreo 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Eb 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (cul)", () => {
		const samples = [
			"Ebreodenidsa 1:1",
			"Ebreo 1:1",
			"Eb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (cul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (cul)", () => {
		assert.equal(p.parse("Satiacocca 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Tiaco 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Sat 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (cul)", () => {
		const samples = [
			"Satiacocca 1:1",
			"Tiaco 1:1",
			"Sat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (cul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (cul)", () => {
		assert.equal(p.parse("1 Pedrocca 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pedoro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pedrocca 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pedoro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pe 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (cul)", () => {
		const samples = [
			"1 Pedrocca 1:1",
			"1 Pedoro 1:1",
			"1. Pedrocca 1:1",
			"1. Pedoro 1:1",
			"1Pe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (cul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (cul)", () => {
		assert.equal(p.parse("2 Pedrocca 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pedoro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pedrocca 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pedoro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pe 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (cul)", () => {
		const samples = [
			"2 Pedrocca 1:1",
			"2 Pedoro 1:1",
			"2. Pedrocca 1:1",
			"2. Pedoro 1:1",
			"2Pe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (cul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (cul)", () => {
		assert.equal(p.parse("Jodacca 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Zoda 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jod 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (cul)", () => {
		const samples = [
			"Jodacca 1:1",
			"Zoda 1:1",
			"Jod 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (cul)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (cul)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Hn - 3 Huanocca").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Hn – 3 Huanocca").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Hn — 3 Huanocca").osis(), "1John.1-3John.1");
	});
});
