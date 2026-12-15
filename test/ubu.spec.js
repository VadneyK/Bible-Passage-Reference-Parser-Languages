import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/ubu.js";

describe("Localized book Rev (ubu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (ubu)", () => {
		assert.equal(p.parse("Lipa Ora Sirimu 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Lipe Ora Sirimu 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Los 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (ubu)", () => {
		const samples = [
			"Lipa Ora Sirimu 1:1",
			"Lipe Ora Sirimu 1:1",
			"Los 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (ubu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (ubu)", () => {
		assert.equal(p.parse("Mateyu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (ubu)", () => {
		const samples = [
			"Mateyu 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (ubu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (ubu)", () => {
		assert.equal(p.parse("Mako 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mak 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (ubu)", () => {
		const samples = [
			"Mako 1:1",
			"Mak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (ubu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (ubu)", () => {
		assert.equal(p.parse("Lluko 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lluku 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lluk 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (ubu)", () => {
		const samples = [
			"Lluko 1:1",
			"Lluku 1:1",
			"Lluk 1:1",
			"Luk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (ubu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (ubu)", () => {
		assert.equal(p.parse("Jono Kumbi Lepamo 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Jono Kumbi-Lepamo 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1Jon 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Jon 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jon 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Ou Jon 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Ou. Jon 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (ubu)", () => {
		const samples = [
			"Jono Kumbi Lepamo 1:1",
			"Jono Kumbi-Lepamo 1:1",
			"1Jon 1:1",
			"1 Jon 1:1",
			"1. Jon 1:1",
			"Ou Jon 1:1",
			"Ou. Jon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (ubu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (ubu)", () => {
		assert.equal(p.parse("Jono Talo Sipemo 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Jono Talo-Sipemo 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("JonoTalo-Sipamo 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2Jon 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Jon 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jon 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Pe Jon 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Pe. Jon 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (ubu)", () => {
		const samples = [
			"Jono Talo Sipemo 1:1",
			"Jono Talo-Sipemo 1:1",
			"JonoTalo-Sipamo 1:1",
			"2Jon 1:1",
			"2 Jon 1:1",
			"2. Jon 1:1",
			"Pe Jon 1:1",
			"Pe. Jon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (ubu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (ubu)", () => {
		assert.equal(p.parse("Jono Yepoko Sipemo 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Jono Yepoko-Sipemo 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Jono Yopoko-Sipamo 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Jon 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Jon 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (ubu)", () => {
		const samples = [
			"Jono Yepoko Sipemo 1:1",
			"Jono Yepoko-Sipemo 1:1",
			"Jono Yopoko-Sipamo 1:1",
			"3 Jon 1:1",
			"3Jon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (ubu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (ubu)", () => {
		assert.equal(p.parse("Jono 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jon 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (ubu)", () => {
		const samples = [
			"Jono 1:1",
			"Jon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (ubu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (ubu)", () => {
		assert.equal(p.parse("Lipa Mundorumu Yema 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Lipe Mundorumu Yema 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Lipe Mundurumu Yema 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Lip 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Lmy 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (ubu)", () => {
		const samples = [
			"Lipa Mundorumu Yema 1:1",
			"Lipe Mundorumu Yema 1:1",
			"Lipe Mundurumu Yema 1:1",
			"Lip 1:1",
			"Lmy 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (ubu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (ubu)", () => {
		assert.equal(p.parse("Romo 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Ron 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (ubu)", () => {
		const samples = [
			"Romo 1:1",
			"Rom 1:1",
			"Ron 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (ubu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (ubu)", () => {
		assert.equal(p.parse("1 Korini 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korini 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Ou Korini 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Ou Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Ou. Korini 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Ou. Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Ou-Korini 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("U-Korini 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Ko 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (ubu)", () => {
		const samples = [
			"1 Korini 1:1",
			"1 Kor 1:1",
			"1. Korini 1:1",
			"1. Kor 1:1",
			"Ou Korini 1:1",
			"Ou Kor 1:1",
			"Ou. Korini 1:1",
			"Ou. Kor 1:1",
			"Ou-Korini 1:1",
			"U-Korini 1:1",
			"1Kor 1:1",
			"1Ko 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (ubu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (ubu)", () => {
		assert.equal(p.parse("2 Korini 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korini 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Pe Korini 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Pe Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Pe. Korini 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Pe. Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Pe-Korini 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Ko 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (ubu)", () => {
		const samples = [
			"2 Korini 1:1",
			"2 Kor 1:1",
			"2. Korini 1:1",
			"2. Kor 1:1",
			"Pe Korini 1:1",
			"Pe Kor 1:1",
			"Pe. Korini 1:1",
			"Pe. Kor 1:1",
			"Pe-Korini 1:1",
			"2Kor 1:1",
			"2Ko 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (ubu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (ubu)", () => {
		assert.equal(p.parse("Kollosi 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (ubu)", () => {
		const samples = [
			"Kollosi 1:1",
			"Kol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (ubu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (ubu)", () => {
		assert.equal(p.parse("Gallesia 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (ubu)", () => {
		const samples = [
			"Gallesia 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (ubu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (ubu)", () => {
		assert.equal(p.parse("Epesasi 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Epe 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ep 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (ubu)", () => {
		const samples = [
			"Epesasi 1:1",
			"Epe 1:1",
			"Ep 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (ubu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (ubu)", () => {
		assert.equal(p.parse("Pillipai 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Pil 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (ubu)", () => {
		const samples = [
			"Pillipai 1:1",
			"Pil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (ubu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (ubu)", () => {
		assert.equal(p.parse("1 Tesallonaika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesallonaika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Ou Tesallonaika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Ou Tes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Ou. Tesallonaika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Ou. Tes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Ou-Tesallonaika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("U-Tesallonaika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Tes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Te 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (ubu)", () => {
		const samples = [
			"1 Tesallonaika 1:1",
			"1 Tes 1:1",
			"1. Tesallonaika 1:1",
			"1. Tes 1:1",
			"Ou Tesallonaika 1:1",
			"Ou Tes 1:1",
			"Ou. Tesallonaika 1:1",
			"Ou. Tes 1:1",
			"Ou-Tesallonaika 1:1",
			"U-Tesallonaika 1:1",
			"1Tes 1:1",
			"1Te 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (ubu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (ubu)", () => {
		assert.equal(p.parse("2 Tesallonaika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesallonaika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Pe Tesallonaika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Pe Tes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Pe. Tesallonaika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Pe. Tes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Pe-Tesallonaika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Tes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Te 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (ubu)", () => {
		const samples = [
			"2 Tesallonaika 1:1",
			"2 Tes 1:1",
			"2. Tesallonaika 1:1",
			"2. Tes 1:1",
			"Pe Tesallonaika 1:1",
			"Pe Tes 1:1",
			"Pe. Tesallonaika 1:1",
			"Pe. Tes 1:1",
			"Pe-Tesallonaika 1:1",
			"2Tes 1:1",
			"2Te 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (ubu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (ubu)", () => {
		assert.equal(p.parse("1 Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Ou Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Ou Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Ou. Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Ou. Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Ou-Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("U-Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Ti 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (ubu)", () => {
		const samples = [
			"1 Timoti 1:1",
			"1 Tim 1:1",
			"1. Timoti 1:1",
			"1. Tim 1:1",
			"Ou Timoti 1:1",
			"Ou Tim 1:1",
			"Ou. Timoti 1:1",
			"Ou. Tim 1:1",
			"Ou-Timoti 1:1",
			"U-Timoti 1:1",
			"1Tim 1:1",
			"1Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (ubu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (ubu)", () => {
		assert.equal(p.parse("2 Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Pe Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Pe Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Pe. Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Pe. Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Pe-Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Ti 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (ubu)", () => {
		const samples = [
			"2 Timoti 1:1",
			"2 Tim 1:1",
			"2. Timoti 1:1",
			"2. Tim 1:1",
			"Pe Timoti 1:1",
			"Pe Tim 1:1",
			"Pe. Timoti 1:1",
			"Pe. Tim 1:1",
			"Pe-Timoti 1:1",
			"2Tim 1:1",
			"2Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (ubu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (ubu)", () => {
		assert.equal(p.parse("Taitasi 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tai 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (ubu)", () => {
		const samples = [
			"Taitasi 1:1",
			"Tai 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (ubu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (ubu)", () => {
		assert.equal(p.parse("Pillimono 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Plm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (ubu)", () => {
		const samples = [
			"Pillimono 1:1",
			"Plm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (ubu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (ubu)", () => {
		assert.equal(p.parse("Ipuru 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ipu 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (ubu)", () => {
		const samples = [
			"Ipuru 1:1",
			"Ipu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (ubu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (ubu)", () => {
		assert.equal(p.parse("Jemisi 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jem 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (ubu)", () => {
		const samples = [
			"Jemisi 1:1",
			"Jem 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (ubu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (ubu)", () => {
		assert.equal(p.parse("1 Pita 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pita 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Ou Pita 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Ou Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Ou. Pita 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Ou. Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Ou-Pita 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("U-Pita 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pit 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pe 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (ubu)", () => {
		const samples = [
			"1 Pita 1:1",
			"1 Pet 1:1",
			"1. Pita 1:1",
			"1. Pet 1:1",
			"Ou Pita 1:1",
			"Ou Pet 1:1",
			"Ou. Pita 1:1",
			"Ou. Pet 1:1",
			"Ou-Pita 1:1",
			"U-Pita 1:1",
			"1Pit 1:1",
			"1Pe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (ubu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (ubu)", () => {
		assert.equal(p.parse("2 Pita 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pe 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pita 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pe 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Pe Pita 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Pe Pe 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Pe. Pita 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Pe. Pe 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Pe-Pita 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pit 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pi 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (ubu)", () => {
		const samples = [
			"2 Pita 1:1",
			"2 Pe 1:1",
			"2. Pita 1:1",
			"2. Pe 1:1",
			"Pe Pita 1:1",
			"Pe Pe 1:1",
			"Pe. Pita 1:1",
			"Pe. Pe 1:1",
			"Pe-Pita 1:1",
			"2Pit 1:1",
			"2Pi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (ubu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (ubu)", () => {
		assert.equal(p.parse("Jutu 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jut 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (ubu)", () => {
		const samples = [
			"Jutu 1:1",
			"Jut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (ubu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (ubu)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Jono Kumbi Lepamo - Jono Yepoko Sipemo").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Jono Kumbi Lepamo – Jono Yepoko Sipemo").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Jono Kumbi Lepamo — Jono Yepoko Sipemo").osis(), "1John.1-3John.1");
	});
});
