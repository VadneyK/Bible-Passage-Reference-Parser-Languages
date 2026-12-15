import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/djr.js";

describe("Localized book Rev (djr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (djr)", () => {
		assert.equal(p.parse("God-waŋarrwuŋ maŋutji-gurrupanawuy 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Revelation 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (djr)", () => {
		const samples = [
			"God-waŋarrwuŋ maŋutji-gurrupanawuy 1:1",
			"Revelation 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (djr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (djr)", () => {
		assert.equal(p.parse("Mathuyu 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (djr)", () => {
		const samples = [
			"Mathuyu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (djr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (djr)", () => {
		assert.equal(p.parse("Mäk 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (djr)", () => {
		const samples = [
			"Mäk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (djr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (djr)", () => {
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (djr)", () => {
		const samples = [
			"Luk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (djr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (djr)", () => {
		assert.equal(p.parse("1 Djonguŋ dhäwu 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Djon 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Djonguŋ dhäwu 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Djon 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (djr)", () => {
		const samples = [
			"1 Djonguŋ dhäwu 1:1",
			"1 Djon 1:1",
			"1. Djonguŋ dhäwu 1:1",
			"1. Djon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (djr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (djr)", () => {
		assert.equal(p.parse("2 Djonguŋ dhäwu 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Djon 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Djonguŋ dhäwu 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Djon 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (djr)", () => {
		const samples = [
			"2 Djonguŋ dhäwu 1:1",
			"2 Djon 1:1",
			"2. Djonguŋ dhäwu 1:1",
			"2. Djon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (djr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (djr)", () => {
		assert.equal(p.parse("3 Djonguŋ dhäwu 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Djon 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Djonguŋ dhäwu 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Djon 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (djr)", () => {
		const samples = [
			"3 Djonguŋ dhäwu 1:1",
			"3 Djon 1:1",
			"3. Djonguŋ dhäwu 1:1",
			"3. Djon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (djr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (djr)", () => {
		assert.equal(p.parse("Djon 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (djr)", () => {
		const samples = [
			"Djon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (djr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (djr)", () => {
		assert.equal(p.parse("God-waŋarrwuŋ djämapuy mala 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Acts 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (djr)", () => {
		const samples = [
			"God-waŋarrwuŋ djämapuy mala 1:1",
			"Acts 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (djr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (djr)", () => {
		assert.equal(p.parse("Rawumlil dhäwu 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Romans 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (djr)", () => {
		const samples = [
			"Rawumlil dhäwu 1:1",
			"Romans 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (djr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (djr)", () => {
		assert.equal(p.parse("1 gorinlil dhäwu 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Corinthians 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. gorinlil dhäwu 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Corinthians 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (djr)", () => {
		const samples = [
			"1 gorinlil dhäwu 1:1",
			"1 Corinthians 1:1",
			"1. gorinlil dhäwu 1:1",
			"1. Corinthians 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (djr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (djr)", () => {
		assert.equal(p.parse("2 gorinlil dhäwu 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Corinthians 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. gorinlil dhäwu 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Corinthians 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (djr)", () => {
		const samples = [
			"2 gorinlil dhäwu 1:1",
			"2 Corinthians 1:1",
			"2. gorinlil dhäwu 1:1",
			"2. Corinthians 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (djr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (djr)", () => {
		assert.equal(p.parse("Gulutjaylil dhäwu 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Colossians 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (djr)", () => {
		const samples = [
			"Gulutjaylil dhäwu 1:1",
			"Colossians 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (djr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (djr)", () => {
		assert.equal(p.parse("Galatjiyalil dhäwu 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Galatians 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (djr)", () => {
		const samples = [
			"Galatjiyalil dhäwu 1:1",
			"Galatians 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (djr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (djr)", () => {
		assert.equal(p.parse("Yipatjatjlil dhäwu 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ephesians 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (djr)", () => {
		const samples = [
			"Yipatjatjlil dhäwu 1:1",
			"Ephesians 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (djr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (djr)", () => {
		assert.equal(p.parse("Bilipaylil dhäwu 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Philippians 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (djr)", () => {
		const samples = [
			"Bilipaylil dhäwu 1:1",
			"Philippians 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (djr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (djr)", () => {
		assert.equal(p.parse("1 Dhatjalunikalil dhäwu 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Thessalonians 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Dhatjalunikalil dhäwu 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Thessalonians 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (djr)", () => {
		const samples = [
			"1 Dhatjalunikalil dhäwu 1:1",
			"1 Thessalonians 1:1",
			"1. Dhatjalunikalil dhäwu 1:1",
			"1. Thessalonians 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (djr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (djr)", () => {
		assert.equal(p.parse("2 Dhatjalunikalil dhäwu 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Thessalonians 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Dhatjalunikalil dhäwu 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Thessalonians 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (djr)", () => {
		const samples = [
			"2 Dhatjalunikalil dhäwu 1:1",
			"2 Thessalonians 1:1",
			"2. Dhatjalunikalil dhäwu 1:1",
			"2. Thessalonians 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (djr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (djr)", () => {
		assert.equal(p.parse("1 Dimithiw dhäwu bolwuŋ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Dimithi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Dimithiw dhäwu bolwuŋ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Dimithi 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (djr)", () => {
		const samples = [
			"1 Dimithiw dhäwu bolwuŋ 1:1",
			"1 Dimithi 1:1",
			"1. Dimithiw dhäwu bolwuŋ 1:1",
			"1. Dimithi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (djr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (djr)", () => {
		assert.equal(p.parse("2 Dimithiw dhäwu bolwuŋ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Dimithi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Dimithiw dhäwu bolwuŋ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Dimithi 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (djr)", () => {
		const samples = [
			"2 Dimithiw dhäwu bolwuŋ 1:1",
			"2 Dimithi 1:1",
			"2. Dimithiw dhäwu bolwuŋ 1:1",
			"2. Dimithi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (djr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (djr)", () => {
		assert.equal(p.parse("Dätitjku dhäwu bolwuŋ 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Dätitj 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (djr)", () => {
		const samples = [
			"Dätitjku dhäwu bolwuŋ 1:1",
			"Dätitj 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (djr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (djr)", () => {
		assert.equal(p.parse("Bilimungu dhäwu bolwuŋ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Bilimun 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (djr)", () => {
		const samples = [
			"Bilimungu dhäwu bolwuŋ 1:1",
			"Bilimun 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (djr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (djr)", () => {
		assert.equal(p.parse("Yeburuw 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Yeburu 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (djr)", () => {
		const samples = [
			"Yeburuw 1:1",
			"Yeburu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (djr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (djr)", () => {
		assert.equal(p.parse("Djayimguŋ dhäwu 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Djayim 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (djr)", () => {
		const samples = [
			"Djayimguŋ dhäwu 1:1",
			"Djayim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (djr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (djr)", () => {
		assert.equal(p.parse("1 Betawuŋ dhäwu 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Beta 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Betawuŋ dhäwu 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Beta 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (djr)", () => {
		const samples = [
			"1 Betawuŋ dhäwu 1:1",
			"1 Beta 1:1",
			"1. Betawuŋ dhäwu 1:1",
			"1. Beta 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (djr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (djr)", () => {
		assert.equal(p.parse("2 Betawuŋ dhäwu 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Beta 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Betawuŋ dhäwu 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Beta 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (djr)", () => {
		const samples = [
			"2 Betawuŋ dhäwu 1:1",
			"2 Beta 1:1",
			"2. Betawuŋ dhäwu 1:1",
			"2. Beta 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (djr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (djr)", () => {
		assert.equal(p.parse("Djotkuŋ dhäwu 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Djot 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (djr)", () => {
		const samples = [
			"Djotkuŋ dhäwu 1:1",
			"Djot 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (djr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (djr)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Djonguŋ dhäwu - 3 Djonguŋ dhäwu").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Djonguŋ dhäwu – 3 Djonguŋ dhäwu").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Djonguŋ dhäwu — 3 Djonguŋ dhäwu").osis(), "1John.1-3John.1");
	});
});
