import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/mgv.js";

describe("Localized book Rev (mgv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (mgv)", () => {
		assert.equal(p.parse("Uyekulii 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Uyek 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (mgv)", () => {
		const samples = [
			"Uyekulii 1:1",
			"Uyek 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (mgv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (mgv)", () => {
		assert.equal(p.parse("Matei 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mate 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (mgv)", () => {
		const samples = [
			"Matei 1:1",
			"Mate 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (mgv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (mgv)", () => {
		assert.equal(p.parse("Maluko 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Malu 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (mgv)", () => {
		const samples = [
			"Maluko 1:1",
			"Malu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (mgv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (mgv)", () => {
		assert.equal(p.parse("Luka 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (mgv)", () => {
		const samples = [
			"Luka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (mgv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (mgv)", () => {
		assert.equal(p.parse("1 Yohana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yoha 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yohana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yoha 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (mgv)", () => {
		const samples = [
			"1 Yohana 1:1",
			"1 Yoha 1:1",
			"1. Yohana 1:1",
			"1. Yoha 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (mgv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (mgv)", () => {
		assert.equal(p.parse("2 Yohana 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yoha 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yohana 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yoha 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (mgv)", () => {
		const samples = [
			"2 Yohana 1:1",
			"2 Yoha 1:1",
			"2. Yohana 1:1",
			"2. Yoha 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (mgv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (mgv)", () => {
		assert.equal(p.parse("3 Yohana 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yoha 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yohana 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yoha 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (mgv)", () => {
		const samples = [
			"3 Yohana 1:1",
			"3 Yoha 1:1",
			"3. Yohana 1:1",
			"3. Yoha 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (mgv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (mgv)", () => {
		assert.equal(p.parse("Yohana 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yoha 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (mgv)", () => {
		const samples = [
			"Yohana 1:1",
			"Yoha 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (mgv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (mgv)", () => {
		assert.equal(p.parse("Mahengu 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Mahe 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (mgv)", () => {
		const samples = [
			"Mahengu 1:1",
			"Mahe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (mgv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (mgv)", () => {
		assert.equal(p.parse("Aloma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Alo 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (mgv)", () => {
		const samples = [
			"Aloma 1:1",
			"Alo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (mgv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (mgv)", () => {
		assert.equal(p.parse("1Akolintu 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Ako 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (mgv)", () => {
		const samples = [
			"1Akolintu 1:1",
			"1Ako 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (mgv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (mgv)", () => {
		assert.equal(p.parse("2 Akolintu 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Ako 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Akolintu 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Ako 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (mgv)", () => {
		const samples = [
			"2 Akolintu 1:1",
			"2 Ako 1:1",
			"2. Akolintu 1:1",
			"2. Ako 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (mgv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (mgv)", () => {
		assert.equal(p.parse("Akolosai 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("aKo 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (mgv)", () => {
		const samples = [
			"Akolosai 1:1",
			"aKo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (mgv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (mgv)", () => {
		assert.equal(p.parse("Agalatia 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("aGa 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (mgv)", () => {
		const samples = [
			"Agalatia 1:1",
			"aGa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (mgv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (mgv)", () => {
		assert.equal(p.parse("Aepesu 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Aepe 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (mgv)", () => {
		const samples = [
			"Aepesu 1:1",
			"Aepe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (mgv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (mgv)", () => {
		assert.equal(p.parse("Apilipi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Api 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (mgv)", () => {
		const samples = [
			"Apilipi 1:1",
			"Api 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (mgv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (mgv)", () => {
		assert.equal(p.parse("1 Atesaloniki 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Ate 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Atesaloniki 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Ate 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (mgv)", () => {
		const samples = [
			"1 Atesaloniki 1:1",
			"1 Ate 1:1",
			"1. Atesaloniki 1:1",
			"1. Ate 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (mgv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (mgv)", () => {
		assert.equal(p.parse("2 Atesaloniki 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Ate 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Atesaloniki 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Ate 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (mgv)", () => {
		const samples = [
			"2 Atesaloniki 1:1",
			"2 Ate 1:1",
			"2. Atesaloniki 1:1",
			"2. Ate 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (mgv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (mgv)", () => {
		assert.equal(p.parse("1 Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timo 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (mgv)", () => {
		const samples = [
			"1 Timoti 1:1",
			"1 Timo 1:1",
			"1. Timoti 1:1",
			"1. Timo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (mgv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (mgv)", () => {
		assert.equal(p.parse("2 Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timo 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (mgv)", () => {
		const samples = [
			"2 Timoti 1:1",
			"2 Timo 1:1",
			"2. Timoti 1:1",
			"2. Timo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (mgv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (mgv)", () => {
		assert.equal(p.parse("Titu 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (mgv)", () => {
		const samples = [
			"Titu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (mgv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (mgv)", () => {
		assert.equal(p.parse("Pilimini 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Pili 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (mgv)", () => {
		const samples = [
			"Pilimini 1:1",
			"Pili 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (mgv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (mgv)", () => {
		assert.equal(p.parse("Aebulania 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Aebu 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (mgv)", () => {
		const samples = [
			"Aebulania 1:1",
			"Aebu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (mgv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (mgv)", () => {
		assert.equal(p.parse("Yakobu 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yako 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (mgv)", () => {
		const samples = [
			"Yakobu 1:1",
			"Yako 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (mgv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (mgv)", () => {
		assert.equal(p.parse("1 Petili 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Peti 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Petili 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Peti 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (mgv)", () => {
		const samples = [
			"1 Petili 1:1",
			"1 Peti 1:1",
			"1. Petili 1:1",
			"1. Peti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (mgv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (mgv)", () => {
		assert.equal(p.parse("2 Petili 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Peti 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Petili 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Peti 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (mgv)", () => {
		const samples = [
			"2 Petili 1:1",
			"2 Peti 1:1",
			"2. Petili 1:1",
			"2. Peti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (mgv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (mgv)", () => {
		assert.equal(p.parse("Yuda 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (mgv)", () => {
		const samples = [
			"Yuda 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (mgv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (mgv)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yohana - 3 Yohana").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yohana – 3 Yohana").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yohana — 3 Yohana").osis(), "1John.1-3John.1");
	});
});
