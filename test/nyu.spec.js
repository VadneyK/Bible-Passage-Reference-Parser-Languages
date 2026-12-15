import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/nyu.js";

describe("Localized book Gen (nyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (nyu)", () => {
		assert.equal(p.parse("Jenesisi 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Jen 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (nyu)", () => {
		const samples = [
			"Jenesisi 1:1",
			"Jen 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (nyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (nyu)", () => {
		assert.equal(p.parse("Ekisodo 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Eks 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (nyu)", () => {
		const samples = [
			"Ekisodo 1:1",
			"Eks 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (nyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (nyu)", () => {
		assert.equal(p.parse("Cidziwiso 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Cid 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (nyu)", () => {
		const samples = [
			"Cidziwiso 1:1",
			"Cid 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (nyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (nyu)", () => {
		assert.equal(p.parse("Mateu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (nyu)", () => {
		const samples = [
			"Mateu 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (nyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (nyu)", () => {
		assert.equal(p.parse("Maliko 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mko 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (nyu)", () => {
		const samples = [
			"Maliko 1:1",
			"Mko 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (nyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (nyu)", () => {
		assert.equal(p.parse("Luka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (nyu)", () => {
		const samples = [
			"Luka 1:1",
			"Luk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (nyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (nyu)", () => {
		assert.equal(p.parse("1Ju 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Juwau 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Juwau 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (nyu)", () => {
		const samples = [
			"1Ju 1:1",
			"1 Juwau 1:1",
			"1. Juwau 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (nyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (nyu)", () => {
		assert.equal(p.parse("2Ju 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Juwau 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Juwau 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (nyu)", () => {
		const samples = [
			"2Ju 1:1",
			"2 Juwau 1:1",
			"2. Juwau 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (nyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (nyu)", () => {
		assert.equal(p.parse("3 Juwau 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Ju 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (nyu)", () => {
		const samples = [
			"3 Juwau 1:1",
			"3Ju 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (nyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (nyu)", () => {
		assert.equal(p.parse("Juwau 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Juw 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (nyu)", () => {
		const samples = [
			"Juwau 1:1",
			"Juw 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (nyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (nyu)", () => {
		assert.equal(p.parse("Mabasa ya Atumiki 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Mab 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (nyu)", () => {
		const samples = [
			"Mabasa ya Atumiki 1:1",
			"Mab 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (nyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (nyu)", () => {
		assert.equal(p.parse("aRoma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("aRo 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (nyu)", () => {
		const samples = [
			"aRoma 1:1",
			"aRo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (nyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (nyu)", () => {
		assert.equal(p.parse("1 Akolinto 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Akolinto 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Ak 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (nyu)", () => {
		const samples = [
			"1 Akolinto 1:1",
			"1. Akolinto 1:1",
			"1Ak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (nyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (nyu)", () => {
		assert.equal(p.parse("2 Akolinto 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Akolinto 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Ak 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (nyu)", () => {
		const samples = [
			"2 Akolinto 1:1",
			"2. Akolinto 1:1",
			"2Ak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (nyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (nyu)", () => {
		assert.equal(p.parse("aKolose 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("aKo 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (nyu)", () => {
		const samples = [
			"aKolose 1:1",
			"aKo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (nyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (nyu)", () => {
		assert.equal(p.parse("aGalatiya 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("aGa 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (nyu)", () => {
		const samples = [
			"aGalatiya 1:1",
			"aGa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (nyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (nyu)", () => {
		assert.equal(p.parse("aEfezo 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("aEf 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (nyu)", () => {
		const samples = [
			"aEfezo 1:1",
			"aEf 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (nyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (nyu)", () => {
		assert.equal(p.parse("aFiripi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("aFi 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (nyu)", () => {
		const samples = [
			"aFiripi 1:1",
			"aFi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (nyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (nyu)", () => {
		assert.equal(p.parse("1 Atesalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Atesalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1At 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (nyu)", () => {
		const samples = [
			"1 Atesalonika 1:1",
			"1. Atesalonika 1:1",
			"1At 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (nyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (nyu)", () => {
		assert.equal(p.parse("2 Atesalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Atesalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2At 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (nyu)", () => {
		const samples = [
			"2 Atesalonika 1:1",
			"2. Atesalonika 1:1",
			"2At 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (nyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (nyu)", () => {
		assert.equal(p.parse("1 Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Ti 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (nyu)", () => {
		const samples = [
			"1 Timoti 1:1",
			"1. Timoti 1:1",
			"1Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (nyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (nyu)", () => {
		assert.equal(p.parse("2 Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Ti 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (nyu)", () => {
		const samples = [
			"2 Timoti 1:1",
			"2. Timoti 1:1",
			"2Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (nyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (nyu)", () => {
		assert.equal(p.parse("Titu 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (nyu)", () => {
		const samples = [
			"Titu 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (nyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (nyu)", () => {
		assert.equal(p.parse("Firemoni 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Fir 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (nyu)", () => {
		const samples = [
			"Firemoni 1:1",
			"Fir 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (nyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (nyu)", () => {
		assert.equal(p.parse("aHeberi 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("aHe 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (nyu)", () => {
		const samples = [
			"aHeberi 1:1",
			"aHe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (nyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (nyu)", () => {
		assert.equal(p.parse("Tiyago 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Tiy 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (nyu)", () => {
		const samples = [
			"Tiyago 1:1",
			"Tiy 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (nyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (nyu)", () => {
		assert.equal(p.parse("1 Pedru 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pe 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pedru 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pe 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (nyu)", () => {
		const samples = [
			"1 Pedru 1:1",
			"1 Pe 1:1",
			"1. Pedru 1:1",
			"1. Pe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (nyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (nyu)", () => {
		assert.equal(p.parse("2 Pedru 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pe 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pedru 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pe 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (nyu)", () => {
		const samples = [
			"2 Pedru 1:1",
			"2 Pe 1:1",
			"2. Pedru 1:1",
			"2. Pe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (nyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (nyu)", () => {
		assert.equal(p.parse("Juda 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jud 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (nyu)", () => {
		const samples = [
			"Juda 1:1",
			"Jud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (nyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (nyu)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Ju - 3 Juwau").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Ju – 3 Juwau").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Ju — 3 Juwau").osis(), "1John.1-3John.1");
	});
});
