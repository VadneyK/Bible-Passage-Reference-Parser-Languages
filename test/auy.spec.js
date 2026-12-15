import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/auy.js";

describe("Localized book Rev (auy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (auy)", () => {
		assert.equal(p.parse("Paápé uráin-aai 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Pa 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (auy)", () => {
		const samples = [
			"Paápé uráin-aai 1:1",
			"Pa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (auy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (auy)", () => {
		assert.equal(p.parse("Mátíyu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mt 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (auy)", () => {
		const samples = [
			"Mátíyu 1:1",
			"Mt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (auy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (auy)", () => {
		assert.equal(p.parse("Mááka 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mk 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (auy)", () => {
		const samples = [
			"Mááka 1:1",
			"Mk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (auy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (auy)", () => {
		assert.equal(p.parse("Rúku 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Rk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (auy)", () => {
		const samples = [
			"Rúku 1:1",
			"Rk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (auy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (auy)", () => {
		assert.equal(p.parse("1Yn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yóni 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yóni 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (auy)", () => {
		const samples = [
			"1Yn 1:1",
			"1 Yóni 1:1",
			"1. Yóni 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (auy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (auy)", () => {
		assert.equal(p.parse("2Yn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yóni 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yóni 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (auy)", () => {
		const samples = [
			"2Yn 1:1",
			"2 Yóni 1:1",
			"2. Yóni 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (auy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (auy)", () => {
		assert.equal(p.parse("3 Yóni 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Yn 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (auy)", () => {
		const samples = [
			"3 Yóni 1:1",
			"3Yn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (auy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (auy)", () => {
		assert.equal(p.parse("Yóni 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yn 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (auy)", () => {
		const samples = [
			"Yóni 1:1",
			"Yn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (auy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (auy)", () => {
		assert.equal(p.parse("Aantá-waasi 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Aant 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (auy)", () => {
		const samples = [
			"Aantá-waasi 1:1",
			"Aant 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (auy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (auy)", () => {
		assert.equal(p.parse("Rómu 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rm 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (auy)", () => {
		const samples = [
			"Rómu 1:1",
			"Rm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (auy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (auy)", () => {
		assert.equal(p.parse("1 Kórinti 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kórinti 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Kór 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (auy)", () => {
		const samples = [
			"1 Kórinti 1:1",
			"1. Kórinti 1:1",
			"1Kór 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (auy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (auy)", () => {
		assert.equal(p.parse("2 Kórinti 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kórinti 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Kór 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (auy)", () => {
		const samples = [
			"2 Kórinti 1:1",
			"2. Kórinti 1:1",
			"2Kór 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (auy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (auy)", () => {
		assert.equal(p.parse("Kórósi 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kór 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (auy)", () => {
		const samples = [
			"Kórósi 1:1",
			"Kór 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (auy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (auy)", () => {
		assert.equal(p.parse("Kárésíya 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Kár 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (auy)", () => {
		const samples = [
			"Kárésíya 1:1",
			"Kár 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (auy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (auy)", () => {
		assert.equal(p.parse("Éfésási 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Éf 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (auy)", () => {
		const samples = [
			"Éfésási 1:1",
			"Éf 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (auy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (auy)", () => {
		assert.equal(p.parse("Fírípái 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fír 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (auy)", () => {
		const samples = [
			"Fírípái 1:1",
			"Fír 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (auy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (auy)", () => {
		assert.equal(p.parse("1 Tésáróníka 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tésáróníka 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Ts 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (auy)", () => {
		const samples = [
			"1 Tésáróníka 1:1",
			"1. Tésáróníka 1:1",
			"1Ts 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (auy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (auy)", () => {
		assert.equal(p.parse("2 Tésáróníka 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tésáróníka 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Ts 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (auy)", () => {
		const samples = [
			"2 Tésáróníka 1:1",
			"2. Tésáróníka 1:1",
			"2Ts 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (auy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (auy)", () => {
		assert.equal(p.parse("1 Tímóti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tímóti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tm 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (auy)", () => {
		const samples = [
			"1 Tímóti 1:1",
			"1. Tímóti 1:1",
			"1Tm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (auy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (auy)", () => {
		assert.equal(p.parse("2 Tímóti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tímóti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tm 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (auy)", () => {
		const samples = [
			"2 Tímóti 1:1",
			"2. Tímóti 1:1",
			"2Tm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (auy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (auy)", () => {
		assert.equal(p.parse("Táítási 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Táí 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (auy)", () => {
		const samples = [
			"Táítási 1:1",
			"Táí 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (auy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (auy)", () => {
		assert.equal(p.parse("Fírímóni 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Frm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (auy)", () => {
		const samples = [
			"Fírímóni 1:1",
			"Frm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (auy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (auy)", () => {
		assert.equal(p.parse("Ípúru 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Íp 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (auy)", () => {
		const samples = [
			"Ípúru 1:1",
			"Íp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (auy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (auy)", () => {
		assert.equal(p.parse("Yémísi 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Ym 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (auy)", () => {
		const samples = [
			"Yémísi 1:1",
			"Ym 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (auy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (auy)", () => {
		assert.equal(p.parse("1 Pítaa 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pítaa 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pt 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (auy)", () => {
		const samples = [
			"1 Pítaa 1:1",
			"1. Pítaa 1:1",
			"1Pt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (auy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (auy)", () => {
		assert.equal(p.parse("2 Pítaa 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pítaa 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pt 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (auy)", () => {
		const samples = [
			"2 Pítaa 1:1",
			"2. Pítaa 1:1",
			"2Pt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (auy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (auy)", () => {
		assert.equal(p.parse("Yúti 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yt 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (auy)", () => {
		const samples = [
			"Yúti 1:1",
			"Yt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (auy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (auy)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yn - 3 Yóni").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yn – 3 Yóni").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yn — 3 Yóni").osis(), "1John.1-3John.1");
	});
});
