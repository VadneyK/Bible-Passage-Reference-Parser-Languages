import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/zga.js";

describe("Localized book Rev (zga)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (zga)", () => {
		assert.equal(p.parse("Uluvonekelo 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Lʉvonekelo 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (zga)", () => {
		const samples = [
			"Uluvonekelo 1:1",
			"Lʉvonekelo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (zga)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (zga)", () => {
		assert.equal(p.parse("Mataayo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matai 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (zga)", () => {
		const samples = [
			"Mataayo 1:1",
			"Matai 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (zga)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (zga)", () => {
		assert.equal(p.parse("Malika 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Maliko 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (zga)", () => {
		const samples = [
			"Malika 1:1",
			"Maliko 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (zga)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (zga)", () => {
		assert.equal(p.parse("Luuka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luka 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (zga)", () => {
		const samples = [
			"Luuka 1:1",
			"Luka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (zga)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (zga)", () => {
		assert.equal(p.parse("1 Johani 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yohana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Johani 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yohana 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (zga)", () => {
		const samples = [
			"1 Johani 1:1",
			"1 Yohana 1:1",
			"1. Johani 1:1",
			"1. Yohana 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (zga)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (zga)", () => {
		assert.equal(p.parse("2 Johani 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yohana 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Johani 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yohana 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (zga)", () => {
		const samples = [
			"2 Johani 1:1",
			"2 Yohana 1:1",
			"2. Johani 1:1",
			"2. Yohana 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (zga)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (zga)", () => {
		assert.equal(p.parse("3 Johani 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yohana 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Johani 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yohana 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (zga)", () => {
		const samples = [
			"3 Johani 1:1",
			"3 Yohana 1:1",
			"3. Johani 1:1",
			"3. Yohana 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (zga)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (zga)", () => {
		assert.equal(p.parse("Johani 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yohana 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (zga)", () => {
		const samples = [
			"Johani 1:1",
			"Yohana 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (zga)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (zga)", () => {
		assert.equal(p.parse("Mbombo tsa Vapositili 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Vapositili 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (zga)", () => {
		const samples = [
			"Mbombo tsa Vapositili 1:1",
			"Vapositili 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (zga)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (zga)", () => {
		assert.equal(p.parse("Valooma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Loma 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (zga)", () => {
		const samples = [
			"Valooma 1:1",
			"Loma 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (zga)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (zga)", () => {
		assert.equal(p.parse("1 Vakolinto 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kolinti 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Vakolinto 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kolinti 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (zga)", () => {
		const samples = [
			"1 Vakolinto 1:1",
			"1 Kolinti 1:1",
			"1. Vakolinto 1:1",
			"1. Kolinti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (zga)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (zga)", () => {
		assert.equal(p.parse("2 Vakolinto 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kolinti 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Vakolinto 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kolinti 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (zga)", () => {
		const samples = [
			"2 Vakolinto 1:1",
			"2 Kolinti 1:1",
			"2. Vakolinto 1:1",
			"2. Kolinti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (zga)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (zga)", () => {
		assert.equal(p.parse("Vakolosai 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kolosi 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (zga)", () => {
		const samples = [
			"Vakolosai 1:1",
			"Kolosi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (zga)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (zga)", () => {
		assert.equal(p.parse("Vagalatiya 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Galati 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (zga)", () => {
		const samples = [
			"Vagalatiya 1:1",
			"Galati 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (zga)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (zga)", () => {
		assert.equal(p.parse("VaEfeso 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Epesi 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (zga)", () => {
		const samples = [
			"VaEfeso 1:1",
			"Epesi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (zga)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (zga)", () => {
		assert.equal(p.parse("Vafilipi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Pilipi 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (zga)", () => {
		const samples = [
			"Vafilipi 1:1",
			"Pilipi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (zga)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (zga)", () => {
		assert.equal(p.parse("1 Vatesalonike 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tesaloniki 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Vatesalonike 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesaloniki 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (zga)", () => {
		const samples = [
			"1 Vatesalonike 1:1",
			"1 Tesaloniki 1:1",
			"1. Vatesalonike 1:1",
			"1. Tesaloniki 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (zga)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (zga)", () => {
		assert.equal(p.parse("2 Vatesalonike 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tesaloniki 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Vatesalonike 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesaloniki 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (zga)", () => {
		const samples = [
			"2 Vatesalonike 1:1",
			"2 Tesaloniki 1:1",
			"2. Vatesalonike 1:1",
			"2. Tesaloniki 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (zga)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (zga)", () => {
		assert.equal(p.parse("1 Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoti 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (zga)", () => {
		const samples = [
			"1 Timoti 1:1",
			"1. Timoti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (zga)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (zga)", () => {
		assert.equal(p.parse("2 Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoti 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (zga)", () => {
		const samples = [
			"2 Timoti 1:1",
			"2. Timoti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (zga)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (zga)", () => {
		assert.equal(p.parse("Titi 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tito 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (zga)", () => {
		const samples = [
			"Titi 1:1",
			"Tito 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (zga)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (zga)", () => {
		assert.equal(p.parse("Filimoni 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Pilemoni 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (zga)", () => {
		const samples = [
			"Filimoni 1:1",
			"Pilemoni 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (zga)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (zga)", () => {
		assert.equal(p.parse("Vaebulaniya 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hebuli 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (zga)", () => {
		const samples = [
			"Vaebulaniya 1:1",
			"Hebuli 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (zga)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (zga)", () => {
		assert.equal(p.parse("Jakobu 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yakobo 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (zga)", () => {
		const samples = [
			"Jakobu 1:1",
			"Yakobo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (zga)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (zga)", () => {
		assert.equal(p.parse("1 Petele 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Petulo 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Petele 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Petulo 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (zga)", () => {
		const samples = [
			"1 Petele 1:1",
			"1 Petulo 1:1",
			"1. Petele 1:1",
			"1. Petulo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (zga)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (zga)", () => {
		assert.equal(p.parse("2 Petele 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Petulo 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Petele 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Petulo 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (zga)", () => {
		const samples = [
			"2 Petele 1:1",
			"2 Petulo 1:1",
			"2. Petele 1:1",
			"2. Petulo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (zga)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (zga)", () => {
		assert.equal(p.parse("Ilipisitili Lya Juta 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yuuda 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (zga)", () => {
		const samples = [
			"Ilipisitili Lya Juta 1:1",
			"Yuuda 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (zga)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (zga)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Johani - 3 Johani").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Johani – 3 Johani").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Johani — 3 Johani").osis(), "1John.1-3John.1");
	});
});
