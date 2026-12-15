import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/mfi.js";

describe("Localized book Gen (mfi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (mfi)", () => {
		assert.equal(p.parse("Gav. 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (mfi)", () => {
		const samples = [
			"Gav. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (mfi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (mfi)", () => {
		assert.equal(p.parse("Wahayu 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (mfi)", () => {
		const samples = [
			"Wahayu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (mfi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (mfi)", () => {
		assert.equal(p.parse("Mat. 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mata 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (mfi)", () => {
		const samples = [
			"Mat. 1:1",
			"Mata 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (mfi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (mfi)", () => {
		assert.equal(p.parse("Markus 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mark. 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (mfi)", () => {
		const samples = [
			"Markus 1:1",
			"Mark. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (mfi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (mfi)", () => {
		assert.equal(p.parse("Luka 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (mfi)", () => {
		const samples = [
			"Luka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (mfi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (mfi)", () => {
		assert.equal(p.parse("1 Yuhanna 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yuhanna 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (mfi)", () => {
		const samples = [
			"1 Yuhanna 1:1",
			"1. Yuhanna 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (mfi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (mfi)", () => {
		assert.equal(p.parse("2 Yuhanna 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yuhanna 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (mfi)", () => {
		const samples = [
			"2 Yuhanna 1:1",
			"2. Yuhanna 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (mfi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (mfi)", () => {
		assert.equal(p.parse("3 Yuhanna 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yuhanna 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (mfi)", () => {
		const samples = [
			"3 Yuhanna 1:1",
			"3. Yuhanna 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (mfi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (mfi)", () => {
		assert.equal(p.parse("Yuhanna 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yuh. 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (mfi)", () => {
		const samples = [
			"Yuhanna 1:1",
			"Yuh. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (mfi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (mfi)", () => {
		assert.equal(p.parse("Sler. emnde 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Slera-aha 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (mfi)", () => {
		const samples = [
			"Sler. emnde 1:1",
			"Slera-aha 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (mfi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (mfi)", () => {
		assert.equal(p.parse("Rauma-aha 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (mfi)", () => {
		const samples = [
			"Rauma-aha 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (mfi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (mfi)", () => {
		assert.equal(p.parse("1 Kaurintus-aha 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kaur. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kaurintus-aha 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kaur. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (mfi)", () => {
		const samples = [
			"1 Kaurintus-aha 1:1",
			"1 Kaur. 1:1",
			"1. Kaurintus-aha 1:1",
			"1. Kaur. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (mfi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (mfi)", () => {
		assert.equal(p.parse("2 Kaurintus-aha 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kaur. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kaurintus-aha 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kaur. 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (mfi)", () => {
		const samples = [
			"2 Kaurintus-aha 1:1",
			"2 Kaur. 1:1",
			"2. Kaurintus-aha 1:1",
			"2. Kaur. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (mfi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (mfi)", () => {
		assert.equal(p.parse("Kaulausiya-aha 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (mfi)", () => {
		const samples = [
			"Kaulausiya-aha 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (mfi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (mfi)", () => {
		assert.equal(p.parse("Galatiya-aha 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (mfi)", () => {
		const samples = [
			"Galatiya-aha 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (mfi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (mfi)", () => {
		assert.equal(p.parse("Aifaisus-aha 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (mfi)", () => {
		const samples = [
			"Aifaisus-aha 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (mfi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (mfi)", () => {
		assert.equal(p.parse("Filipi-aha 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (mfi)", () => {
		const samples = [
			"Filipi-aha 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (mfi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (mfi)", () => {
		assert.equal(p.parse("1 Taisalauniki-aha 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Taisalauniki-aha 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (mfi)", () => {
		const samples = [
			"1 Taisalauniki-aha 1:1",
			"1. Taisalauniki-aha 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (mfi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (mfi)", () => {
		assert.equal(p.parse("2 Taisalauniki-aha 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Taisalauniki-aha 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (mfi)", () => {
		const samples = [
			"2 Taisalauniki-aha 1:1",
			"2. Taisalauniki-aha 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (mfi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (mfi)", () => {
		assert.equal(p.parse("1 Timaute 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timaute 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (mfi)", () => {
		const samples = [
			"1 Timaute 1:1",
			"1. Timaute 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (mfi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (mfi)", () => {
		assert.equal(p.parse("2 Timaute 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timaute 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (mfi)", () => {
		const samples = [
			"2 Timaute 1:1",
			"2. Timaute 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (mfi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (mfi)", () => {
		assert.equal(p.parse("Titus 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (mfi)", () => {
		const samples = [
			"Titus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (mfi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (mfi)", () => {
		assert.equal(p.parse("Filaimaun 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (mfi)", () => {
		const samples = [
			"Filaimaun 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (mfi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (mfi)", () => {
		assert.equal(p.parse("Ibraniŋkau-aha 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (mfi)", () => {
		const samples = [
			"Ibraniŋkau-aha 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (mfi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (mfi)", () => {
		assert.equal(p.parse("Yakuba 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (mfi)", () => {
		const samples = [
			"Yakuba 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (mfi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (mfi)", () => {
		assert.equal(p.parse("1 Piyer 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Piyer 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (mfi)", () => {
		const samples = [
			"1 Piyer 1:1",
			"1. Piyer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (mfi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (mfi)", () => {
		assert.equal(p.parse("2 Piyer 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Piyer 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (mfi)", () => {
		const samples = [
			"2 Piyer 1:1",
			"2. Piyer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (mfi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (mfi)", () => {
		assert.equal(p.parse("Yahuda 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (mfi)", () => {
		const samples = [
			"Yahuda 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (mfi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (mfi)", () => {
		assert.equal(p.parse("Titus 1:1 - 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Titus 1:1 – 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Titus 1:1 — 2").osis(), "Titus.1.1-Titus.1.2");
	});
});
describe("Parser helper should handle chapters (mfi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (mfi)", () => {
		assert.equal(p.parse("Titus 1:1, chapter 2").osis(), "Titus.1.1,Titus.2");
	});
});
describe("Parser helper should handle book ranges (mfi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (mfi)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yuhanna - 3 Yuhanna").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yuhanna – 3 Yuhanna").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yuhanna — 3 Yuhanna").osis(), "1John.1-3John.1");
	});
});
