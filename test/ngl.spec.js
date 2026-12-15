import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/ngl.js";

describe("Localized book Rev (ngl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (ngl)", () => {
		assert.equal(p.parse("Yawupulula 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Yaw 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (ngl)", () => {
		const samples = [
			"Yawupulula 1:1",
			"Yaw 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (ngl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (ngl)", () => {
		assert.equal(p.parse("Masalmo 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (ngl)", () => {
		const samples = [
			"Masalmo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (ngl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (ngl)", () => {
		assert.equal(p.parse("Mateyu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (ngl)", () => {
		const samples = [
			"Mateyu 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (ngl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (ngl)", () => {
		assert.equal(p.parse("Marku 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (ngl)", () => {
		const samples = [
			"Marku 1:1",
			"Mark 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (ngl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (ngl)", () => {
		assert.equal(p.parse("Luka 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (ngl)", () => {
		const samples = [
			"Luka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (ngl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (ngl)", () => {
		assert.equal(p.parse("1 Yohane 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yoh 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yohane 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yoh 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (ngl)", () => {
		const samples = [
			"1 Yohane 1:1",
			"1 Yoh 1:1",
			"1. Yohane 1:1",
			"1. Yoh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (ngl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (ngl)", () => {
		assert.equal(p.parse("2 Yohane 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yoh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yohane 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yoh 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (ngl)", () => {
		const samples = [
			"2 Yohane 1:1",
			"2 Yoh 1:1",
			"2. Yohane 1:1",
			"2. Yoh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (ngl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (ngl)", () => {
		assert.equal(p.parse("3 Yohane 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yoh 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yohane 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yoh 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (ngl)", () => {
		const samples = [
			"3 Yohane 1:1",
			"3 Yoh 1:1",
			"3. Yohane 1:1",
			"3. Yoh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (ngl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (ngl)", () => {
		assert.equal(p.parse("Yohane 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yoh 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (ngl)", () => {
		const samples = [
			"Yohane 1:1",
			"Yoh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (ngl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (ngl)", () => {
		assert.equal(p.parse("Saweriwa Tarummwa 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Saw 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (ngl)", () => {
		const samples = [
			"Saweriwa Tarummwa 1:1",
			"Saw 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (ngl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (ngl)", () => {
		assert.equal(p.parse("aRoma 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (ngl)", () => {
		const samples = [
			"aRoma 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (ngl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (ngl)", () => {
		assert.equal(p.parse("1 Akorinto 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Akorinto 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kor 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (ngl)", () => {
		const samples = [
			"1 Akorinto 1:1",
			"1 Kor 1:1",
			"1. Akorinto 1:1",
			"1. Kor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (ngl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (ngl)", () => {
		assert.equal(p.parse("2 Akorinto 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Akorinto 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kor 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (ngl)", () => {
		const samples = [
			"2 Akorinto 1:1",
			"2 Kor 1:1",
			"2. Akorinto 1:1",
			"2. Kor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (ngl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (ngl)", () => {
		assert.equal(p.parse("aKolose 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (ngl)", () => {
		const samples = [
			"aKolose 1:1",
			"Kol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (ngl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (ngl)", () => {
		assert.equal(p.parse("aGalitiya 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (ngl)", () => {
		const samples = [
			"aGalitiya 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (ngl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (ngl)", () => {
		assert.equal(p.parse("aEfeso 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efe 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (ngl)", () => {
		const samples = [
			"aEfeso 1:1",
			"Efe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (ngl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (ngl)", () => {
		assert.equal(p.parse("aFilipi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filip 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (ngl)", () => {
		const samples = [
			"aFilipi 1:1",
			"Filip 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (ngl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (ngl)", () => {
		assert.equal(p.parse("1 Atesalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Atesalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tes 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (ngl)", () => {
		const samples = [
			"1 Atesalonika 1:1",
			"1 Tes 1:1",
			"1. Atesalonika 1:1",
			"1. Tes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (ngl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (ngl)", () => {
		assert.equal(p.parse("2 Atesalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Atesalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tes 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (ngl)", () => {
		const samples = [
			"2 Atesalonika 1:1",
			"2 Tes 1:1",
			"2. Atesalonika 1:1",
			"2. Tes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (ngl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (ngl)", () => {
		assert.equal(p.parse("1 Timóteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timóteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (ngl)", () => {
		const samples = [
			"1 Timóteo 1:1",
			"1 Tim 1:1",
			"1. Timóteo 1:1",
			"1. Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (ngl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (ngl)", () => {
		assert.equal(p.parse("2 Timóteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timóteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (ngl)", () => {
		const samples = [
			"2 Timóteo 1:1",
			"2 Tim 1:1",
			"2. Timóteo 1:1",
			"2. Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (ngl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (ngl)", () => {
		assert.equal(p.parse("Tito 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (ngl)", () => {
		const samples = [
			"Tito 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (ngl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (ngl)", () => {
		assert.equal(p.parse("Filemon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filem 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (ngl)", () => {
		const samples = [
			"Filemon 1:1",
			"Filem 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (ngl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (ngl)", () => {
		assert.equal(p.parse("aHebri 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (ngl)", () => {
		const samples = [
			"aHebri 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (ngl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (ngl)", () => {
		assert.equal(p.parse("Yakobo 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yak 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (ngl)", () => {
		const samples = [
			"Yakobo 1:1",
			"Yak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (ngl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (ngl)", () => {
		assert.equal(p.parse("1 Petro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Petro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pet 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (ngl)", () => {
		const samples = [
			"1 Petro 1:1",
			"1 Pet 1:1",
			"1. Petro 1:1",
			"1. Pet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (ngl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (ngl)", () => {
		assert.equal(p.parse("2 Petro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Petro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pet 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (ngl)", () => {
		const samples = [
			"2 Petro 1:1",
			"2 Pet 1:1",
			"2. Petro 1:1",
			"2. Pet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (ngl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (ngl)", () => {
		assert.equal(p.parse("Yuda 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (ngl)", () => {
		const samples = [
			"Yuda 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (ngl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (ngl)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yohane - 3 Yohane").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yohane – 3 Yohane").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yohane — 3 Yohane").osis(), "1John.1-3John.1");
	});
});
