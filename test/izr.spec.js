import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/izr.js";

describe("Localized book Rev (izr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (izr)", () => {
		assert.equal(p.parse("Ike̱ng a ta tonong aYohana 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("aR. aYoh 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (izr)", () => {
		const samples = [
			"Ike̱ng a ta tonong aYohana 1:1",
			"aR. aYoh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (izr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (izr)", () => {
		assert.equal(p.parse("aMatiyu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("aMat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (izr)", () => {
		const samples = [
			"aMatiyu 1:1",
			"aMat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (izr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (izr)", () => {
		assert.equal(p.parse("aMarkus 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("aMar 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (izr)", () => {
		const samples = [
			"aMarkus 1:1",
			"aMar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (izr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (izr)", () => {
		assert.equal(p.parse("aLuka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("aLuk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (izr)", () => {
		const samples = [
			"aLuka 1:1",
			"aLuk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (izr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (izr)", () => {
		assert.equal(p.parse("1 aYohana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 aYoh 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. aYohana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. aYoh 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (izr)", () => {
		const samples = [
			"1 aYohana 1:1",
			"1 aYoh 1:1",
			"1. aYohana 1:1",
			"1. aYoh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (izr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (izr)", () => {
		assert.equal(p.parse("2 aYohana 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 aYoh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. aYohana 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. aYoh 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (izr)", () => {
		const samples = [
			"2 aYohana 1:1",
			"2 aYoh 1:1",
			"2. aYohana 1:1",
			"2. aYoh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (izr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (izr)", () => {
		assert.equal(p.parse("3 aYohana 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 aYoh 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. aYohana 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. aYoh 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (izr)", () => {
		const samples = [
			"3 aYohana 1:1",
			"3 aYoh 1:1",
			"3. aYohana 1:1",
			"3. aYoh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (izr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (izr)", () => {
		assert.equal(p.parse("aYohana 1:1").osis(), "John.1.1");
		assert.equal(p.parse("aYoh 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (izr)", () => {
		const samples = [
			"aYohana 1:1",
			"aYoh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (izr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (izr)", () => {
		assert.equal(p.parse("Itomong Ámanzo 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("I. Ámanzo 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (izr)", () => {
		const samples = [
			"Itomong Ámanzo 1:1",
			"I. Ámanzo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (izr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (izr)", () => {
		assert.equal(p.parse("aRom 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (izr)", () => {
		const samples = [
			"aRom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (izr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (izr)", () => {
		assert.equal(p.parse("1 aKoranti 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Akor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. aKoranti 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Akor 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (izr)", () => {
		const samples = [
			"1 aKoranti 1:1",
			"1 Akor 1:1",
			"1. aKoranti 1:1",
			"1. Akor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (izr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (izr)", () => {
		assert.equal(p.parse("2 aKoranti 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Akor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. aKoranti 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Akor 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (izr)", () => {
		const samples = [
			"2 aKoranti 1:1",
			"2 Akor 1:1",
			"2. aKoranti 1:1",
			"2. Akor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (izr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (izr)", () => {
		assert.equal(p.parse("aKolosi 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("aKol 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (izr)", () => {
		const samples = [
			"aKolosi 1:1",
			"aKol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (izr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (izr)", () => {
		assert.equal(p.parse("aGalati 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("aGal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (izr)", () => {
		const samples = [
			"aGalati 1:1",
			"aGal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (izr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (izr)", () => {
		assert.equal(p.parse("Afisa 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Afi 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (izr)", () => {
		const samples = [
			"Afisa 1:1",
			"Afi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (izr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (izr)", () => {
		assert.equal(p.parse("aFilipi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("aFil 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (izr)", () => {
		const samples = [
			"aFilipi 1:1",
			"aFil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (izr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (izr)", () => {
		assert.equal(p.parse("1 aTasalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 aTas 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. aTasalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. aTas 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (izr)", () => {
		const samples = [
			"1 aTasalonika 1:1",
			"1 aTas 1:1",
			"1. aTasalonika 1:1",
			"1. aTas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (izr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (izr)", () => {
		assert.equal(p.parse("2 aTasalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 aTas 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. aTasalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. aTas 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (izr)", () => {
		const samples = [
			"2 aTasalonika 1:1",
			"2 aTas 1:1",
			"2. aTasalonika 1:1",
			"2. aTas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (izr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (izr)", () => {
		assert.equal(p.parse("1 aTimoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 aTim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. aTimoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. aTim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (izr)", () => {
		const samples = [
			"1 aTimoti 1:1",
			"1 aTim 1:1",
			"1. aTimoti 1:1",
			"1. aTim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (izr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (izr)", () => {
		assert.equal(p.parse("2 aTimoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 aTim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. aTimoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. aTim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (izr)", () => {
		const samples = [
			"2 aTimoti 1:1",
			"2 aTim 1:1",
			"2. aTimoti 1:1",
			"2. aTim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (izr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (izr)", () => {
		assert.equal(p.parse("aTitus 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (izr)", () => {
		const samples = [
			"aTitus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (izr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (izr)", () => {
		assert.equal(p.parse("aFilimon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("aFilim 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (izr)", () => {
		const samples = [
			"aFilimon 1:1",
			"aFilim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (izr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (izr)", () => {
		assert.equal(p.parse("Ibrani 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ibra 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (izr)", () => {
		const samples = [
			"Ibrani 1:1",
			"Ibra 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (izr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (izr)", () => {
		assert.equal(p.parse("aYakub 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("aYak 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (izr)", () => {
		const samples = [
			"aYakub 1:1",
			"aYak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (izr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (izr)", () => {
		assert.equal(p.parse("1 aBitrus 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 aBit 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. aBitrus 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. aBit 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (izr)", () => {
		const samples = [
			"1 aBitrus 1:1",
			"1 aBit 1:1",
			"1. aBitrus 1:1",
			"1. aBit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (izr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (izr)", () => {
		assert.equal(p.parse("2 aBitrus 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 aBit 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. aBitrus 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. aBit 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (izr)", () => {
		const samples = [
			"2 aBitrus 1:1",
			"2 aBit 1:1",
			"2. aBitrus 1:1",
			"2. aBit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (izr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (izr)", () => {
		assert.equal(p.parse("aZhud 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (izr)", () => {
		const samples = [
			"aZhud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (izr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (izr)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 aYohana - 3 aYohana").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 aYohana – 3 aYohana").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 aYohana — 3 aYohana").osis(), "1John.1-3John.1");
	});
});
