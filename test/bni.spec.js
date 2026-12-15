import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/bni.js";

describe("Localized book Gen (bni)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (bni)", () => {
		assert.equal(p.parse("Mabandela 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Mab 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (bni)", () => {
		const samples = [
			"Mabandela 1:1",
			"Mab 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (bni)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (bni)", () => {
		assert.equal(p.parse("Ma Bokusoli 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Bokusoli 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (bni)", () => {
		const samples = [
			"Ma Bokusoli 1:1",
			"Bokusoli 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (bni)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (bni)", () => {
		assert.equal(p.parse("Yesaya 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (bni)", () => {
		const samples = [
			"Yesaya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (bni)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (bni)", () => {
		assert.equal(p.parse("Nzembo 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (bni)", () => {
		const samples = [
			"Nzembo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (bni)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (bni)", () => {
		assert.equal(p.parse("Danyele 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (bni)", () => {
		const samples = [
			"Danyele 1:1",
			"Dan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (bni)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (bni)", () => {
		assert.equal(p.parse("Osea 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (bni)", () => {
		const samples = [
			"Osea 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (bni)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (bni)", () => {
		assert.equal(p.parse("Yeole 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (bni)", () => {
		const samples = [
			"Yeole 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (bni)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (bni)", () => {
		assert.equal(p.parse("Amosa 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (bni)", () => {
		const samples = [
			"Amosa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (bni)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (bni)", () => {
		assert.equal(p.parse("Obadaya 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obad 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (bni)", () => {
		const samples = [
			"Obadaya 1:1",
			"Obad 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (bni)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (bni)", () => {
		assert.equal(p.parse("Yona 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (bni)", () => {
		const samples = [
			"Yona 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (bni)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (bni)", () => {
		assert.equal(p.parse("Mika 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (bni)", () => {
		const samples = [
			"Mika 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (bni)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (bni)", () => {
		assert.equal(p.parse("Nauma 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (bni)", () => {
		const samples = [
			"Nauma 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (bni)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (bni)", () => {
		assert.equal(p.parse("Abakuka 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Abak 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (bni)", () => {
		const samples = [
			"Abakuka 1:1",
			"Abak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (bni)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (bni)", () => {
		assert.equal(p.parse("Sepanya 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sep 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (bni)", () => {
		const samples = [
			"Sepanya 1:1",
			"Sep 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (bni)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (bni)", () => {
		assert.equal(p.parse("Agai 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (bni)", () => {
		const samples = [
			"Agai 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (bni)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (bni)", () => {
		assert.equal(p.parse("Zekalaya 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zek 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (bni)", () => {
		const samples = [
			"Zekalaya 1:1",
			"Zek 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (bni)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (bni)", () => {
		assert.equal(p.parse("Malaki 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (bni)", () => {
		const samples = [
			"Malaki 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (bni)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (bni)", () => {
		assert.equal(p.parse("Na Matayo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matayo 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (bni)", () => {
		const samples = [
			"Na Matayo 1:1",
			"Matayo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (bni)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (bni)", () => {
		assert.equal(p.parse("Na Malako 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Malako 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (bni)", () => {
		const samples = [
			"Na Malako 1:1",
			"Malako 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (bni)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (bni)", () => {
		assert.equal(p.parse("Na Luka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luka 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (bni)", () => {
		const samples = [
			"Na Luka 1:1",
			"Luka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (bni)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (bni)", () => {
		assert.equal(p.parse("Limbe Yoane 1 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yoane 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yoane 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (bni)", () => {
		const samples = [
			"Limbe Yoane 1 1:1",
			"1 Yoane 1:1",
			"1. Yoane 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (bni)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (bni)", () => {
		assert.equal(p.parse("Limbe Yoane 2 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yoane 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yoane 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (bni)", () => {
		const samples = [
			"Limbe Yoane 2 1:1",
			"2 Yoane 1:1",
			"2. Yoane 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (bni)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (bni)", () => {
		assert.equal(p.parse("Limbe Yoane 3 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yoane 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (bni)", () => {
		const samples = [
			"Limbe Yoane 3 1:1",
			"3 Yoane 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (bni)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (bni)", () => {
		assert.equal(p.parse("Na Yoane 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yoane 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (bni)", () => {
		const samples = [
			"Na Yoane 1:1",
			"Yoane 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (bni)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (bni)", () => {
		assert.equal(p.parse("Ma Ntoma 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Ntoma 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (bni)", () => {
		const samples = [
			"Ma Ntoma 1:1",
			"Ntoma 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (bni)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (bni)", () => {
		assert.equal(p.parse("Ombe Ba‐Loma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Ba-Loma 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (bni)", () => {
		const samples = [
			"Ombe Ba‐Loma 1:1",
			"Ba-Loma 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (bni)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (bni)", () => {
		assert.equal(p.parse("1 Ba-Kolinto 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Ba-Kolinto 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Ombe Ba‐Kolinto 1 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (bni)", () => {
		const samples = [
			"1 Ba-Kolinto 1:1",
			"1. Ba-Kolinto 1:1",
			"Ombe Ba‐Kolinto 1 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (bni)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (bni)", () => {
		assert.equal(p.parse("2 Ba-Kolinto 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Ba-Kolinto 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Ombe Ba‐Kolinto 2 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (bni)", () => {
		const samples = [
			"2 Ba-Kolinto 1:1",
			"2. Ba-Kolinto 1:1",
			"Ombe Ba‐Kolinto 2 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (bni)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (bni)", () => {
		assert.equal(p.parse("Ba‐Kolosai 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kolosai 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (bni)", () => {
		const samples = [
			"Ba‐Kolosai 1:1",
			"Kolosai 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (bni)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (bni)", () => {
		assert.equal(p.parse("Ba‐Galatia 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (bni)", () => {
		const samples = [
			"Ba‐Galatia 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (bni)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (bni)", () => {
		assert.equal(p.parse("Ombe B’Epeso 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Epeso 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (bni)", () => {
		const samples = [
			"Ombe B’Epeso 1:1",
			"Epeso 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (bni)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (bni)", () => {
		assert.equal(p.parse("Ba‐Pilipoi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Pilipoi 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (bni)", () => {
		const samples = [
			"Ba‐Pilipoi 1:1",
			"Pilipoi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (bni)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (bni)", () => {
		assert.equal(p.parse("1 Ba-Tesalonike 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Ba-Tesalonike 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Ombe Ba‐Tesalonike 1 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (bni)", () => {
		const samples = [
			"1 Ba-Tesalonike 1:1",
			"1. Ba-Tesalonike 1:1",
			"Ombe Ba‐Tesalonike 1 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (bni)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (bni)", () => {
		assert.equal(p.parse("2 Ba-Tesalonike 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Ba-Tesalonike 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Ombe Ba‐Tesalonike 2 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (bni)", () => {
		const samples = [
			"2 Ba-Tesalonike 1:1",
			"2. Ba-Tesalonike 1:1",
			"Ombe Ba‐Tesalonike 2 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (bni)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (bni)", () => {
		assert.equal(p.parse("1 Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Timoteo 1 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (bni)", () => {
		const samples = [
			"1 Tim 1:1",
			"1. Tim 1:1",
			"Timoteo 1 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (bni)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (bni)", () => {
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Ombe Timoteo 2 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (bni)", () => {
		const samples = [
			"2 Tim 1:1",
			"2. Tim 1:1",
			"Ombe Timoteo 2 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (bni)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (bni)", () => {
		assert.equal(p.parse("Ombe Tito 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tito 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (bni)", () => {
		const samples = [
			"Ombe Tito 1:1",
			"Tito 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (bni)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (bni)", () => {
		assert.equal(p.parse("Ombe Pilemono 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Pilem 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (bni)", () => {
		const samples = [
			"Ombe Pilemono 1:1",
			"Pilem 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (bni)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (bni)", () => {
		assert.equal(p.parse("Ombe B’Ebele 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("B’Ebele 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (bni)", () => {
		const samples = [
			"Ombe B’Ebele 1:1",
			"B’Ebele 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (bni)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (bni)", () => {
		assert.equal(p.parse("Limbe Yakobo 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yakobo 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (bni)", () => {
		const samples = [
			"Limbe Yakobo 1:1",
			"Yakobo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (bni)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (bni)", () => {
		assert.equal(p.parse("1 Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Limbe Petelo 1 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (bni)", () => {
		const samples = [
			"1 Pet 1:1",
			"1. Pet 1:1",
			"Limbe Petelo 1 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (bni)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (bni)", () => {
		assert.equal(p.parse("2 Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Limbe Petelo 2 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (bni)", () => {
		const samples = [
			"2 Pet 1:1",
			"2. Pet 1:1",
			"Limbe Petelo 2 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (bni)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (bni)", () => {
		assert.equal(p.parse("Limbe Yuda 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yuda 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (bni)", () => {
		const samples = [
			"Limbe Yuda 1:1",
			"Yuda 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (bni)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (bni)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Limbe Yoane 1 - Limbe Yoane 3").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Limbe Yoane 1 – Limbe Yoane 3").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Limbe Yoane 1 — Limbe Yoane 3").osis(), "1John.1-3John.1");
	});
});
