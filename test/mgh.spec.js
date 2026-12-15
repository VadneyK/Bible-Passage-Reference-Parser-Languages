import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/mgh.js";

describe("Localized book Gen (mgh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (mgh)", () => {
		assert.equal(p.parse("Mphattuwelo 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Mph 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (mgh)", () => {
		const samples = [
			"Mphattuwelo 1:1",
			"Mph 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (mgh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (mgh)", () => {
		assert.equal(p.parse("Upatakulhelhiya 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Wiicoonihera 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Upat 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Wic 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (mgh)", () => {
		const samples = [
			"Upatakulhelhiya 1:1",
			"Wiicoonihera 1:1",
			"Upat 1:1",
			"Wic 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (mgh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (mgh)", () => {
		assert.equal(p.parse("Yona 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Yon 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (mgh)", () => {
		const samples = [
			"Yona 1:1",
			"Yon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (mgh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (mgh)", () => {
		assert.equal(p.parse("Namatayo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mateu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (mgh)", () => {
		const samples = [
			"Namatayo 1:1",
			"Mateu 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (mgh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (mgh)", () => {
		assert.equal(p.parse("Namako 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Marku 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mako 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mar 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (mgh)", () => {
		const samples = [
			"Namako 1:1",
			"Marku 1:1",
			"Mako 1:1",
			"Mar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (mgh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (mgh)", () => {
		assert.equal(p.parse("Luka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (mgh)", () => {
		const samples = [
			"Luka 1:1",
			"Luk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (mgh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (mgh)", () => {
		assert.equal(p.parse("1Nay 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1Yo 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Nayohana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yohani 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Nayohana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yohani 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (mgh)", () => {
		const samples = [
			"1Nay 1:1",
			"1Yo 1:1",
			"1 Nayohana 1:1",
			"1 Yohani 1:1",
			"1. Nayohana 1:1",
			"1. Yohani 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (mgh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (mgh)", () => {
		assert.equal(p.parse("2Nay 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2Yo 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Nayohana 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yohani 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Nayohana 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yohani 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (mgh)", () => {
		const samples = [
			"2Nay 1:1",
			"2Yo 1:1",
			"2 Nayohana 1:1",
			"2 Yohani 1:1",
			"2. Nayohana 1:1",
			"2. Yohani 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (mgh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (mgh)", () => {
		assert.equal(p.parse("3 Nayohana 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yohani 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Nay 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Yo 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (mgh)", () => {
		const samples = [
			"3 Nayohana 1:1",
			"3 Yohani 1:1",
			"3Nay 1:1",
			"3Yo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (mgh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (mgh)", () => {
		assert.equal(p.parse("Nayohana 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yohani 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yoha 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yoh 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (mgh)", () => {
		const samples = [
			"Nayohana 1:1",
			"Yohani 1:1",
			"Yoha 1:1",
			"Yoh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (mgh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (mgh)", () => {
		assert.equal(p.parse("Mitheko 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Miteko 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Mitk 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Mit 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (mgh)", () => {
		const samples = [
			"Mitheko 1:1",
			"Miteko 1:1",
			"Mitk 1:1",
			"Mit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (mgh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (mgh)", () => {
		assert.equal(p.parse("aRoma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Arumi 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Aru 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (mgh)", () => {
		const samples = [
			"aRoma 1:1",
			"Arumi 1:1",
			"Aru 1:1",
			"Rom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (mgh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (mgh)", () => {
		assert.equal(p.parse("1 o Ukorintho 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Akorintu 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. o Ukorintho 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Akorintu 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Ako 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Ko 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (mgh)", () => {
		const samples = [
			"1 o Ukorintho 1:1",
			"1 Akorintu 1:1",
			"1. o Ukorintho 1:1",
			"1. Akorintu 1:1",
			"1Ako 1:1",
			"1Ko 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (mgh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (mgh)", () => {
		assert.equal(p.parse("2 o Ukorintho 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Akorintu 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. o Ukorintho 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Akorintu 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Ako 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Ko 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (mgh)", () => {
		const samples = [
			"2 o Ukorintho 1:1",
			"2 Akorintu 1:1",
			"2. o Ukorintho 1:1",
			"2. Akorintu 1:1",
			"2Ako 1:1",
			"2Ko 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (mgh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (mgh)", () => {
		assert.equal(p.parse("o Ukolosai 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("aKolosi 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Ukol 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (mgh)", () => {
		const samples = [
			"o Ukolosai 1:1",
			"aKolosi 1:1",
			"Ukol 1:1",
			"Kol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (mgh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (mgh)", () => {
		assert.equal(p.parse("o Ugalatia 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Akalata 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Ugal 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Kal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (mgh)", () => {
		const samples = [
			"o Ugalatia 1:1",
			"Akalata 1:1",
			"Ugal 1:1",
			"Kal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (mgh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (mgh)", () => {
		assert.equal(p.parse("Annefesu 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("o Uefeso 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efs 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Uef 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (mgh)", () => {
		const samples = [
			"Annefesu 1:1",
			"o Uefeso 1:1",
			"Efs 1:1",
			"Uef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (mgh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (mgh)", () => {
		assert.equal(p.parse("o Ufilipi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Afilipu 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Ufil 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Flp 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (mgh)", () => {
		const samples = [
			"o Ufilipi 1:1",
			"Afilipu 1:1",
			"Ufil 1:1",
			"Flp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (mgh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (mgh)", () => {
		assert.equal(p.parse("1 o Uthesalonike 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Atesalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. o Uthesalonike 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Atesalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Uthes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Ts 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (mgh)", () => {
		const samples = [
			"1 o Uthesalonike 1:1",
			"1 Atesalonika 1:1",
			"1. o Uthesalonike 1:1",
			"1. Atesalonika 1:1",
			"1Uthes 1:1",
			"1Ts 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (mgh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (mgh)", () => {
		assert.equal(p.parse("2 Atesalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Atesalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("o Uthesalonike 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Uthes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Ts 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (mgh)", () => {
		const samples = [
			"2 Atesalonika 1:1",
			"2. Atesalonika 1:1",
			"o Uthesalonike 1:1",
			"2Uthes 1:1",
			"2Ts 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (mgh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (mgh)", () => {
		assert.equal(p.parse("1 Timotiyu 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Natim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timotiyu 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Natim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Natim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tm 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (mgh)", () => {
		const samples = [
			"1 Timotiyu 1:1",
			"1 Natim 1:1",
			"1. Timotiyu 1:1",
			"1. Natim 1:1",
			"1Natim 1:1",
			"1Tm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (mgh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (mgh)", () => {
		assert.equal(p.parse("2 Timotiyu 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Natim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timotiyu 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Natim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Natim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tm 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (mgh)", () => {
		const samples = [
			"2 Timotiyu 1:1",
			"2 Natim 1:1",
			"2. Timotiyu 1:1",
			"2. Natim 1:1",
			"2Natim 1:1",
			"2Tm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (mgh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (mgh)", () => {
		assert.equal(p.parse("Natito 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Titu 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Nat 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (mgh)", () => {
		const samples = [
			"Natito 1:1",
			"Titu 1:1",
			"Nat 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (mgh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (mgh)", () => {
		assert.equal(p.parse("Nafilimoni 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filimoni 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Flm 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Naf 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (mgh)", () => {
		const samples = [
			"Nafilimoni 1:1",
			"Filimoni 1:1",
			"Flm 1:1",
			"Naf 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (mgh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (mgh)", () => {
		assert.equal(p.parse("Annaheperi 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Aebraniya 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Aebr 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Epr 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (mgh)", () => {
		const samples = [
			"Annaheperi 1:1",
			"Aebraniya 1:1",
			"Aebr 1:1",
			"Epr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (mgh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (mgh)", () => {
		assert.equal(p.parse("Nayakhobo 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yakopu 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Nayak 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yak 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (mgh)", () => {
		const samples = [
			"Nayakhobo 1:1",
			"Yakopu 1:1",
			"Nayak 1:1",
			"Yak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (mgh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (mgh)", () => {
		assert.equal(p.parse("1 Napeturo 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Peturu 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Napeturo 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Peturu 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Nap 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pt 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (mgh)", () => {
		const samples = [
			"1 Napeturo 1:1",
			"1 Peturu 1:1",
			"1. Napeturo 1:1",
			"1. Peturu 1:1",
			"1Nap 1:1",
			"1Pt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (mgh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (mgh)", () => {
		assert.equal(p.parse("2 Napeturo 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Peturu 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Napeturo 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Peturu 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Nap 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pt 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (mgh)", () => {
		const samples = [
			"2 Napeturo 1:1",
			"2 Peturu 1:1",
			"2. Napeturo 1:1",
			"2. Peturu 1:1",
			"2Nap 1:1",
			"2Pt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (mgh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (mgh)", () => {
		assert.equal(p.parse("Nayuuda 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Nayu 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yuta 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yut 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (mgh)", () => {
		const samples = [
			"Nayuuda 1:1",
			"Nayu 1:1",
			"Yuta 1:1",
			"Yut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (mgh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (mgh)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Nay - 3 Nayohana").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Nay – 3 Nayohana").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Nay — 3 Nayohana").osis(), "1John.1-3John.1");
	});
});
