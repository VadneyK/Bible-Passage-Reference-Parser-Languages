import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/maw.js";

describe("Localized book Rev (maw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (maw)", () => {
		assert.equal(p.parse("Kasigri 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (maw)", () => {
		const samples = [
			"Kasigri 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (maw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (maw)", () => {
		assert.equal(p.parse("Matiyu 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (maw)", () => {
		const samples = [
			"Matiyu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (maw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (maw)", () => {
		assert.equal(p.parse("Maaki 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (maw)", () => {
		const samples = [
			"Maaki 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (maw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (maw)", () => {
		assert.equal(p.parse("Luuki 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (maw)", () => {
		const samples = [
			"Luuki 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (maw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (maw)", () => {
		assert.equal(p.parse("I Gyɔni 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Gyɔni 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (maw)", () => {
		const samples = [
			"I Gyɔni 1:1",
			"I. Gyɔni 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (maw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (maw)", () => {
		assert.equal(p.parse("II Gyɔni 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Gyɔni 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (maw)", () => {
		const samples = [
			"II Gyɔni 1:1",
			"II. Gyɔni 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (maw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (maw)", () => {
		assert.equal(p.parse("III Gyɔni 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III. Gyɔni 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (maw)", () => {
		const samples = [
			"III Gyɔni 1:1",
			"III. Gyɔni 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (maw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (maw)", () => {
		assert.equal(p.parse("Gyɔni 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (maw)", () => {
		const samples = [
			"Gyɔni 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (maw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (maw)", () => {
		assert.equal(p.parse("Tuumudima Tuma 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (maw)", () => {
		const samples = [
			"Tuumudima Tuma 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (maw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (maw)", () => {
		assert.equal(p.parse("Room Dima 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (maw)", () => {
		const samples = [
			"Room Dima 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (maw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (maw)", () => {
		assert.equal(p.parse("I Kɔrinti Dima 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Kɔrinti Dima 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (maw)", () => {
		const samples = [
			"I Kɔrinti Dima 1:1",
			"I. Kɔrinti Dima 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (maw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (maw)", () => {
		assert.equal(p.parse("II Kɔrinti Dima 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Kɔrinti Dima 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (maw)", () => {
		const samples = [
			"II Kɔrinti Dima 1:1",
			"II. Kɔrinti Dima 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (maw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (maw)", () => {
		assert.equal(p.parse("Kɔloosidima 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (maw)", () => {
		const samples = [
			"Kɔloosidima 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (maw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (maw)", () => {
		assert.equal(p.parse("Galɛseaa Dima 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (maw)", () => {
		const samples = [
			"Galɛseaa Dima 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (maw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (maw)", () => {
		assert.equal(p.parse("Ɛfɛsusi Dima 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (maw)", () => {
		const samples = [
			"Ɛfɛsusi Dima 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (maw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (maw)", () => {
		assert.equal(p.parse("Filipaai Dima 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (maw)", () => {
		const samples = [
			"Filipaai Dima 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (maw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (maw)", () => {
		assert.equal(p.parse("I Tɛsalɔnika Dima 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Tɛsalɔnika Dima 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (maw)", () => {
		const samples = [
			"I Tɛsalɔnika Dima 1:1",
			"I. Tɛsalɔnika Dima 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (maw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (maw)", () => {
		assert.equal(p.parse("II Tɛsalɔnika Dima 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Tɛsalɔnika Dima 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (maw)", () => {
		const samples = [
			"II Tɛsalɔnika Dima 1:1",
			"II. Tɛsalɔnika Dima 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (maw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (maw)", () => {
		assert.equal(p.parse("I Timɔti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Timɔti 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (maw)", () => {
		const samples = [
			"I Timɔti 1:1",
			"I. Timɔti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (maw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (maw)", () => {
		assert.equal(p.parse("II Timɔti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Timɔti 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (maw)", () => {
		const samples = [
			"II Timɔti 1:1",
			"II. Timɔti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (maw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (maw)", () => {
		assert.equal(p.parse("Taituusi 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (maw)", () => {
		const samples = [
			"Taituusi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (maw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (maw)", () => {
		assert.equal(p.parse("Failiimɔn 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (maw)", () => {
		const samples = [
			"Failiimɔn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (maw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (maw)", () => {
		assert.equal(p.parse("Hibruu Dima 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (maw)", () => {
		const samples = [
			"Hibruu Dima 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (maw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (maw)", () => {
		assert.equal(p.parse("Gyeemsi 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (maw)", () => {
		const samples = [
			"Gyeemsi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (maw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (maw)", () => {
		assert.equal(p.parse("I Piita 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Piita 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (maw)", () => {
		const samples = [
			"I Piita 1:1",
			"I. Piita 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (maw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (maw)", () => {
		assert.equal(p.parse("II Piita 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Piita 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (maw)", () => {
		const samples = [
			"II Piita 1:1",
			"II. Piita 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (maw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (maw)", () => {
		assert.equal(p.parse("Gyuuda 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (maw)", () => {
		const samples = [
			"Gyuuda 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (maw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (maw)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("I Gyɔni - III Gyɔni").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("I Gyɔni – III Gyɔni").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("I Gyɔni — III Gyɔni").osis(), "1John.1-3John.1");
	});
});
