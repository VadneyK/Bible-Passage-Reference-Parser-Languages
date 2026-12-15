import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/lap.js";

describe("Localized book Rev (lap)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (lap)", () => {
		assert.equal(p.parse("Lo kila gəl ne 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Apocalypse 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Apoc 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Lkg 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (lap)", () => {
		const samples = [
			"Lo kila gəl ne 1:1",
			"Apocalypse 1:1",
			"Apoc 1:1",
			"Lkg 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (lap)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (lap)", () => {
		assert.equal(p.parse("Matthieu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matiye 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (lap)", () => {
		const samples = [
			"Matthieu 1:1",
			"Matiye 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (lap)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (lap)", () => {
		assert.equal(p.parse("Marəke 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Marc 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mrk 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (lap)", () => {
		const samples = [
			"Marəke 1:1",
			"Marc 1:1",
			"Mrk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (lap)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (lap)", () => {
		assert.equal(p.parse("Lugu 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luc 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lug 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (lap)", () => {
		const samples = [
			"Lugu 1:1",
			"Luc 1:1",
			"Lug 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (lap)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (lap)", () => {
		assert.equal(p.parse("1Ja̰ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Jean 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jean 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (lap)", () => {
		const samples = [
			"1Ja̰ 1:1",
			"1 Jean 1:1",
			"1. Jean 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (lap)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (lap)", () => {
		assert.equal(p.parse("2Ja̰ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Jean 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jean 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (lap)", () => {
		const samples = [
			"2Ja̰ 1:1",
			"2 Jean 1:1",
			"2. Jean 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (lap)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (lap)", () => {
		assert.equal(p.parse("3 Jean 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Ja̰ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (lap)", () => {
		const samples = [
			"3 Jean 1:1",
			"3Ja̰ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (lap)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (lap)", () => {
		assert.equal(p.parse("Jean 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Ja̰ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (lap)", () => {
		const samples = [
			"Jean 1:1",
			"Ja̰ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (lap)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (lap)", () => {
		assert.equal(p.parse("Kula ɗa Njeka̰ykulaje 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Koula 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Kɗn 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (lap)", () => {
		const samples = [
			"Kula ɗa Njeka̰ykulaje 1:1",
			"Koula 1:1",
			"Kɗn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (lap)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (lap)", () => {
		assert.equal(p.parse("Romaindjé 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rɔm 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (lap)", () => {
		const samples = [
			"Romaindjé 1:1",
			"Rom 1:1",
			"Rɔm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (lap)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (lap)", () => {
		assert.equal(p.parse("1 Corinthiendjé 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Nje gə Kɔrɛnt 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Cor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Corinthiendjé 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Nje gə Kɔrɛnt 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Cor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Kɔ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (lap)", () => {
		const samples = [
			"1 Corinthiendjé 1:1",
			"1 Nje gə Kɔrɛnt 1:1",
			"1 Cor 1:1",
			"1. Corinthiendjé 1:1",
			"1. Nje gə Kɔrɛnt 1:1",
			"1. Cor 1:1",
			"1Kɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (lap)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (lap)", () => {
		assert.equal(p.parse("2 Corinthiendjé 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Nje gə Kɔrɛnt 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Cor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Corinthiendjé 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Nje gə Kɔrɛnt 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Cor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Kɔ 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (lap)", () => {
		const samples = [
			"2 Corinthiendjé 1:1",
			"2 Nje gə Kɔrɛnt 1:1",
			"2 Cor 1:1",
			"2. Corinthiendjé 1:1",
			"2. Nje gə Kɔrɛnt 1:1",
			"2. Cor 1:1",
			"2Kɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (lap)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (lap)", () => {
		assert.equal(p.parse("Nje gə Kɔlɔsə 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Colossiendjé 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Col 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kɔl 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (lap)", () => {
		const samples = [
			"Nje gə Kɔlɔsə 1:1",
			"Colossiendjé 1:1",
			"Col 1:1",
			"Kɔl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (lap)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (lap)", () => {
		assert.equal(p.parse("Nje gə Galat 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Galatedjé 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Galat 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (lap)", () => {
		const samples = [
			"Nje gə Galat 1:1",
			"Galatedjé 1:1",
			"Galat 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (lap)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (lap)", () => {
		assert.equal(p.parse("Ephésiendjé 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Nje gə Epɛs 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ephes 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Epɛ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (lap)", () => {
		const samples = [
			"Ephésiendjé 1:1",
			"Nje gə Epɛs 1:1",
			"Ephes 1:1",
			"Epɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (lap)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (lap)", () => {
		assert.equal(p.parse("Nje gə Pilipi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Philippiendjé 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Philip 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Plp 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (lap)", () => {
		const samples = [
			"Nje gə Pilipi 1:1",
			"Philippiendjé 1:1",
			"Philip 1:1",
			"Plp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (lap)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (lap)", () => {
		assert.equal(p.parse("1 Nje gə Tesaloniki 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Thessaloniciendjé 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Thess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Nje gə Tesaloniki 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Thessaloniciendjé 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Thess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Te 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (lap)", () => {
		const samples = [
			"1 Nje gə Tesaloniki 1:1",
			"1 Thessaloniciendjé 1:1",
			"1 Thess 1:1",
			"1. Nje gə Tesaloniki 1:1",
			"1. Thessaloniciendjé 1:1",
			"1. Thess 1:1",
			"1Te 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (lap)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (lap)", () => {
		assert.equal(p.parse("2 Nje gə Tesaloniki 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Thessaloniciendjé 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Thess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Nje gə Tesaloniki 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Thessaloniciendjé 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Thess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Te 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (lap)", () => {
		const samples = [
			"2 Nje gə Tesaloniki 1:1",
			"2 Thessaloniciendjé 1:1",
			"2 Thess 1:1",
			"2. Nje gə Tesaloniki 1:1",
			"2. Thessaloniciendjé 1:1",
			"2. Thess 1:1",
			"2Te 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (lap)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (lap)", () => {
		assert.equal(p.parse("1 Timothée 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timoce 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timothée 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoce 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tm 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (lap)", () => {
		const samples = [
			"1 Timothée 1:1",
			"1 Timoce 1:1",
			"1. Timothée 1:1",
			"1. Timoce 1:1",
			"1Tm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (lap)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (lap)", () => {
		assert.equal(p.parse("2 Timothée 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timoce 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timothée 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoce 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tm 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (lap)", () => {
		const samples = [
			"2 Timothée 1:1",
			"2 Timoce 1:1",
			"2 Tim 1:1",
			"2. Timothée 1:1",
			"2. Timoce 1:1",
			"2. Tim 1:1",
			"2Tm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (lap)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (lap)", () => {
		assert.equal(p.parse("Tite 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Titə 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (lap)", () => {
		const samples = [
			"Tite 1:1",
			"Titə 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (lap)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (lap)", () => {
		assert.equal(p.parse("Philémon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Philém 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Pilimo 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Plm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (lap)", () => {
		const samples = [
			"Philémon 1:1",
			"Philém 1:1",
			"Pilimo 1:1",
			"Plm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (lap)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (lap)", () => {
		assert.equal(p.parse("Hébreudjé 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ebərəje 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ebə 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Héb 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (lap)", () => {
		const samples = [
			"Hébreudjé 1:1",
			"Ebərəje 1:1",
			"Ebə 1:1",
			"Héb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (lap)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (lap)", () => {
		assert.equal(p.parse("Jacques 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jagə 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jac 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jag 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (lap)", () => {
		const samples = [
			"Jacques 1:1",
			"Jagə 1:1",
			"Jac 1:1",
			"Jag 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (lap)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (lap)", () => {
		assert.equal(p.parse("1 Pierre 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Piyɛr 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pierre 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Piyɛr 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pi 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (lap)", () => {
		const samples = [
			"1 Pierre 1:1",
			"1 Piyɛr 1:1",
			"1. Pierre 1:1",
			"1. Piyɛr 1:1",
			"1Pi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (lap)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (lap)", () => {
		assert.equal(p.parse("2 Pierre 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Piyɛr 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pierre 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Piyɛr 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pi 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (lap)", () => {
		const samples = [
			"2 Pierre 1:1",
			"2 Piyɛr 1:1",
			"2. Pierre 1:1",
			"2. Piyɛr 1:1",
			"2Pi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (lap)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (lap)", () => {
		assert.equal(p.parse("Jude 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jud 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (lap)", () => {
		const samples = [
			"Jude 1:1",
			"Jud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (lap)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (lap)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Ja̰ - 3 Jean").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Ja̰ – 3 Jean").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Ja̰ — 3 Jean").osis(), "1John.1-3John.1");
	});
});
