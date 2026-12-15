import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/ino.js";

describe("Localized book Rev (ino)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (ino)", () => {
		assert.equal(p.parse("Leveleseni 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Le 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (ino)", () => {
		const samples = [
			"Leveleseni 1:1",
			"Le 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (ino)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (ino)", () => {
		assert.equal(p.parse("Matiu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mt 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (ino)", () => {
		const samples = [
			"Matiu 1:1",
			"Mt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (ino)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (ino)", () => {
		assert.equal(p.parse("Maꞌki 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mk 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (ino)", () => {
		const samples = [
			"Maꞌki 1:1",
			"Mk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (ino)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (ino)", () => {
		assert.equal(p.parse("Luꞌku 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lu 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (ino)", () => {
		const samples = [
			"Luꞌku 1:1",
			"Lu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (ino)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (ino)", () => {
		assert.equal(p.parse("1 Yoni 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yo 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yoni 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yo 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (ino)", () => {
		const samples = [
			"1 Yoni 1:1",
			"1 Yo 1:1",
			"1. Yoni 1:1",
			"1. Yo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (ino)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (ino)", () => {
		assert.equal(p.parse("2 Yoni 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yo 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yoni 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yo 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (ino)", () => {
		const samples = [
			"2 Yoni 1:1",
			"2 Yo 1:1",
			"2. Yoni 1:1",
			"2. Yo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (ino)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (ino)", () => {
		assert.equal(p.parse("3 Yoni 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yo 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yoni 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yo 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (ino)", () => {
		const samples = [
			"3 Yoni 1:1",
			"3 Yo 1:1",
			"3. Yoni 1:1",
			"3. Yo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (ino)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (ino)", () => {
		assert.equal(p.parse("Yoni 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yo 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (ino)", () => {
		const samples = [
			"Yoni 1:1",
			"Yo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (ino)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (ino)", () => {
		assert.equal(p.parse("Aposolo 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Ap 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (ino)", () => {
		const samples = [
			"Aposolo 1:1",
			"Ap 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (ino)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (ino)", () => {
		assert.equal(p.parse("Lomu 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Lo 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (ino)", () => {
		const samples = [
			"Lomu 1:1",
			"Lo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (ino)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (ino)", () => {
		assert.equal(p.parse("1 Kolini 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Ko 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kolini 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Ko 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (ino)", () => {
		const samples = [
			"1 Kolini 1:1",
			"1 Ko 1:1",
			"1. Kolini 1:1",
			"1. Ko 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (ino)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (ino)", () => {
		assert.equal(p.parse("2 Kolini 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Ko 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kolini 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Ko 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (ino)", () => {
		const samples = [
			"2 Kolini 1:1",
			"2 Ko 1:1",
			"2. Kolini 1:1",
			"2. Ko 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (ino)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (ino)", () => {
		assert.equal(p.parse("Kolosi 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kl 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (ino)", () => {
		const samples = [
			"Kolosi 1:1",
			"Kl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (ino)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (ino)", () => {
		assert.equal(p.parse("Kalesia 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Ka 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (ino)", () => {
		const samples = [
			"Kalesia 1:1",
			"Ka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (ino)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (ino)", () => {
		assert.equal(p.parse("Efesasi 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ef 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (ino)", () => {
		const samples = [
			"Efesasi 1:1",
			"Ef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (ino)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (ino)", () => {
		assert.equal(p.parse("Filipai 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fl 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (ino)", () => {
		const samples = [
			"Filipai 1:1",
			"Fl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (ino)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (ino)", () => {
		assert.equal(p.parse("1 Tesalonaiꞌka 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Te 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesalonaiꞌka 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Te 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (ino)", () => {
		const samples = [
			"1 Tesalonaiꞌka 1:1",
			"1 Te 1:1",
			"1. Tesalonaiꞌka 1:1",
			"1. Te 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (ino)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (ino)", () => {
		assert.equal(p.parse("2 Tesalonaiꞌka 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Te 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesalonaiꞌka 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Te 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (ino)", () => {
		const samples = [
			"2 Tesalonaiꞌka 1:1",
			"2 Te 1:1",
			"2. Tesalonaiꞌka 1:1",
			"2. Te 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (ino)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (ino)", () => {
		assert.equal(p.parse("1 Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Ti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Ti 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (ino)", () => {
		const samples = [
			"1 Timoti 1:1",
			"1 Ti 1:1",
			"1. Timoti 1:1",
			"1. Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (ino)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (ino)", () => {
		assert.equal(p.parse("2 Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Ti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Ti 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (ino)", () => {
		const samples = [
			"2 Timoti 1:1",
			"2 Ti 1:1",
			"2. Timoti 1:1",
			"2. Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (ino)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (ino)", () => {
		assert.equal(p.parse("Taitasi 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Ta 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (ino)", () => {
		const samples = [
			"Taitasi 1:1",
			"Ta 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (ino)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (ino)", () => {
		assert.equal(p.parse("Filimoni 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Fm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (ino)", () => {
		const samples = [
			"Filimoni 1:1",
			"Fm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (ino)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (ino)", () => {
		assert.equal(p.parse("Hipalu 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hi 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (ino)", () => {
		const samples = [
			"Hipalu 1:1",
			"Hi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (ino)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (ino)", () => {
		assert.equal(p.parse("Yemisi 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Ye 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (ino)", () => {
		const samples = [
			"Yemisi 1:1",
			"Ye 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (ino)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (ino)", () => {
		assert.equal(p.parse("1 Pita 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pi 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pita 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pi 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (ino)", () => {
		const samples = [
			"1 Pita 1:1",
			"1 Pi 1:1",
			"1. Pita 1:1",
			"1. Pi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (ino)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (ino)", () => {
		assert.equal(p.parse("2 Pita 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pi 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pita 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pi 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (ino)", () => {
		const samples = [
			"2 Pita 1:1",
			"2 Pi 1:1",
			"2. Pita 1:1",
			"2. Pi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (ino)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (ino)", () => {
		assert.equal(p.parse("Yuti 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yu 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (ino)", () => {
		const samples = [
			"Yuti 1:1",
			"Yu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (ino)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (ino)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yoni - 3 Yoni").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yoni – 3 Yoni").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yoni — 3 Yoni").osis(), "1John.1-3John.1");
	});
});
