import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/cje.js";

describe("Localized book Rev (cje)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (cje)", () => {
		assert.equal(p.parse("Bơ-àr Pơh Tơbiă Brơi Thơu 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Pơh 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (cje)", () => {
		const samples = [
			"Bơ-àr Pơh Tơbiă Brơi Thơu 1:1",
			"Pơh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (cje)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (cje)", () => {
		assert.equal(p.parse("Mathiơ 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (cje)", () => {
		const samples = [
			"Mathiơ 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (cje)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (cje)", () => {
		assert.equal(p.parse("Mak 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (cje)", () => {
		const samples = [
			"Mak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (cje)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (cje)", () => {
		assert.equal(p.parse("Luka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (cje)", () => {
		const samples = [
			"Luka 1:1",
			"Luk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (cje)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (cje)", () => {
		assert.equal(p.parse("I Jăng 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Jng 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Jăng 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Jng 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (cje)", () => {
		const samples = [
			"I Jăng 1:1",
			"I Jng 1:1",
			"I. Jăng 1:1",
			"I. Jng 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (cje)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (cje)", () => {
		assert.equal(p.parse("II Jăng 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Jng 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Jăng 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Jng 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (cje)", () => {
		const samples = [
			"II Jăng 1:1",
			"II Jng 1:1",
			"II. Jăng 1:1",
			"II. Jng 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (cje)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (cje)", () => {
		assert.equal(p.parse("III Jăng 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III Jng 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III. Jăng 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III. Jng 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (cje)", () => {
		const samples = [
			"III Jăng 1:1",
			"III Jng 1:1",
			"III. Jăng 1:1",
			"III. Jng 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (cje)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (cje)", () => {
		assert.equal(p.parse("Jăng 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jng 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (cje)", () => {
		const samples = [
			"Jăng 1:1",
			"Jng 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (cje)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (cje)", () => {
		assert.equal(p.parse("Bruă Du Mơnih Tơdi-Tơdài 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Bruă 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (cje)", () => {
		const samples = [
			"Bruă Du Mơnih Tơdi-Tơdài 1:1",
			"Bruă 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (cje)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (cje)", () => {
		assert.equal(p.parse("Rôma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rôm 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (cje)", () => {
		const samples = [
			"Rôma 1:1",
			"Rôm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (cje)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (cje)", () => {
		assert.equal(p.parse("I Kôrintô 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Kô 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Kôrintô 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Kô 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (cje)", () => {
		const samples = [
			"I Kôrintô 1:1",
			"I Kô 1:1",
			"I. Kôrintô 1:1",
			"I. Kô 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (cje)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (cje)", () => {
		assert.equal(p.parse("II Kôrintô 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Kô 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Kôrintô 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Kô 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (cje)", () => {
		const samples = [
			"II Kôrintô 1:1",
			"II Kô 1:1",
			"II. Kôrintô 1:1",
			"II. Kô 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (cje)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (cje)", () => {
		assert.equal(p.parse("Kôlôse 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kôl 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (cje)", () => {
		const samples = [
			"Kôlôse 1:1",
			"Kôl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (cje)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (cje)", () => {
		assert.equal(p.parse("Galati 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Ga 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (cje)", () => {
		const samples = [
			"Galati 1:1",
			"Ga 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (cje)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (cje)", () => {
		assert.equal(p.parse("Ephêsô 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Eph 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (cje)", () => {
		const samples = [
			"Ephêsô 1:1",
			"Eph 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (cje)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (cje)", () => {
		assert.equal(p.parse("Philip 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Phil 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (cje)", () => {
		const samples = [
			"Philip 1:1",
			"Phil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (cje)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (cje)", () => {
		assert.equal(p.parse("I Tesalônika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Te 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Tesalônika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Te 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (cje)", () => {
		const samples = [
			"I Tesalônika 1:1",
			"I Te 1:1",
			"I. Tesalônika 1:1",
			"I. Te 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (cje)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (cje)", () => {
		assert.equal(p.parse("II Tesalônika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Te 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Tesalônika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Te 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (cje)", () => {
		const samples = [
			"II Tesalônika 1:1",
			"II Te 1:1",
			"II. Tesalônika 1:1",
			"II. Te 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (cje)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (cje)", () => {
		assert.equal(p.parse("I Timôthe 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Ti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Timôthe 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Ti 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (cje)", () => {
		const samples = [
			"I Timôthe 1:1",
			"I Ti 1:1",
			"I. Timôthe 1:1",
			"I. Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (cje)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (cje)", () => {
		assert.equal(p.parse("II Timôthe 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Ti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Timôthe 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Ti 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (cje)", () => {
		const samples = [
			"II Timôthe 1:1",
			"II Ti 1:1",
			"II. Timôthe 1:1",
			"II. Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (cje)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (cje)", () => {
		assert.equal(p.parse("Tĭt 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (cje)", () => {
		const samples = [
			"Tĭt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (cje)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (cje)", () => {
		assert.equal(p.parse("Philêmôn 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Phlm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (cje)", () => {
		const samples = [
			"Philêmôn 1:1",
			"Phlm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (cje)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (cje)", () => {
		assert.equal(p.parse("Hebrơ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("He 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (cje)", () => {
		const samples = [
			"Hebrơ 1:1",
			"He 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (cje)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (cje)", () => {
		assert.equal(p.parse("Jakơ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Ja 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (cje)", () => {
		const samples = [
			"Jakơ 1:1",
			"Ja 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (cje)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (cje)", () => {
		assert.equal(p.parse("I Pier 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Pi 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Pier 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Pi 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (cje)", () => {
		const samples = [
			"I Pier 1:1",
			"I Pi 1:1",
			"I. Pier 1:1",
			"I. Pi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (cje)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (cje)", () => {
		assert.equal(p.parse("II Pier 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Pi 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Pier 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Pi 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (cje)", () => {
		const samples = [
			"II Pier 1:1",
			"II Pi 1:1",
			"II. Pier 1:1",
			"II. Pi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (cje)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (cje)", () => {
		assert.equal(p.parse("Juđe 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Ju 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (cje)", () => {
		const samples = [
			"Juđe 1:1",
			"Ju 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (cje)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (cje)", () => {
		assert.equal(p.parse("Phlm 2 - 3").osis(), "Phlm.1.2-Phlm.1.3");
		assert.equal(p.parse("Phlm 2 – 3").osis(), "Phlm.1.2-Phlm.1.3");
		assert.equal(p.parse("Phlm 2 — 3").osis(), "Phlm.1.2-Phlm.1.3");
	});
});
describe("Parser helper should handle verses (cje)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle verses (cje)", () => {
		assert.equal(p.parse("Phlm verse 6").osis(), "Phlm.1.6");
	});
});
describe("Parser helper should handle 'and' (cje)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'and' (cje)", () => {
		assert.equal(p.parse("Phlm 2 & 6").osis(), "Phlm.1.2,Phlm.1.6");
	});
});
describe("Parser helper should handle book ranges (cje)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (cje)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("I Jăng - III Jăng").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("I Jăng – III Jăng").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("I Jăng — III Jăng").osis(), "1John.1-3John.1");
	});
});
