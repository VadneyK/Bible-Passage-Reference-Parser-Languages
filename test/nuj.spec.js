import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/nuj.js";

describe("Localized book Rev (nuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (nuj)", () => {
		assert.equal(p.parse("Ohuhwehula 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Hweh 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (nuj)", () => {
		const samples = [
			"Ohuhwehula 1:1",
			"Hweh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (nuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (nuj)", () => {
		assert.equal(p.parse("Matayo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (nuj)", () => {
		const samples = [
			"Matayo 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (nuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (nuj)", () => {
		assert.equal(p.parse("Mariko 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mar 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (nuj)", () => {
		const samples = [
			"Mariko 1:1",
			"Mar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (nuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (nuj)", () => {
		assert.equal(p.parse("Luka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (nuj)", () => {
		const samples = [
			"Luka 1:1",
			"Luk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (nuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (nuj)", () => {
		assert.equal(p.parse("1 Yowaane 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yow 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yowaane 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yow 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (nuj)", () => {
		const samples = [
			"1 Yowaane 1:1",
			"1 Yow 1:1",
			"1. Yowaane 1:1",
			"1. Yow 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (nuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (nuj)", () => {
		assert.equal(p.parse("2 Yowaane 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yow 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yowaane 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yow 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (nuj)", () => {
		const samples = [
			"2 Yowaane 1:1",
			"2 Yow 1:1",
			"2. Yowaane 1:1",
			"2. Yow 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (nuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (nuj)", () => {
		assert.equal(p.parse("3 Yowaane 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yow 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yowaane 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yow 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (nuj)", () => {
		const samples = [
			"3 Yowaane 1:1",
			"3 Yow 1:1",
			"3. Yowaane 1:1",
			"3. Yow 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (nuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (nuj)", () => {
		assert.equal(p.parse("Yowaane 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yow 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (nuj)", () => {
		const samples = [
			"Yowaane 1:1",
			"Yow 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (nuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (nuj)", () => {
		assert.equal(p.parse("Ebikolwa 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Bik 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (nuj)", () => {
		const samples = [
			"Ebikolwa 1:1",
			"Bik 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (nuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (nuj)", () => {
		assert.equal(p.parse("Abarooma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Bar 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (nuj)", () => {
		const samples = [
			"Abarooma 1:1",
			"Bar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (nuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (nuj)", () => {
		assert.equal(p.parse("1 Abakoriiso 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Abakoriiso 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kor 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (nuj)", () => {
		const samples = [
			"1 Abakoriiso 1:1",
			"1 Kor 1:1",
			"1. Abakoriiso 1:1",
			"1. Kor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (nuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (nuj)", () => {
		assert.equal(p.parse("2 Abakoriiso 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Abakoriiso 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kor 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (nuj)", () => {
		const samples = [
			"2 Abakoriiso 1:1",
			"2 Kor 1:1",
			"2. Abakoriiso 1:1",
			"2. Kor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (nuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (nuj)", () => {
		assert.equal(p.parse("Abakolosaayi 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (nuj)", () => {
		const samples = [
			"Abakolosaayi 1:1",
			"Kol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (nuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (nuj)", () => {
		assert.equal(p.parse("Abagalatiya 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Bag 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (nuj)", () => {
		const samples = [
			"Abagalatiya 1:1",
			"Bag 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (nuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (nuj)", () => {
		assert.equal(p.parse("Abefeeso 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Beef 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (nuj)", () => {
		const samples = [
			"Abefeeso 1:1",
			"Beef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (nuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (nuj)", () => {
		assert.equal(p.parse("Abafilipi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Baf 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (nuj)", () => {
		const samples = [
			"Abafilipi 1:1",
			"Baf 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (nuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (nuj)", () => {
		assert.equal(p.parse("1 Abasesalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Ses 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Abasesalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Ses 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (nuj)", () => {
		const samples = [
			"1 Abasesalonika 1:1",
			"1 Ses 1:1",
			"1. Abasesalonika 1:1",
			"1. Ses 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (nuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (nuj)", () => {
		assert.equal(p.parse("2 Abasesalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Ses 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Abasesalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Ses 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (nuj)", () => {
		const samples = [
			"2 Abasesalonika 1:1",
			"2 Ses 1:1",
			"2. Abasesalonika 1:1",
			"2. Ses 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (nuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (nuj)", () => {
		assert.equal(p.parse("1 Temuseewo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tem 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Temuseewo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tem 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (nuj)", () => {
		const samples = [
			"1 Temuseewo 1:1",
			"1 Tem 1:1",
			"1. Temuseewo 1:1",
			"1. Tem 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (nuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (nuj)", () => {
		assert.equal(p.parse("2 Temuseewo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tem 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Temuseewo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tem 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (nuj)", () => {
		const samples = [
			"2 Temuseewo 1:1",
			"2 Tem 1:1",
			"2. Temuseewo 1:1",
			"2. Tem 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (nuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (nuj)", () => {
		assert.equal(p.parse("Tito 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (nuj)", () => {
		const samples = [
			"Tito 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (nuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (nuj)", () => {
		assert.equal(p.parse("Filimooni 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Fil 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (nuj)", () => {
		const samples = [
			"Filimooni 1:1",
			"Fil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (nuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (nuj)", () => {
		assert.equal(p.parse("Ababbebbulaniya 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Beb 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (nuj)", () => {
		const samples = [
			"Ababbebbulaniya 1:1",
			"Beb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (nuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (nuj)", () => {
		assert.equal(p.parse("Yakobbo 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yak 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (nuj)", () => {
		const samples = [
			"Yakobbo 1:1",
			"Yak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (nuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (nuj)", () => {
		assert.equal(p.parse("1 Peetero 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Peet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Peetero 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Peet 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (nuj)", () => {
		const samples = [
			"1 Peetero 1:1",
			"1 Peet 1:1",
			"1. Peetero 1:1",
			"1. Peet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (nuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (nuj)", () => {
		assert.equal(p.parse("2 Peetero 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Peet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Peetero 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Peet 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (nuj)", () => {
		const samples = [
			"2 Peetero 1:1",
			"2 Peet 1:1",
			"2. Peetero 1:1",
			"2. Peet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (nuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (nuj)", () => {
		assert.equal(p.parse("Yuda 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yud 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (nuj)", () => {
		const samples = [
			"Yuda 1:1",
			"Yud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (nuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (nuj)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yowaane - 3 Yowaane").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yowaane – 3 Yowaane").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yowaane — 3 Yowaane").osis(), "1John.1-3John.1");
	});
});
