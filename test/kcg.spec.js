import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/kcg.js";

describe("Localized book Rev (kcg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (kcg)", () => {
		assert.equal(p.parse("Tyai Á̱zanson 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("TyÁ̱ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (kcg)", () => {
		const samples = [
			"Tyai Á̱zanson 1:1",
			"TyÁ̱ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (kcg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (kcg)", () => {
		assert.equal(p.parse("Matyu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (kcg)", () => {
		const samples = [
			"Matyu 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (kcg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (kcg)", () => {
		assert.equal(p.parse("Ma̱rkut 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Ma̱r 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (kcg)", () => {
		const samples = [
			"Ma̱rkut 1:1",
			"Ma̱r 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (kcg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (kcg)", () => {
		assert.equal(p.parse("Luka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (kcg)", () => {
		const samples = [
			"Luka 1:1",
			"Luk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (kcg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (kcg)", () => {
		assert.equal(p.parse("1Yon 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yoona 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yoona 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (kcg)", () => {
		const samples = [
			"1Yon 1:1",
			"1 Yoona 1:1",
			"1. Yoona 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (kcg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (kcg)", () => {
		assert.equal(p.parse("2Yon 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yoona 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yoona 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (kcg)", () => {
		const samples = [
			"2Yon 1:1",
			"2 Yoona 1:1",
			"2. Yoona 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (kcg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (kcg)", () => {
		assert.equal(p.parse("3 Yoona 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Yon 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (kcg)", () => {
		const samples = [
			"3 Yoona 1:1",
			"3Yon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (kcg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (kcg)", () => {
		assert.equal(p.parse("Yoona 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yon 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (kcg)", () => {
		const samples = [
			"Yoona 1:1",
			"Yon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (kcg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (kcg)", () => {
		assert.equal(p.parse("Nta̱m A̱yaata̱m 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Nta̱m 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (kcg)", () => {
		const samples = [
			"Nta̱m A̱yaata̱m 1:1",
			"Nta̱m 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (kcg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (kcg)", () => {
		assert.equal(p.parse("A̱romawa 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (kcg)", () => {
		const samples = [
			"A̱romawa 1:1",
			"Rom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (kcg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (kcg)", () => {
		assert.equal(p.parse("1 A̱korontiyawa 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. A̱korontiyawa 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1A̱ko 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (kcg)", () => {
		const samples = [
			"1 A̱korontiyawa 1:1",
			"1. A̱korontiyawa 1:1",
			"1A̱ko 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (kcg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (kcg)", () => {
		assert.equal(p.parse("2 A̱korontiyawa 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. A̱korontiyawa 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2A̱ko 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (kcg)", () => {
		const samples = [
			"2 A̱korontiyawa 1:1",
			"2. A̱korontiyawa 1:1",
			"2A̱ko 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (kcg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (kcg)", () => {
		assert.equal(p.parse("A̱kolosiyawa 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("A̱kl 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (kcg)", () => {
		const samples = [
			"A̱kolosiyawa 1:1",
			"A̱kl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (kcg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (kcg)", () => {
		assert.equal(p.parse("A̱ga̱la̱tiyawa 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Ga̱l 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (kcg)", () => {
		const samples = [
			"A̱ga̱la̱tiyawa 1:1",
			"Ga̱l 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (kcg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (kcg)", () => {
		assert.equal(p.parse("A̱fisawa 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("A̱fi 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (kcg)", () => {
		const samples = [
			"A̱fisawa 1:1",
			"A̱fi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (kcg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (kcg)", () => {
		assert.equal(p.parse("A̱filibiyawa 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fil 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (kcg)", () => {
		const samples = [
			"A̱filibiyawa 1:1",
			"Fil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (kcg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (kcg)", () => {
		assert.equal(p.parse("1 A̱ta̱solonikawa 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. A̱ta̱solonikawa 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Ta̱s 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (kcg)", () => {
		const samples = [
			"1 A̱ta̱solonikawa 1:1",
			"1. A̱ta̱solonikawa 1:1",
			"1Ta̱s 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (kcg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (kcg)", () => {
		assert.equal(p.parse("2 A̱ta̱solonikawa 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. A̱ta̱solonikawa 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Ta̱s 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (kcg)", () => {
		const samples = [
			"2 A̱ta̱solonikawa 1:1",
			"2. A̱ta̱solonikawa 1:1",
			"2Ta̱s 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (kcg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (kcg)", () => {
		assert.equal(p.parse("1 Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (kcg)", () => {
		const samples = [
			"1 Timoti 1:1",
			"1. Timoti 1:1",
			"1Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (kcg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (kcg)", () => {
		assert.equal(p.parse("2 Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (kcg)", () => {
		const samples = [
			"2 Timoti 1:1",
			"2. Timoti 1:1",
			"2Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (kcg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (kcg)", () => {
		assert.equal(p.parse("Titut 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (kcg)", () => {
		const samples = [
			"Titut 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (kcg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (kcg)", () => {
		assert.equal(p.parse("Filimon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Flm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (kcg)", () => {
		const samples = [
			"Filimon 1:1",
			"Flm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (kcg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (kcg)", () => {
		assert.equal(p.parse("Ibriniyawa 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ibr 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (kcg)", () => {
		const samples = [
			"Ibriniyawa 1:1",
			"Ibr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (kcg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (kcg)", () => {
		assert.equal(p.parse("Yakubu 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yak 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (kcg)", () => {
		const samples = [
			"Yakubu 1:1",
			"Yak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (kcg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (kcg)", () => {
		assert.equal(p.parse("1 Bitut 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Bitut 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Bit 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (kcg)", () => {
		const samples = [
			"1 Bitut 1:1",
			"1. Bitut 1:1",
			"1Bit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (kcg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (kcg)", () => {
		assert.equal(p.parse("2 Bitut 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Bitut 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Bit 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (kcg)", () => {
		const samples = [
			"2 Bitut 1:1",
			"2. Bitut 1:1",
			"2Bit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (kcg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (kcg)", () => {
		assert.equal(p.parse("Yahuda 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yah 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (kcg)", () => {
		const samples = [
			"Yahuda 1:1",
			"Yah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (kcg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (kcg)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yon - 3 Yoona").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yon – 3 Yoona").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yon — 3 Yoona").osis(), "1John.1-3John.1");
	});
});
