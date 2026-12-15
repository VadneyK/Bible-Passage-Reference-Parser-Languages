import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/lyn.js";

describe("Localized book Rev (lyn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (lyn)", () => {
		assert.equal(p.parse("Sinulo 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Sin 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (lyn)", () => {
		const samples = [
			"Sinulo 1:1",
			"Sin 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (lyn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (lyn)", () => {
		assert.equal(p.parse("Mateu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (lyn)", () => {
		const samples = [
			"Mateu 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (lyn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (lyn)", () => {
		assert.equal(p.parse("Maleka 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (lyn)", () => {
		const samples = [
			"Maleka 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (lyn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (lyn)", () => {
		assert.equal(p.parse("Luka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (lyn)", () => {
		const samples = [
			"Luka 1:1",
			"Lk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (lyn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (lyn)", () => {
		assert.equal(p.parse("1 Jowani 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Jwn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jowani 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jwn 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (lyn)", () => {
		const samples = [
			"1 Jowani 1:1",
			"1 Jwn 1:1",
			"1. Jowani 1:1",
			"1. Jwn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (lyn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (lyn)", () => {
		assert.equal(p.parse("2 Jowani 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Jwn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jowani 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jwn 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (lyn)", () => {
		const samples = [
			"2 Jowani 1:1",
			"2 Jwn 1:1",
			"2. Jowani 1:1",
			"2. Jwn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (lyn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (lyn)", () => {
		assert.equal(p.parse("3 Jowani 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Jwn 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Jowani 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Jwn 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (lyn)", () => {
		const samples = [
			"3 Jowani 1:1",
			"3 Jwn 1:1",
			"3. Jowani 1:1",
			"3. Jwn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (lyn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (lyn)", () => {
		assert.equal(p.parse("Jowani 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jwn 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (lyn)", () => {
		const samples = [
			"Jowani 1:1",
			"Jwn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (lyn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (lyn)", () => {
		assert.equal(p.parse("Tikezo 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Tik 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (lyn)", () => {
		const samples = [
			"Tikezo 1:1",
			"Tik 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (lyn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (lyn)", () => {
		assert.equal(p.parse("Maloma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Mlm 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (lyn)", () => {
		const samples = [
			"Maloma 1:1",
			"Mlm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (lyn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (lyn)", () => {
		assert.equal(p.parse("1 Makolinte 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Mak 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Makolinte 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Mak 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (lyn)", () => {
		const samples = [
			"1 Makolinte 1:1",
			"1 Mak 1:1",
			"1. Makolinte 1:1",
			"1. Mak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (lyn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (lyn)", () => {
		assert.equal(p.parse("2 Makolinte 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Co 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Makolinte 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Co 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (lyn)", () => {
		const samples = [
			"2 Makolinte 1:1",
			"2 Co 1:1",
			"2. Makolinte 1:1",
			"2. Co 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (lyn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (lyn)", () => {
		assert.equal(p.parse("Makolose 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Makol 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (lyn)", () => {
		const samples = [
			"Makolose 1:1",
			"Makol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (lyn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (lyn)", () => {
		assert.equal(p.parse("Magalata 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (lyn)", () => {
		const samples = [
			"Magalata 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (lyn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (lyn)", () => {
		assert.equal(p.parse("Maefese 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efe 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (lyn)", () => {
		const samples = [
			"Maefese 1:1",
			"Efe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (lyn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (lyn)", () => {
		assert.equal(p.parse("Mafilipi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Mafil 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (lyn)", () => {
		const samples = [
			"Mafilipi 1:1",
			"Mafil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (lyn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (lyn)", () => {
		assert.equal(p.parse("1 Mateselonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Mate 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Mateselonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Mate 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (lyn)", () => {
		const samples = [
			"1 Mateselonika 1:1",
			"1 Mate 1:1",
			"1. Mateselonika 1:1",
			"1. Mate 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (lyn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (lyn)", () => {
		assert.equal(p.parse("2 Mateselonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Mate 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Mateselonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Mate 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (lyn)", () => {
		const samples = [
			"2 Mateselonika 1:1",
			"2 Mate 1:1",
			"2. Mateselonika 1:1",
			"2. Mate 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (lyn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (lyn)", () => {
		assert.equal(p.parse("1 Timoteya 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tmy 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoteya 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tmy 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (lyn)", () => {
		const samples = [
			"1 Timoteya 1:1",
			"1 Tmy 1:1",
			"1. Timoteya 1:1",
			"1. Tmy 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (lyn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (lyn)", () => {
		assert.equal(p.parse("2 Timoteya 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tmy 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoteya 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tmy 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (lyn)", () => {
		const samples = [
			"2 Timoteya 1:1",
			"2 Tmy 1:1",
			"2. Timoteya 1:1",
			"2. Tmy 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (lyn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (lyn)", () => {
		assert.equal(p.parse("Tite 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (lyn)", () => {
		const samples = [
			"Tite 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (lyn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (lyn)", () => {
		assert.equal(p.parse("Filimoni 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Lim 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (lyn)", () => {
		const samples = [
			"Filimoni 1:1",
			"Lim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (lyn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (lyn)", () => {
		assert.equal(p.parse("Mahebelu 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Mh 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (lyn)", () => {
		const samples = [
			"Mahebelu 1:1",
			"Mh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (lyn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (lyn)", () => {
		assert.equal(p.parse("Jakobo 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jak 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (lyn)", () => {
		const samples = [
			"Jakobo 1:1",
			"Jak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (lyn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (lyn)", () => {
		assert.equal(p.parse("1 Pitolosi 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pitolosi 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pit 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (lyn)", () => {
		const samples = [
			"1 Pitolosi 1:1",
			"1. Pitolosi 1:1",
			"1Pit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (lyn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (lyn)", () => {
		assert.equal(p.parse("2 Pitolosi 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pit 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pitolosi 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pit 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (lyn)", () => {
		const samples = [
			"2 Pitolosi 1:1",
			"2 Pit 1:1",
			"2. Pitolosi 1:1",
			"2. Pit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (lyn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (lyn)", () => {
		assert.equal(p.parse("Juda 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jud 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (lyn)", () => {
		const samples = [
			"Juda 1:1",
			"Jud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (lyn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (lyn)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jowani - 3 Jowani").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jowani – 3 Jowani").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jowani — 3 Jowani").osis(), "1John.1-3John.1");
	});
});
