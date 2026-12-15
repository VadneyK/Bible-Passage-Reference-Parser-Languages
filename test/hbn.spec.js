import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/hbn.js";

describe("Localized book Rev (hbn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (hbn)", () => {
		assert.equal(p.parse("Ruuya 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (hbn)", () => {
		const samples = [
			"Ruuya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (hbn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (hbn)", () => {
		assert.equal(p.parse("Matta 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (hbn)", () => {
		const samples = [
			"Matta 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (hbn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (hbn)", () => {
		assert.equal(p.parse("Margus 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Marg 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (hbn)", () => {
		const samples = [
			"Margus 1:1",
			"Marg 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (hbn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (hbn)", () => {
		assert.equal(p.parse("Luuga 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (hbn)", () => {
		const samples = [
			"Luuga 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (hbn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (hbn)", () => {
		assert.equal(p.parse("1 Yuuẖanna 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yuuẖ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yuuẖanna 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yuuẖ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (hbn)", () => {
		const samples = [
			"1 Yuuẖanna 1:1",
			"1 Yuuẖ 1:1",
			"1. Yuuẖanna 1:1",
			"1. Yuuẖ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (hbn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (hbn)", () => {
		assert.equal(p.parse("2 Yuuẖanna 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yuuẖ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yuuẖanna 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yuuẖ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (hbn)", () => {
		const samples = [
			"2 Yuuẖanna 1:1",
			"2 Yuuẖ 1:1",
			"2. Yuuẖanna 1:1",
			"2. Yuuẖ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (hbn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (hbn)", () => {
		assert.equal(p.parse("3 Yuuẖanna 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yuuẖ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yuuẖanna 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yuuẖ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (hbn)", () => {
		const samples = [
			"3 Yuuẖanna 1:1",
			"3 Yuuẖ 1:1",
			"3. Yuuẖanna 1:1",
			"3. Yuuẖ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (hbn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (hbn)", () => {
		assert.equal(p.parse("Yuuẖanna 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yuuẖ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (hbn)", () => {
		const samples = [
			"Yuuẖanna 1:1",
			"Yuuẖ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (hbn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (hbn)", () => {
		assert.equal(p.parse("Aⲁmaal Ar Rusul 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Aⲁm 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (hbn)", () => {
		const samples = [
			"Aⲁmaal Ar Rusul 1:1",
			"Aⲁm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (hbn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (hbn)", () => {
		assert.equal(p.parse("Ruumiya 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Ruum 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (hbn)", () => {
		const samples = [
			"Ruumiya 1:1",
			"Ruum 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (hbn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (hbn)", () => {
		assert.equal(p.parse("1 Kuur 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kuur 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Kuurinthuus 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (hbn)", () => {
		const samples = [
			"1 Kuur 1:1",
			"1. Kuur 1:1",
			"I Kuurinthuus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (hbn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (hbn)", () => {
		assert.equal(p.parse("2 Kuurinthuus 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kuur 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kuurinthuus 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kuur 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (hbn)", () => {
		const samples = [
			"2 Kuurinthuus 1:1",
			"2 Kuur 1:1",
			"2. Kuurinthuus 1:1",
			"2. Kuur 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (hbn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (hbn)", () => {
		assert.equal(p.parse("Kuuluussi 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kuul 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (hbn)", () => {
		const samples = [
			"Kuuluussi 1:1",
			"Kuul 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (hbn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (hbn)", () => {
		assert.equal(p.parse("Qalaaṯiiya 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Qal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (hbn)", () => {
		const samples = [
			"Qalaaṯiiya 1:1",
			"Qal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (hbn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (hbn)", () => {
		assert.equal(p.parse("Afasus 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Afas 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (hbn)", () => {
		const samples = [
			"Afasus 1:1",
			"Afas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (hbn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (hbn)", () => {
		assert.equal(p.parse("Fiilibbi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fiilib 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (hbn)", () => {
		const samples = [
			"Fiilibbi 1:1",
			"Fiilib 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (hbn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (hbn)", () => {
		assert.equal(p.parse("1 Tasaaluuniika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tas 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tasaaluuniika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tas 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (hbn)", () => {
		const samples = [
			"1 Tasaaluuniika 1:1",
			"1 Tas 1:1",
			"1. Tasaaluuniika 1:1",
			"1. Tas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (hbn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (hbn)", () => {
		assert.equal(p.parse("2 Tasaaluuniika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tas 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tasaaluuniika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tas 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (hbn)", () => {
		const samples = [
			"2 Tasaaluuniika 1:1",
			"2 Tas 1:1",
			"2. Tasaaluuniika 1:1",
			"2. Tas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (hbn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (hbn)", () => {
		assert.equal(p.parse("1 Tiimuuthaawus 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tiimuuthaawus 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (hbn)", () => {
		const samples = [
			"1 Tiimuuthaawus 1:1",
			"1 Tim 1:1",
			"1. Tiimuuthaawus 1:1",
			"1. Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (hbn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (hbn)", () => {
		assert.equal(p.parse("2 Tiimuuthaawus 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tiimuuthaawus 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (hbn)", () => {
		const samples = [
			"2 Tiimuuthaawus 1:1",
			"2 Tim 1:1",
			"2. Tiimuuthaawus 1:1",
			"2. Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (hbn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (hbn)", () => {
		assert.equal(p.parse("Tiiṯus 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (hbn)", () => {
		const samples = [
			"Tiiṯus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (hbn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (hbn)", () => {
		assert.equal(p.parse("Filiimuun 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filiim 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (hbn)", () => {
		const samples = [
			"Filiimuun 1:1",
			"Filiim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (hbn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (hbn)", () => {
		assert.equal(p.parse("Ⲁibraaniyiin 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ⲁib 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (hbn)", () => {
		const samples = [
			"Ⲁibraaniyiin 1:1",
			"Ⲁib 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (hbn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (hbn)", () => {
		assert.equal(p.parse("Yaⲁguub 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yaⲁg 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (hbn)", () => {
		const samples = [
			"Yaⲁguub 1:1",
			"Yaⲁg 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (hbn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (hbn)", () => {
		assert.equal(p.parse("1 Buṯrus 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Buṯr 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Buṯrus 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Buṯr 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (hbn)", () => {
		const samples = [
			"1 Buṯrus 1:1",
			"1 Buṯr 1:1",
			"1. Buṯrus 1:1",
			"1. Buṯr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (hbn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (hbn)", () => {
		assert.equal(p.parse("2 Buṯrus 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Buṯr 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Buṯrus 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Buṯr 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (hbn)", () => {
		const samples = [
			"2 Buṯrus 1:1",
			"2 Buṯr 1:1",
			"2. Buṯrus 1:1",
			"2. Buṯr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (hbn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (hbn)", () => {
		assert.equal(p.parse("Yahuuṯẖa 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yah 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (hbn)", () => {
		const samples = [
			"Yahuuṯẖa 1:1",
			"Yah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (hbn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (hbn)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yuuẖanna - 3 Yuuẖanna").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yuuẖanna – 3 Yuuẖanna").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yuuẖanna — 3 Yuuẖanna").osis(), "1John.1-3John.1");
	});
});
