import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/mtq.js";

describe("Localized book Rev (mtq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (mtq)", () => {
		assert.equal(p.parse("Khái Huyền 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Khn 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (mtq)", () => {
		const samples = [
			"Khái Huyền 1:1",
			"Khn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (mtq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (mtq)", () => {
		assert.equal(p.parse("Ma-thi-ơ 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (mtq)", () => {
		const samples = [
			"Ma-thi-ơ 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (mtq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (mtq)", () => {
		assert.equal(p.parse("Mác 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (mtq)", () => {
		const samples = [
			"Mác 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (mtq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (mtq)", () => {
		assert.equal(p.parse("Lu-ca 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lca 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (mtq)", () => {
		const samples = [
			"Lu-ca 1:1",
			"Lca 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (mtq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (mtq)", () => {
		assert.equal(p.parse("1Gig 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Giăng 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Giăng 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (mtq)", () => {
		const samples = [
			"1Gig 1:1",
			"1 Giăng 1:1",
			"1. Giăng 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (mtq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (mtq)", () => {
		assert.equal(p.parse("2Gig 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Giăng 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Giăng 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (mtq)", () => {
		const samples = [
			"2Gig 1:1",
			"2 Giăng 1:1",
			"2. Giăng 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (mtq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (mtq)", () => {
		assert.equal(p.parse("3 Giăng 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Gig 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (mtq)", () => {
		const samples = [
			"3 Giăng 1:1",
			"3Gig 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (mtq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (mtq)", () => {
		assert.equal(p.parse("Giăng 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Gig 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (mtq)", () => {
		const samples = [
			"Giăng 1:1",
			"Gig 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (mtq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (mtq)", () => {
		assert.equal(p.parse("Tàn Wiêc 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Wiê 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (mtq)", () => {
		const samples = [
			"Tàn Wiêc 1:1",
			"Wiê 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (mtq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (mtq)", () => {
		assert.equal(p.parse("Đô-ma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Đô 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (mtq)", () => {
		const samples = [
			"Đô-ma 1:1",
			"Đô 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (mtq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (mtq)", () => {
		assert.equal(p.parse("1 Cô-đinh-tô 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Cô-đinh-tô 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Cô 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (mtq)", () => {
		const samples = [
			"1 Cô-đinh-tô 1:1",
			"1. Cô-đinh-tô 1:1",
			"1Cô 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (mtq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (mtq)", () => {
		assert.equal(p.parse("2 Cô-đinh-tô 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Cô-đinh-tô 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Cô 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (mtq)", () => {
		const samples = [
			"2 Cô-đinh-tô 1:1",
			"2. Cô-đinh-tô 1:1",
			"2Cô 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (mtq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (mtq)", () => {
		assert.equal(p.parse("Cô-lô-xe 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Côl 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (mtq)", () => {
		const samples = [
			"Cô-lô-xe 1:1",
			"Côl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (mtq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (mtq)", () => {
		assert.equal(p.parse("Ga-la-ti 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (mtq)", () => {
		const samples = [
			"Ga-la-ti 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (mtq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (mtq)", () => {
		assert.equal(p.parse("Ê-phê-xô 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Êph 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (mtq)", () => {
		const samples = [
			"Ê-phê-xô 1:1",
			"Êph 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (mtq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (mtq)", () => {
		assert.equal(p.parse("Phi-líp-pi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Php 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (mtq)", () => {
		const samples = [
			"Phi-líp-pi 1:1",
			"Php 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (mtq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (mtq)", () => {
		assert.equal(p.parse("1 Tê-xa-lô-ni-ca 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tê-xa-lô-ni-ca 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Tê 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (mtq)", () => {
		const samples = [
			"1 Tê-xa-lô-ni-ca 1:1",
			"1. Tê-xa-lô-ni-ca 1:1",
			"1Tê 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (mtq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (mtq)", () => {
		assert.equal(p.parse("2 Tê-xa-lô-ni-ca 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tê-xa-lô-ni-ca 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Tê 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (mtq)", () => {
		const samples = [
			"2 Tê-xa-lô-ni-ca 1:1",
			"2. Tê-xa-lô-ni-ca 1:1",
			"2Tê 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (mtq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (mtq)", () => {
		assert.equal(p.parse("1 Ti-mô-thê 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Ti-mô-thê 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Ti 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (mtq)", () => {
		const samples = [
			"1 Ti-mô-thê 1:1",
			"1. Ti-mô-thê 1:1",
			"1Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (mtq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (mtq)", () => {
		assert.equal(p.parse("2 Ti-mô-thê 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Ti-mô-thê 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Ti 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (mtq)", () => {
		const samples = [
			"2 Ti-mô-thê 1:1",
			"2. Ti-mô-thê 1:1",
			"2Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (mtq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (mtq)", () => {
		assert.equal(p.parse("Ti-tốt 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (mtq)", () => {
		const samples = [
			"Ti-tốt 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (mtq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (mtq)", () => {
		assert.equal(p.parse("Phi-lê-môn 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Phm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (mtq)", () => {
		const samples = [
			"Phi-lê-môn 1:1",
			"Phm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (mtq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (mtq)", () => {
		assert.equal(p.parse("Hê-bơ-đơ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hêb 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (mtq)", () => {
		const samples = [
			"Hê-bơ-đơ 1:1",
			"Hêb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (mtq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (mtq)", () => {
		assert.equal(p.parse("Gia-cơ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Gia 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (mtq)", () => {
		const samples = [
			"Gia-cơ 1:1",
			"Gia 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (mtq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (mtq)", () => {
		assert.equal(p.parse("1 Phi-e-đơ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Phi-e-đơ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Phi 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (mtq)", () => {
		const samples = [
			"1 Phi-e-đơ 1:1",
			"1. Phi-e-đơ 1:1",
			"1Phi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (mtq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (mtq)", () => {
		assert.equal(p.parse("2 Phi-e-đơ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Phi-e-đơ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Phi 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (mtq)", () => {
		const samples = [
			"2 Phi-e-đơ 1:1",
			"2. Phi-e-đơ 1:1",
			"2Phi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (mtq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (mtq)", () => {
		assert.equal(p.parse("Giu-đe 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Giđ 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (mtq)", () => {
		const samples = [
			"Giu-đe 1:1",
			"Giđ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (mtq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (mtq)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Gig - 3 Giăng").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Gig – 3 Giăng").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Gig — 3 Giăng").osis(), "1John.1-3John.1");
	});
});
