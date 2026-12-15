import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/kya.js";

describe("Localized book Rev (kya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (kya)", () => {
		assert.equal(p.parse("Obhusomboorerwa 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (kya)", () => {
		const samples = [
			"Obhusomboorerwa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (kya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (kya)", () => {
		assert.equal(p.parse("Mataayo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (kya)", () => {
		const samples = [
			"Mataayo 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (kya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (kya)", () => {
		assert.equal(p.parse("Maariko 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mrk 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (kya)", () => {
		const samples = [
			"Maariko 1:1",
			"Mrk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (kya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (kya)", () => {
		assert.equal(p.parse("Ruuka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Ruk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (kya)", () => {
		const samples = [
			"Ruuka 1:1",
			"Ruk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (kya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (kya)", () => {
		assert.equal(p.parse("1 Yowana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yowana 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (kya)", () => {
		const samples = [
			"1 Yowana 1:1",
			"1. Yowana 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (kya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (kya)", () => {
		assert.equal(p.parse("2 Yowana 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yowana 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (kya)", () => {
		const samples = [
			"2 Yowana 1:1",
			"2. Yowana 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (kya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (kya)", () => {
		assert.equal(p.parse("3 Yowana 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yowana 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (kya)", () => {
		const samples = [
			"3 Yowana 1:1",
			"3. Yowana 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (kya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (kya)", () => {
		assert.equal(p.parse("Yowana 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yow 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (kya)", () => {
		const samples = [
			"Yowana 1:1",
			"Yow 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (kya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (kya)", () => {
		assert.equal(p.parse("Ebhikorwa bhya Abhatumwa 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Ebhikorwa 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (kya)", () => {
		const samples = [
			"Ebhikorwa bhya Abhatumwa 1:1",
			"Ebhikorwa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (kya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (kya)", () => {
		assert.equal(p.parse("Abharuumi 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (kya)", () => {
		const samples = [
			"Abharuumi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (kya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (kya)", () => {
		assert.equal(p.parse("1 Abhakorinto 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Abhakorinto 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (kya)", () => {
		const samples = [
			"1 Abhakorinto 1:1",
			"1. Abhakorinto 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (kya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (kya)", () => {
		assert.equal(p.parse("2 Abhakorinto 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Abhakorinto 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (kya)", () => {
		const samples = [
			"2 Abhakorinto 1:1",
			"2. Abhakorinto 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (kya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (kya)", () => {
		assert.equal(p.parse("Abhakorosaayi 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (kya)", () => {
		const samples = [
			"Abhakorosaayi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (kya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (kya)", () => {
		assert.equal(p.parse("Abhagaraatiya 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (kya)", () => {
		const samples = [
			"Abhagaraatiya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (kya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (kya)", () => {
		assert.equal(p.parse("Abhaefeso 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (kya)", () => {
		const samples = [
			"Abhaefeso 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (kya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (kya)", () => {
		assert.equal(p.parse("Abhafiripi 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (kya)", () => {
		const samples = [
			"Abhafiripi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (kya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (kya)", () => {
		assert.equal(p.parse("1 Abhateesaroonike 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Abhateesaroonike 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (kya)", () => {
		const samples = [
			"1 Abhateesaroonike 1:1",
			"1. Abhateesaroonike 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (kya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (kya)", () => {
		assert.equal(p.parse("2 Abhateesaroonike 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Abhateesaroonike 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (kya)", () => {
		const samples = [
			"2 Abhateesaroonike 1:1",
			"2. Abhateesaroonike 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (kya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (kya)", () => {
		assert.equal(p.parse("1 Timoteeyo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoteeyo 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (kya)", () => {
		const samples = [
			"1 Timoteeyo 1:1",
			"1. Timoteeyo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (kya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (kya)", () => {
		assert.equal(p.parse("2 Timoteeyo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoteeyo 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (kya)", () => {
		const samples = [
			"2 Timoteeyo 1:1",
			"2. Timoteeyo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (kya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (kya)", () => {
		assert.equal(p.parse("Tiito 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (kya)", () => {
		const samples = [
			"Tiito 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (kya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (kya)", () => {
		assert.equal(p.parse("Firimooni 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (kya)", () => {
		const samples = [
			"Firimooni 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (kya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (kya)", () => {
		assert.equal(p.parse("Abhaebhuraaniya 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (kya)", () => {
		const samples = [
			"Abhaebhuraaniya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (kya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (kya)", () => {
		assert.equal(p.parse("Yakobho 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (kya)", () => {
		const samples = [
			"Yakobho 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (kya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (kya)", () => {
		assert.equal(p.parse("1 Peetero 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Peetero 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (kya)", () => {
		const samples = [
			"1 Peetero 1:1",
			"1. Peetero 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (kya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (kya)", () => {
		assert.equal(p.parse("2 Peetero 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Peetero 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (kya)", () => {
		const samples = [
			"2 Peetero 1:1",
			"2. Peetero 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (kya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (kya)", () => {
		assert.equal(p.parse("Yuuda 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (kya)", () => {
		const samples = [
			"Yuuda 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (kya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (kya)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yowana - 3 Yowana").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yowana – 3 Yowana").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yowana — 3 Yowana").osis(), "1John.1-3John.1");
	});
});
