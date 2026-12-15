import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/oym.js";

describe("Localized book Rev (oym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (oym)", () => {
		assert.equal(p.parse("Jesu jimoikatuawerà 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("J.Jim. 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (oym)", () => {
		const samples = [
			"Jesu jimoikatuawerà 1:1",
			"J.Jim. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (oym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (oym)", () => {
		assert.equal(p.parse("Mateusi 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat. 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (oym)", () => {
		const samples = [
			"Mateusi 1:1",
			"Mat. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (oym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (oym)", () => {
		assert.equal(p.parse("Mak. 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Maku 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (oym)", () => {
		const samples = [
			"Mak. 1:1",
			"Maku 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (oym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (oym)", () => {
		assert.equal(p.parse("Rukasi 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Ruk. 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (oym)", () => {
		const samples = [
			"Rukasi 1:1",
			"Ruk. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (oym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (oym)", () => {
		assert.equal(p.parse("1Juw. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Juwão 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Juwão 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (oym)", () => {
		const samples = [
			"1Juw. 1:1",
			"1 Juwão 1:1",
			"1. Juwão 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (oym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (oym)", () => {
		assert.equal(p.parse("2Juw. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Juwão 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Juwão 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (oym)", () => {
		const samples = [
			"2Juw. 1:1",
			"2 Juwão 1:1",
			"2. Juwão 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (oym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (oym)", () => {
		assert.equal(p.parse("3 Juwão 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Juw. 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (oym)", () => {
		const samples = [
			"3 Juwão 1:1",
			"3Juw. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (oym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (oym)", () => {
		assert.equal(p.parse("Juwão 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Juw. 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (oym)", () => {
		const samples = [
			"Juwão 1:1",
			"Juw. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (oym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (oym)", () => {
		assert.equal(p.parse("Jesu koty rewarà kõ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("J.K.R. 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (oym)", () => {
		const samples = [
			"Jesu koty rewarà kõ 1:1",
			"J.K.R. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (oym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (oym)", () => {
		assert.equal(p.parse("Rom. 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Romã 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (oym)", () => {
		const samples = [
			"Rom. 1:1",
			"Romã 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (oym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (oym)", () => {
		assert.equal(p.parse("1 Korĩtu 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korĩtu 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Kor. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (oym)", () => {
		const samples = [
			"1 Korĩtu 1:1",
			"1. Korĩtu 1:1",
			"1Kor. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (oym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (oym)", () => {
		assert.equal(p.parse("2 Korĩtu 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korĩtu 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Kor. 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (oym)", () => {
		const samples = [
			"2 Korĩtu 1:1",
			"2. Korĩtu 1:1",
			"2Kor. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (oym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (oym)", () => {
		assert.equal(p.parse("Korosu 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Krs. 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (oym)", () => {
		const samples = [
			"Korosu 1:1",
			"Krs. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (oym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (oym)", () => {
		assert.equal(p.parse("Karasia 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Kar. 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (oym)", () => {
		const samples = [
			"Karasia 1:1",
			"Kar. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (oym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (oym)", () => {
		assert.equal(p.parse("Epesu 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Eps. 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (oym)", () => {
		const samples = [
			"Epesu 1:1",
			"Eps. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (oym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (oym)", () => {
		assert.equal(p.parse("Piripu 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Prp. 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (oym)", () => {
		const samples = [
			"Piripu 1:1",
			"Prp. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (oym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (oym)", () => {
		assert.equal(p.parse("1 Tesaronika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesaronika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Tes. 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (oym)", () => {
		const samples = [
			"1 Tesaronika 1:1",
			"1. Tesaronika 1:1",
			"1Tes. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (oym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (oym)", () => {
		assert.equal(p.parse("2 Tesaronika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesaronika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Tes. 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (oym)", () => {
		const samples = [
			"2 Tesaronika 1:1",
			"2. Tesaronika 1:1",
			"2Tes. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (oym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (oym)", () => {
		assert.equal(p.parse("1 Timoteu 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoteu 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim. 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (oym)", () => {
		const samples = [
			"1 Timoteu 1:1",
			"1. Timoteu 1:1",
			"1Tim. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (oym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (oym)", () => {
		assert.equal(p.parse("2 Timoteu 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoteu 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim. 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (oym)", () => {
		const samples = [
			"2 Timoteu 1:1",
			"2. Timoteu 1:1",
			"2Tim. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (oym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (oym)", () => {
		assert.equal(p.parse("Tit. 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Titu 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (oym)", () => {
		const samples = [
			"Tit. 1:1",
			"Titu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (oym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (oym)", () => {
		assert.equal(p.parse("Piremõ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Prm. 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (oym)", () => {
		const samples = [
			"Piremõ 1:1",
			"Prm. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (oym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (oym)", () => {
		assert.equal(p.parse("Epereu 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Epr. 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (oym)", () => {
		const samples = [
			"Epereu 1:1",
			"Epr. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (oym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (oym)", () => {
		assert.equal(p.parse("Tiaku 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Tku. 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (oym)", () => {
		const samples = [
			"Tiaku 1:1",
			"Tku. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (oym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (oym)", () => {
		assert.equal(p.parse("1 Peturu 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Peturu 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pe. 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (oym)", () => {
		const samples = [
			"1 Peturu 1:1",
			"1. Peturu 1:1",
			"1Pe. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (oym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (oym)", () => {
		assert.equal(p.parse("2 Peturu 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Peturu 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pe. 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (oym)", () => {
		const samples = [
			"2 Peturu 1:1",
			"2. Peturu 1:1",
			"2Pe. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (oym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (oym)", () => {
		assert.equal(p.parse("Jut. 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Juta 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (oym)", () => {
		const samples = [
			"Jut. 1:1",
			"Juta 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (oym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (oym)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Juw. - 3 Juwão").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Juw. – 3 Juwão").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Juw. — 3 Juwão").osis(), "1John.1-3John.1");
	});
});
