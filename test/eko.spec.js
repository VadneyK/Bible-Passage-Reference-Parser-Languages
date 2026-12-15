import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/eko.js";

describe("Localized book Gen (eko)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (eko)", () => {
		assert.equal(p.parse("Mwanzo 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Mwa 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (eko)", () => {
		const samples = [
			"Mwanzo 1:1",
			"Mwa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (eko)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (eko)", () => {
		assert.equal(p.parse("Olaawo 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Ola 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (eko)", () => {
		const samples = [
			"Olaawo 1:1",
			"Ola 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (eko)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (eko)", () => {
		assert.equal(p.parse("Othoonyeziwa 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Oth 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (eko)", () => {
		const samples = [
			"Othoonyeziwa 1:1",
			"Oth 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (eko)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (eko)", () => {
		assert.equal(p.parse("Zaapuura 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Zaa 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (eko)", () => {
		const samples = [
			"Zaapuura 1:1",
			"Zaa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (eko)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (eko)", () => {
		assert.equal(p.parse("Yuunusa 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Yuu 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (eko)", () => {
		const samples = [
			"Yuunusa 1:1",
			"Yuu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (eko)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (eko)", () => {
		assert.equal(p.parse("Matewuzhu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (eko)", () => {
		const samples = [
			"Matewuzhu 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (eko)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (eko)", () => {
		assert.equal(p.parse("Maaruku 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Maa 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (eko)", () => {
		const samples = [
			"Maaruku 1:1",
			"Maa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (eko)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (eko)", () => {
		assert.equal(p.parse("Luuka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luu 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (eko)", () => {
		const samples = [
			"Luuka 1:1",
			"Luu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (eko)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (eko)", () => {
		assert.equal(p.parse("1Ya 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yaahaya 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yaahaya 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (eko)", () => {
		const samples = [
			"1Ya 1:1",
			"1 Yaahaya 1:1",
			"1. Yaahaya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (eko)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (eko)", () => {
		assert.equal(p.parse("2Ya 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yaahaya 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yaahaya 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (eko)", () => {
		const samples = [
			"2Ya 1:1",
			"2 Yaahaya 1:1",
			"2. Yaahaya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (eko)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (eko)", () => {
		assert.equal(p.parse("3 Yaahaya 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Ya 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (eko)", () => {
		const samples = [
			"3 Yaahaya 1:1",
			"3Ya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (eko)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (eko)", () => {
		assert.equal(p.parse("Yaahaya 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yaa 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (eko)", () => {
		const samples = [
			"Yaahaya 1:1",
			"Yaa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (eko)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (eko)", () => {
		assert.equal(p.parse("Khaazi 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Kha 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (eko)", () => {
		const samples = [
			"Khaazi 1:1",
			"Kha 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (eko)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (eko)", () => {
		assert.equal(p.parse("aRooma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("aRo 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (eko)", () => {
		const samples = [
			"aRooma 1:1",
			"aRo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (eko)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (eko)", () => {
		assert.equal(p.parse("1 Akorintiyu 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Akorintiyu 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Ak 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (eko)", () => {
		const samples = [
			"1 Akorintiyu 1:1",
			"1. Akorintiyu 1:1",
			"1Ak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (eko)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (eko)", () => {
		assert.equal(p.parse("2 Akorintiyu 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Akorintiyu 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Ak 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (eko)", () => {
		const samples = [
			"2 Akorintiyu 1:1",
			"2. Akorintiyu 1:1",
			"2Ak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (eko)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (eko)", () => {
		assert.equal(p.parse("Akoloosu 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("aKo 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (eko)", () => {
		const samples = [
			"Akoloosu 1:1",
			"aKo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (eko)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (eko)", () => {
		assert.equal(p.parse("Akaalata 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Aka 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (eko)", () => {
		const samples = [
			"Akaalata 1:1",
			"Aka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (eko)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (eko)", () => {
		assert.equal(p.parse("Ayeefezu 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Aye 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (eko)", () => {
		const samples = [
			"Ayeefezu 1:1",
			"Aye 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (eko)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (eko)", () => {
		assert.equal(p.parse("Afiliipu 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("aFi 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (eko)", () => {
		const samples = [
			"Afiliipu 1:1",
			"aFi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (eko)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (eko)", () => {
		assert.equal(p.parse("1 Atizaloonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Atizaloonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1At 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (eko)", () => {
		const samples = [
			"1 Atizaloonika 1:1",
			"1. Atizaloonika 1:1",
			"1At 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (eko)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (eko)", () => {
		assert.equal(p.parse("2 Atizaloonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Atizaloonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2At 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (eko)", () => {
		const samples = [
			"2 Atizaloonika 1:1",
			"2. Atizaloonika 1:1",
			"2At 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (eko)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (eko)", () => {
		assert.equal(p.parse("1 Timootiyu 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timootiyu 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tm 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (eko)", () => {
		const samples = [
			"1 Timootiyu 1:1",
			"1. Timootiyu 1:1",
			"1Tm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (eko)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (eko)", () => {
		assert.equal(p.parse("2 Timootiyu 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timootiyu 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tm 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (eko)", () => {
		const samples = [
			"2 Timootiyu 1:1",
			"2. Timootiyu 1:1",
			"2Tm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (eko)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (eko)", () => {
		assert.equal(p.parse("Tiitu 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tii 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (eko)", () => {
		const samples = [
			"Tiitu 1:1",
			"Tii 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (eko)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (eko)", () => {
		assert.equal(p.parse("Filimooni 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Fil 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (eko)", () => {
		const samples = [
			"Filimooni 1:1",
			"Fil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (eko)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (eko)", () => {
		assert.equal(p.parse("Meepereewu 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Mee 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (eko)", () => {
		const samples = [
			"Meepereewu 1:1",
			"Mee 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (eko)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (eko)", () => {
		assert.equal(p.parse("Tiyaaku 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Tiy 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (eko)", () => {
		const samples = [
			"Tiyaaku 1:1",
			"Tiy 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (eko)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (eko)", () => {
		assert.equal(p.parse("1 Pheeturu 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pheeturu 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Ph 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (eko)", () => {
		const samples = [
			"1 Pheeturu 1:1",
			"1. Pheeturu 1:1",
			"1Ph 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (eko)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (eko)", () => {
		assert.equal(p.parse("2 Pheeturu 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pheeturu 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Ph 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (eko)", () => {
		const samples = [
			"2 Pheeturu 1:1",
			"2. Pheeturu 1:1",
			"2Ph 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (eko)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (eko)", () => {
		assert.equal(p.parse("Yuuda 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yda 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (eko)", () => {
		const samples = [
			"Yuuda 1:1",
			"Yda 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (eko)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (eko)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Ya - 3 Yaahaya").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Ya – 3 Yaahaya").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Ya — 3 Yaahaya").osis(), "1John.1-3John.1");
	});
});
