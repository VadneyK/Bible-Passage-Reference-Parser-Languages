import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/ozm.js";

describe("Localized book Rev (ozm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (ozm)", () => {
		assert.equal(p.parse("Mɨngwiha 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Mɨng 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Twóm 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (ozm)", () => {
		const samples = [
			"Mɨngwiha 1:1",
			"Mɨng 1:1",
			"Twóm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (ozm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (ozm)", () => {
		assert.equal(p.parse("Matthieu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mataos 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mt 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (ozm)", () => {
		const samples = [
			"Matthieu 1:1",
			"Mataos 1:1",
			"Mt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (ozm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (ozm)", () => {
		assert.equal(p.parse("Markus 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Marc 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mk 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (ozm)", () => {
		const samples = [
			"Markus 1:1",
			"Marc 1:1",
			"Mk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (ozm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (ozm)", () => {
		assert.equal(p.parse("Lʉkas 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luc 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (ozm)", () => {
		const samples = [
			"Lʉkas 1:1",
			"Luc 1:1",
			"Lk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (ozm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (ozm)", () => {
		assert.equal(p.parse("1Yʉ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yʉanes 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yʉánɛs 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yʉanes 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yʉánɛs 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (ozm)", () => {
		const samples = [
			"1Yʉ 1:1",
			"1 Yʉanes 1:1",
			"1 Yʉánɛs 1:1",
			"1. Yʉanes 1:1",
			"1. Yʉánɛs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (ozm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (ozm)", () => {
		assert.equal(p.parse("2Yʉ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yʉanes 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yʉánɛs 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yʉanes 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yʉánɛs 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (ozm)", () => {
		const samples = [
			"2Yʉ 1:1",
			"2 Yʉanes 1:1",
			"2 Yʉánɛs 1:1",
			"2. Yʉanes 1:1",
			"2. Yʉánɛs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (ozm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (ozm)", () => {
		assert.equal(p.parse("3 Yʉanes 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yʉánɛs 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Yʉ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (ozm)", () => {
		const samples = [
			"3 Yʉanes 1:1",
			"3 Yʉánɛs 1:1",
			"3Yʉ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (ozm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (ozm)", () => {
		assert.equal(p.parse("Yʉanes 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yʉánɛs 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yʉ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (ozm)", () => {
		const samples = [
			"Yʉanes 1:1",
			"Yʉánɛs 1:1",
			"Yʉ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (ozm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (ozm)", () => {
		assert.equal(p.parse("Milʉ́mlʉ́ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Mɨlʉmlʉ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Mɨl 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (ozm)", () => {
		const samples = [
			"Milʉ́mlʉ́ 1:1",
			"Mɨlʉmlʉ 1:1",
			"Mɨl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (ozm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (ozm)", () => {
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rôm 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (ozm)", () => {
		const samples = [
			"Rom 1:1",
			"Rôm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (ozm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (ozm)", () => {
		assert.equal(p.parse("1 Korɛnt 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kórɨnt 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korɛnt 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kórɨnt 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Ko 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (ozm)", () => {
		const samples = [
			"1 Korɛnt 1:1",
			"1 Kórɨnt 1:1",
			"1. Korɛnt 1:1",
			"1. Kórɨnt 1:1",
			"1Ko 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (ozm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (ozm)", () => {
		assert.equal(p.parse("2 Korɛnt 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kórɨnt 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korɛnt 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kórɨnt 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Ko 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (ozm)", () => {
		const samples = [
			"2 Korɛnt 1:1",
			"2 Kórɨnt 1:1",
			"2. Korɛnt 1:1",
			"2. Kórɨnt 1:1",
			"2Ko 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (ozm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (ozm)", () => {
		assert.equal(p.parse("Kolósia 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kolosi 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (ozm)", () => {
		const samples = [
			"Kolósia 1:1",
			"Kolosi 1:1",
			"Kol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (ozm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (ozm)", () => {
		assert.equal(p.parse("Galásia 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Galat 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (ozm)", () => {
		const samples = [
			"Galásia 1:1",
			"Galat 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (ozm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (ozm)", () => {
		assert.equal(p.parse("Éfɛsɔs 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efɛɛz 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ef 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (ozm)", () => {
		const samples = [
			"Éfɛsɔs 1:1",
			"Efɛɛz 1:1",
			"Ef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (ozm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (ozm)", () => {
		assert.equal(p.parse("Filipi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fílipi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Flp 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (ozm)", () => {
		const samples = [
			"Filipi 1:1",
			"Fílipi 1:1",
			"Flp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (ozm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (ozm)", () => {
		assert.equal(p.parse("1 Tesalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tesaloníka 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesaloníka 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Tes 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (ozm)", () => {
		const samples = [
			"1 Tesalonika 1:1",
			"1 Tesaloníka 1:1",
			"1. Tesalonika 1:1",
			"1. Tesaloníka 1:1",
			"1Tes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (ozm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (ozm)", () => {
		assert.equal(p.parse("2 Tesalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tesaloníka 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesaloníka 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Tes 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (ozm)", () => {
		const samples = [
			"2 Tesalonika 1:1",
			"2 Tesaloníka 1:1",
			"2. Tesalonika 1:1",
			"2. Tesaloníka 1:1",
			"2Tes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (ozm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (ozm)", () => {
		assert.equal(p.parse("1 Timotɛ̂ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timotɛ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timotɛ̂ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timotɛ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (ozm)", () => {
		const samples = [
			"1 Timotɛ̂ 1:1",
			"1 Timotɛ 1:1",
			"1. Timotɛ̂ 1:1",
			"1. Timotɛ 1:1",
			"1Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (ozm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (ozm)", () => {
		assert.equal(p.parse("2 Timotɛ̂ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timotɛ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timotɛ̂ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timotɛ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (ozm)", () => {
		const samples = [
			"2 Timotɛ̂ 1:1",
			"2 Timotɛ 1:1",
			"2. Timotɛ̂ 1:1",
			"2. Timotɛ 1:1",
			"2Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (ozm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (ozm)", () => {
		assert.equal(p.parse("Títos 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (ozm)", () => {
		const samples = [
			"Títos 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (ozm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (ozm)", () => {
		assert.equal(p.parse("Filémɔn 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filemɔŋ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Film 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (ozm)", () => {
		const samples = [
			"Filémɔn 1:1",
			"Filemɔŋ 1:1",
			"Film 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (ozm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (ozm)", () => {
		assert.equal(p.parse("Ebrœ̂ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ebrœ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Eb 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (ozm)", () => {
		const samples = [
			"Ebrœ̂ 1:1",
			"Ebrœ 1:1",
			"Eb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (ozm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (ozm)", () => {
		assert.equal(p.parse("Jacques 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jac 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (ozm)", () => {
		const samples = [
			"Jacques 1:1",
			"Jac 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (ozm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (ozm)", () => {
		assert.equal(p.parse("1 Pétrus 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pyɛr 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pétrus 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pyɛr 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1P 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (ozm)", () => {
		const samples = [
			"1 Pétrus 1:1",
			"1 Pyɛr 1:1",
			"1. Pétrus 1:1",
			"1. Pyɛr 1:1",
			"1P 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (ozm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (ozm)", () => {
		assert.equal(p.parse("2 Pétrus 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pyɛr 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pétrus 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pyɛr 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2P 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (ozm)", () => {
		const samples = [
			"2 Pétrus 1:1",
			"2 Pyɛr 1:1",
			"2. Pétrus 1:1",
			"2. Pyɛr 1:1",
			"2P 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (ozm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (ozm)", () => {
		assert.equal(p.parse("Yʉ̂d 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yʉd 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (ozm)", () => {
		const samples = [
			"Yʉ̂d 1:1",
			"Yʉd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (ozm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (ozm)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yʉ - 3 Yʉanes").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yʉ – 3 Yʉanes").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yʉ — 3 Yʉanes").osis(), "1John.1-3John.1");
	});
});
