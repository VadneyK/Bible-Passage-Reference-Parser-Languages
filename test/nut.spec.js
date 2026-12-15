import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/nut.js";

describe("Localized book Rev (nut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (nut)", () => {
		assert.equal(p.parse("Khảy Ọc 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Khảy 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (nut)", () => {
		const samples = [
			"Khảy Ọc 1:1",
			"Khảy 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (nut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (nut)", () => {
		assert.equal(p.parse("Ma-thi-ơ 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (nut)", () => {
		const samples = [
			"Ma-thi-ơ 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (nut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (nut)", () => {
		assert.equal(p.parse("Mahc 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (nut)", () => {
		const samples = [
			"Mahc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (nut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (nut)", () => {
		assert.equal(p.parse("Lu-ca 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lu 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (nut)", () => {
		const samples = [
			"Lu-ca 1:1",
			"Lu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (nut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (nut)", () => {
		assert.equal(p.parse("I Dahng 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Dahng 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (nut)", () => {
		const samples = [
			"I Dahng 1:1",
			"I. Dahng 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (nut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (nut)", () => {
		assert.equal(p.parse("II Dahng 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Dahng 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (nut)", () => {
		const samples = [
			"II Dahng 1:1",
			"II. Dahng 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (nut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (nut)", () => {
		assert.equal(p.parse("III Dahng 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III. Dahng 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (nut)", () => {
		const samples = [
			"III Dahng 1:1",
			"III. Dahng 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (nut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (nut)", () => {
		assert.equal(p.parse("Dahng 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (nut)", () => {
		const samples = [
			"Dahng 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (nut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (nut)", () => {
		assert.equal(p.parse("Cóhng Vệc 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (nut)", () => {
		const samples = [
			"Cóhng Vệc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (nut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (nut)", () => {
		assert.equal(p.parse("Lô-ma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Lô 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (nut)", () => {
		const samples = [
			"Lô-ma 1:1",
			"Lô 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (nut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (nut)", () => {
		assert.equal(p.parse("I Cô-lihng-tô 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Cô 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Cô-lihng-tô 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Cô 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (nut)", () => {
		const samples = [
			"I Cô-lihng-tô 1:1",
			"I Cô 1:1",
			"I. Cô-lihng-tô 1:1",
			"I. Cô 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (nut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (nut)", () => {
		assert.equal(p.parse("II Cô-lihng-tô 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Cô 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Cô-lihng-tô 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Cô 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (nut)", () => {
		const samples = [
			"II Cô-lihng-tô 1:1",
			"II Cô 1:1",
			"II. Cô-lihng-tô 1:1",
			"II. Cô 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (nut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (nut)", () => {
		assert.equal(p.parse("Cô-lô-sê 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Côl 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (nut)", () => {
		const samples = [
			"Cô-lô-sê 1:1",
			"Côl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (nut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (nut)", () => {
		assert.equal(p.parse("Ca-la-ti 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Ca 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (nut)", () => {
		const samples = [
			"Ca-la-ti 1:1",
			"Ca 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (nut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (nut)", () => {
		assert.equal(p.parse("Ê-fê-sô 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Êfê 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (nut)", () => {
		const samples = [
			"Ê-fê-sô 1:1",
			"Êfê 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (nut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (nut)", () => {
		assert.equal(p.parse("Fi-líhp 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fil 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (nut)", () => {
		const samples = [
			"Fi-líhp 1:1",
			"Fil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (nut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (nut)", () => {
		assert.equal(p.parse("I Tê-sa-lô-ni-ca 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Tê 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Tê-sa-lô-ni-ca 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Tê 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (nut)", () => {
		const samples = [
			"I Tê-sa-lô-ni-ca 1:1",
			"I Tê 1:1",
			"I. Tê-sa-lô-ni-ca 1:1",
			"I. Tê 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (nut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (nut)", () => {
		assert.equal(p.parse("II Tê-sa-lô-ni-ca 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Tê 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Tê-sa-lô-ni-ca 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Tê 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (nut)", () => {
		const samples = [
			"II Tê-sa-lô-ni-ca 1:1",
			"II Tê 1:1",
			"II. Tê-sa-lô-ni-ca 1:1",
			"II. Tê 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (nut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (nut)", () => {
		assert.equal(p.parse("I Ti-mô-thê 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Ti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Ti-mô-thê 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Ti 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (nut)", () => {
		const samples = [
			"I Ti-mô-thê 1:1",
			"I Ti 1:1",
			"I. Ti-mô-thê 1:1",
			"I. Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (nut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (nut)", () => {
		assert.equal(p.parse("II Ti-mô-thê 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Ti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Ti-mô-thê 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Ti 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (nut)", () => {
		const samples = [
			"II Ti-mô-thê 1:1",
			"II Ti 1:1",
			"II. Ti-mô-thê 1:1",
			"II. Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (nut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (nut)", () => {
		assert.equal(p.parse("Tíht 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (nut)", () => {
		const samples = [
			"Tíht 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (nut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (nut)", () => {
		assert.equal(p.parse("Fi-lê-môn 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Film 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (nut)", () => {
		const samples = [
			"Fi-lê-môn 1:1",
			"Film 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (nut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (nut)", () => {
		assert.equal(p.parse("Hê-bơ-lơ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hê 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (nut)", () => {
		const samples = [
			"Hê-bơ-lơ 1:1",
			"Hê 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (nut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (nut)", () => {
		assert.equal(p.parse("Da-cơ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Da 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (nut)", () => {
		const samples = [
			"Da-cơ 1:1",
			"Da 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (nut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (nut)", () => {
		assert.equal(p.parse("I Fi-e-lơ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Fi 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Fi-e-lơ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Fi 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (nut)", () => {
		const samples = [
			"I Fi-e-lơ 1:1",
			"I Fi 1:1",
			"I. Fi-e-lơ 1:1",
			"I. Fi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (nut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (nut)", () => {
		assert.equal(p.parse("II Fi-e-lơ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Fi 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Fi-e-lơ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Fi 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (nut)", () => {
		const samples = [
			"II Fi-e-lơ 1:1",
			"II Fi 1:1",
			"II. Fi-e-lơ 1:1",
			"II. Fi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (nut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (nut)", () => {
		assert.equal(p.parse("Du-đe 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Du 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (nut)", () => {
		const samples = [
			"Du-đe 1:1",
			"Du 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (nut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (nut)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("I Dahng - III Dahng").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("I Dahng – III Dahng").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("I Dahng — III Dahng").osis(), "1John.1-3John.1");
	});
});
