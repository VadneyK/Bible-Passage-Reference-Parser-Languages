import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/nla.js";

describe("Localized book Rev (nla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (nla)", () => {
		assert.equal(p.parse("Mənjwo Jâŋ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Mjw 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (nla)", () => {
		const samples = [
			"Mənjwo Jâŋ 1:1",
			"Mjw 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (nla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (nla)", () => {
		assert.equal(p.parse("Matyê 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (nla)", () => {
		const samples = [
			"Matyê 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (nla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (nla)", () => {
		assert.equal(p.parse("Máakúsʉ 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mks 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (nla)", () => {
		const samples = [
			"Máakúsʉ 1:1",
			"Mks 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (nla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (nla)", () => {
		assert.equal(p.parse("Lúʼkáasʉ 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lks 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (nla)", () => {
		const samples = [
			"Lúʼkáasʉ 1:1",
			"Lks 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (nla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (nla)", () => {
		assert.equal(p.parse("1Jŋ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Jâŋ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jâŋ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (nla)", () => {
		const samples = [
			"1Jŋ 1:1",
			"1 Jâŋ 1:1",
			"1. Jâŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (nla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (nla)", () => {
		assert.equal(p.parse("2Jŋ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Jâŋ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jâŋ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (nla)", () => {
		const samples = [
			"2Jŋ 1:1",
			"2 Jâŋ 1:1",
			"2. Jâŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (nla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (nla)", () => {
		assert.equal(p.parse("3 Jâŋ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Jŋ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (nla)", () => {
		const samples = [
			"3 Jâŋ 1:1",
			"3Jŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (nla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (nla)", () => {
		assert.equal(p.parse("Jâŋ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (nla)", () => {
		const samples = [
			"Jâŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (nla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (nla)", () => {
		assert.equal(p.parse("Məfaʼ Pəghaŋə-ntə̂u 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Mpt 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (nla)", () => {
		const samples = [
			"Məfaʼ Pəghaŋə-ntə̂u 1:1",
			"Mpt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (nla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (nla)", () => {
		assert.equal(p.parse("Lóma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Lóm 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (nla)", () => {
		const samples = [
			"Lóma 1:1",
			"Lóm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (nla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (nla)", () => {
		assert.equal(p.parse("1 Korêŋtə 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korêŋtə 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Ko 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (nla)", () => {
		const samples = [
			"1 Korêŋtə 1:1",
			"1. Korêŋtə 1:1",
			"1Ko 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (nla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (nla)", () => {
		assert.equal(p.parse("2 Korêŋtə 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korêŋtə 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Ko 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (nla)", () => {
		const samples = [
			"2 Korêŋtə 1:1",
			"2. Korêŋtə 1:1",
			"2Ko 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (nla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (nla)", () => {
		assert.equal(p.parse("Kolósʉ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (nla)", () => {
		const samples = [
			"Kolósʉ 1:1",
			"Kol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (nla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (nla)", () => {
		assert.equal(p.parse("Galâtə 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (nla)", () => {
		const samples = [
			"Galâtə 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (nla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (nla)", () => {
		assert.equal(p.parse("Efêzə 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efz 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (nla)", () => {
		const samples = [
			"Efêzə 1:1",
			"Efz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (nla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (nla)", () => {
		assert.equal(p.parse("Filîpə 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fil 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (nla)", () => {
		const samples = [
			"Filîpə 1:1",
			"Fil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (nla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (nla)", () => {
		assert.equal(p.parse("1 Tesalonîkə 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesalonîkə 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Te 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (nla)", () => {
		const samples = [
			"1 Tesalonîkə 1:1",
			"1. Tesalonîkə 1:1",
			"1Te 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (nla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (nla)", () => {
		assert.equal(p.parse("2 Tesalonîkə 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesalonîkə 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Te 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (nla)", () => {
		const samples = [
			"2 Tesalonîkə 1:1",
			"2. Tesalonîkə 1:1",
			"2Te 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (nla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (nla)", () => {
		assert.equal(p.parse("1 Timotêi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timotêi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Ti 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (nla)", () => {
		const samples = [
			"1 Timotêi 1:1",
			"1. Timotêi 1:1",
			"1Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (nla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (nla)", () => {
		assert.equal(p.parse("2 Timotêi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timotêi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Ti 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (nla)", () => {
		const samples = [
			"2 Timotêi 1:1",
			"2. Timotêi 1:1",
			"2Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (nla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (nla)", () => {
		assert.equal(p.parse("Tîtə 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tît 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (nla)", () => {
		const samples = [
			"Tîtə 1:1",
			"Tît 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (nla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (nla)", () => {
		assert.equal(p.parse("Filemôŋ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Flm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (nla)", () => {
		const samples = [
			"Filemôŋ 1:1",
			"Flm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (nla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (nla)", () => {
		assert.equal(p.parse("Hebələ̂ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (nla)", () => {
		const samples = [
			"Hebələ̂ 1:1",
			"Heb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (nla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (nla)", () => {
		assert.equal(p.parse("Jâghʼ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jâg 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (nla)", () => {
		const samples = [
			"Jâghʼ 1:1",
			"Jâg 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (nla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (nla)", () => {
		assert.equal(p.parse("1 Pyêh 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pyêh 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Py 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (nla)", () => {
		const samples = [
			"1 Pyêh 1:1",
			"1. Pyêh 1:1",
			"1Py 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (nla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (nla)", () => {
		assert.equal(p.parse("2 Pyêh 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pyêh 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Py 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (nla)", () => {
		const samples = [
			"2 Pyêh 1:1",
			"2. Pyêh 1:1",
			"2Py 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (nla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (nla)", () => {
		assert.equal(p.parse("Jwîdə 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jwd 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (nla)", () => {
		const samples = [
			"Jwîdə 1:1",
			"Jwd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (nla)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (nla)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Jŋ - 3 Jâŋ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Jŋ – 3 Jâŋ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Jŋ — 3 Jâŋ").osis(), "1John.1-3John.1");
	});
});
