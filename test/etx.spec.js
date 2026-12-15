import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/etx.js";

describe("Localized book Rev (etx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (etx)", () => {
		assert.equal(p.parse("Nikɔn ne kɛ Phaal 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Nkp 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (etx)", () => {
		const samples = [
			"Nikɔn ne kɛ Phaal 1:1",
			"Nkp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (etx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (etx)", () => {
		assert.equal(p.parse("ɛMacu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("ɛMac 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (etx)", () => {
		const samples = [
			"ɛMacu 1:1",
			"ɛMac 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (etx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (etx)", () => {
		assert.equal(p.parse("ɛMarakus 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("ɛMar 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (etx)", () => {
		const samples = [
			"ɛMarakus 1:1",
			"ɛMar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (etx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (etx)", () => {
		assert.equal(p.parse("ɛLuka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("ɛLuk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (etx)", () => {
		const samples = [
			"ɛLuka 1:1",
			"ɛLuk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (etx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (etx)", () => {
		assert.equal(p.parse("1ɛYoh 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 ɛYohana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. ɛYohana 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (etx)", () => {
		const samples = [
			"1ɛYoh 1:1",
			"1 ɛYohana 1:1",
			"1. ɛYohana 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (etx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (etx)", () => {
		assert.equal(p.parse("2ɛYoh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 ɛYohana 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. ɛYohana 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (etx)", () => {
		const samples = [
			"2ɛYoh 1:1",
			"2 ɛYohana 1:1",
			"2. ɛYohana 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (etx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (etx)", () => {
		assert.equal(p.parse("3 ɛYohana 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3ɛYoh 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (etx)", () => {
		const samples = [
			"3 ɛYohana 1:1",
			"3ɛYoh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (etx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (etx)", () => {
		assert.equal(p.parse("ɛYohana 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ɛYoh 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (etx)", () => {
		const samples = [
			"ɛYohana 1:1",
			"ɛYoh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (etx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (etx)", () => {
		assert.equal(p.parse("ɛTomɛ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("ɛTom 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (etx)", () => {
		const samples = [
			"ɛTomɛ 1:1",
			"ɛTom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (etx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (etx)", () => {
		assert.equal(p.parse("iRooma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("iRom 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (etx)", () => {
		const samples = [
			"iRooma 1:1",
			"iRom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (etx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (etx)", () => {
		assert.equal(p.parse("1 iKɔrɔntos 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. iKɔrɔntos 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1iKɔr 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (etx)", () => {
		const samples = [
			"1 iKɔrɔntos 1:1",
			"1. iKɔrɔntos 1:1",
			"1iKɔr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (etx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (etx)", () => {
		assert.equal(p.parse("2 iKɔrɔntos 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. iKɔrɔntos 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2iKɔr 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (etx)", () => {
		const samples = [
			"2 iKɔrɔntos 1:1",
			"2. iKɔrɔntos 1:1",
			"2iKɔr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (etx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (etx)", () => {
		assert.equal(p.parse("iKɔlɔsi 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("iKɔl 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (etx)", () => {
		const samples = [
			"iKɔlɔsi 1:1",
			"iKɔl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (etx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (etx)", () => {
		assert.equal(p.parse("iGalatiya 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("iGal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (etx)", () => {
		const samples = [
			"iGalatiya 1:1",
			"iGal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (etx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (etx)", () => {
		assert.equal(p.parse("iFisus 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("iFis 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (etx)", () => {
		const samples = [
			"iFisus 1:1",
			"iFis 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (etx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (etx)", () => {
		assert.equal(p.parse("iFilibi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("iFil 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (etx)", () => {
		const samples = [
			"iFilibi 1:1",
			"iFil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (etx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (etx)", () => {
		assert.equal(p.parse("1 iTasɔlɔnika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. iTasɔlɔnika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1iTas 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (etx)", () => {
		const samples = [
			"1 iTasɔlɔnika 1:1",
			"1. iTasɔlɔnika 1:1",
			"1iTas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (etx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (etx)", () => {
		assert.equal(p.parse("2 iTasɔlɔnika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. iTasɔlɔnika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2iTas 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (etx)", () => {
		const samples = [
			"2 iTasɔlɔnika 1:1",
			"2. iTasɔlɔnika 1:1",
			"2iTas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (etx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (etx)", () => {
		assert.equal(p.parse("1 ɛTimɔti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. ɛTimɔti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1ɛTim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (etx)", () => {
		const samples = [
			"1 ɛTimɔti 1:1",
			"1. ɛTimɔti 1:1",
			"1ɛTim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (etx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (etx)", () => {
		assert.equal(p.parse("2 ɛTimɔti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. ɛTimɔti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2ɛTim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (etx)", () => {
		const samples = [
			"2 ɛTimɔti 1:1",
			"2. ɛTimɔti 1:1",
			"2ɛTim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (etx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (etx)", () => {
		assert.equal(p.parse("ɛTitus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("ɛTi 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (etx)", () => {
		const samples = [
			"ɛTitus 1:1",
			"ɛTi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (etx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (etx)", () => {
		assert.equal(p.parse("ɛFilimɔn 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ɛFil 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (etx)", () => {
		const samples = [
			"ɛFilimɔn 1:1",
			"ɛFil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (etx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (etx)", () => {
		assert.equal(p.parse("iBirani 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("iBir 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (etx)", () => {
		const samples = [
			"iBirani 1:1",
			"iBir 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (etx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (etx)", () => {
		assert.equal(p.parse("ɛYakub 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ɛYak 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (etx)", () => {
		const samples = [
			"ɛYakub 1:1",
			"ɛYak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (etx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (etx)", () => {
		assert.equal(p.parse("1 ɛBiturus 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. ɛBiturus 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1ɛBi 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (etx)", () => {
		const samples = [
			"1 ɛBiturus 1:1",
			"1. ɛBiturus 1:1",
			"1ɛBi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (etx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (etx)", () => {
		assert.equal(p.parse("2 ɛBiturus 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. ɛBiturus 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2ɛBi 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (etx)", () => {
		const samples = [
			"2 ɛBiturus 1:1",
			"2. ɛBiturus 1:1",
			"2ɛBi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (etx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (etx)", () => {
		assert.equal(p.parse("ɛYahuza 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("ɛYah 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (etx)", () => {
		const samples = [
			"ɛYahuza 1:1",
			"ɛYah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (etx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (etx)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1ɛYoh - 3 ɛYohana").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1ɛYoh – 3 ɛYohana").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1ɛYoh — 3 ɛYohana").osis(), "1John.1-3John.1");
	});
});
