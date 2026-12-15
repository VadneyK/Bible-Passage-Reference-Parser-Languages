import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/ndj.js";

describe("Localized book Rev (ndj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (ndj)", () => {
		assert.equal(p.parse("Ugubutulu 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ugl 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (ndj)", () => {
		const samples = [
			"Ugubutulu 1:1",
			"Ugl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (ndj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (ndj)", () => {
		assert.equal(p.parse("Mateyi 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (ndj)", () => {
		const samples = [
			"Mateyi 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (ndj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (ndj)", () => {
		assert.equal(p.parse("Maliku 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mlk 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (ndj)", () => {
		const samples = [
			"Maliku 1:1",
			"Mlk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (ndj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (ndj)", () => {
		assert.equal(p.parse("Lukasi 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (ndj)", () => {
		const samples = [
			"Lukasi 1:1",
			"Luk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (ndj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (ndj)", () => {
		assert.equal(p.parse("1 Yohani 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yhn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yohani 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yhn 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (ndj)", () => {
		const samples = [
			"1 Yohani 1:1",
			"1 Yhn 1:1",
			"1. Yohani 1:1",
			"1. Yhn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (ndj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (ndj)", () => {
		assert.equal(p.parse("2 Yohani 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yhn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yohani 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yhn 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (ndj)", () => {
		const samples = [
			"2 Yohani 1:1",
			"2 Yhn 1:1",
			"2. Yohani 1:1",
			"2. Yhn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (ndj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (ndj)", () => {
		assert.equal(p.parse("3 Yohani 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yhn 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yohani 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yhn 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (ndj)", () => {
		const samples = [
			"3 Yohani 1:1",
			"3 Yhn 1:1",
			"3. Yohani 1:1",
			"3. Yhn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (ndj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (ndj)", () => {
		assert.equal(p.parse("Yohani 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yhn 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (ndj)", () => {
		const samples = [
			"Yohani 1:1",
			"Yhn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (ndj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (ndj)", () => {
		assert.equal(p.parse("Figoli 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Fgl 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (ndj)", () => {
		const samples = [
			"Figoli 1:1",
			"Fgl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (ndj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (ndj)", () => {
		assert.equal(p.parse("VaLoma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Vlm 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (ndj)", () => {
		const samples = [
			"VaLoma 1:1",
			"Vlm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (ndj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (ndj)", () => {
		assert.equal(p.parse("1 Vakolindu 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Vkl 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Vakolindu 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Vkl 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (ndj)", () => {
		const samples = [
			"1 Vakolindu 1:1",
			"1 Vkl 1:1",
			"1. Vakolindu 1:1",
			"1. Vkl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (ndj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (ndj)", () => {
		assert.equal(p.parse("2 Vakolindu 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Vkl 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Vakolindu 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Vkl 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (ndj)", () => {
		const samples = [
			"2 Vakolindu 1:1",
			"2 Vkl 1:1",
			"2. Vakolindu 1:1",
			"2. Vkl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (ndj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (ndj)", () => {
		assert.equal(p.parse("Vakolusayi 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Vks 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (ndj)", () => {
		const samples = [
			"Vakolusayi 1:1",
			"Vks 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (ndj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (ndj)", () => {
		assert.equal(p.parse("Vagalatiya 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Vag 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (ndj)", () => {
		const samples = [
			"Vagalatiya 1:1",
			"Vag 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (ndj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (ndj)", () => {
		assert.equal(p.parse("Vaifesu 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Vfs 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (ndj)", () => {
		const samples = [
			"Vaifesu 1:1",
			"Vfs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (ndj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (ndj)", () => {
		assert.equal(p.parse("Vafilipi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Vfp 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (ndj)", () => {
		const samples = [
			"Vafilipi 1:1",
			"Vfp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (ndj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (ndj)", () => {
		assert.equal(p.parse("1 Vatesaloniki 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Vtk 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Vatesaloniki 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Vtk 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (ndj)", () => {
		const samples = [
			"1 Vatesaloniki 1:1",
			"1 Vtk 1:1",
			"1. Vatesaloniki 1:1",
			"1. Vtk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (ndj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (ndj)", () => {
		assert.equal(p.parse("2 Vatesaloniki 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Vtk 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Vatesaloniki 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Vtk 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (ndj)", () => {
		const samples = [
			"2 Vatesaloniki 1:1",
			"2 Vtk 1:1",
			"2. Vatesaloniki 1:1",
			"2. Vtk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (ndj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (ndj)", () => {
		assert.equal(p.parse("1 Timotewu 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tmt 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timotewu 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tmt 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (ndj)", () => {
		const samples = [
			"1 Timotewu 1:1",
			"1 Tmt 1:1",
			"1. Timotewu 1:1",
			"1. Tmt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (ndj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (ndj)", () => {
		assert.equal(p.parse("2 Timotewu 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tmt 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timotewu 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tmt 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (ndj)", () => {
		const samples = [
			"2 Timotewu 1:1",
			"2 Tmt 1:1",
			"2. Timotewu 1:1",
			"2. Tmt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (ndj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (ndj)", () => {
		assert.equal(p.parse("Titusi 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (ndj)", () => {
		const samples = [
			"Titusi 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (ndj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (ndj)", () => {
		assert.equal(p.parse("Filimoni 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Flm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (ndj)", () => {
		const samples = [
			"Filimoni 1:1",
			"Flm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (ndj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (ndj)", () => {
		assert.equal(p.parse("Vayibulaniya 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Vbl 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (ndj)", () => {
		const samples = [
			"Vayibulaniya 1:1",
			"Vbl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (ndj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (ndj)", () => {
		assert.equal(p.parse("Yakobi 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Ykb 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (ndj)", () => {
		const samples = [
			"Yakobi 1:1",
			"Ykb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (ndj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (ndj)", () => {
		assert.equal(p.parse("1 Petili 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Ptl 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Petili 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Ptl 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (ndj)", () => {
		const samples = [
			"1 Petili 1:1",
			"1 Ptl 1:1",
			"1. Petili 1:1",
			"1. Ptl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (ndj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (ndj)", () => {
		assert.equal(p.parse("2 Petili 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Ptl 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Petili 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Ptl 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (ndj)", () => {
		const samples = [
			"2 Petili 1:1",
			"2 Ptl 1:1",
			"2. Petili 1:1",
			"2. Ptl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (ndj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (ndj)", () => {
		assert.equal(p.parse("Yuda 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yud 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (ndj)", () => {
		const samples = [
			"Yuda 1:1",
			"Yud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (ndj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (ndj)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yohani - 3 Yohani").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yohani – 3 Yohani").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yohani — 3 Yohani").osis(), "1John.1-3John.1");
	});
});
