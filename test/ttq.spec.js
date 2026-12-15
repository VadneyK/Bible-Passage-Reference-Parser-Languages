import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/ttq.js";

describe("Localized book Rev (ttq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (ttq)", () => {
		assert.equal(p.parse("Ǝnǝfilal 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("ⵏⴼⵍⵍ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ǝnǝ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("ⵏ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (ttq)", () => {
		const samples = [
			"Ǝnǝfilal 1:1",
			"ⵏⴼⵍⵍ 1:1",
			"Ǝnǝ 1:1",
			"ⵏ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (ttq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (ttq)", () => {
		assert.equal(p.parse("Matta 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("ⵎⵜⴰ 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("ⵎⵜ 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (ttq)", () => {
		const samples = [
			"Matta 1:1",
			"Mat 1:1",
			"ⵎⵜⴰ 1:1",
			"ⵎⵜ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (ttq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (ttq)", () => {
		assert.equal(p.parse("Markus 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("ⵎⵔⴾⵙ 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mar 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("ⵎⵔ 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (ttq)", () => {
		const samples = [
			"Markus 1:1",
			"ⵎⵔⴾⵙ 1:1",
			"Mar 1:1",
			"ⵎⵔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (ttq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (ttq)", () => {
		assert.equal(p.parse("Luqa 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luq 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("ⵍⵆⴰ 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("ⵍⵆ 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (ttq)", () => {
		const samples = [
			"Luqa 1:1",
			"Luq 1:1",
			"ⵍⵆⴰ 1:1",
			"ⵍⵆ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (ttq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (ttq)", () => {
		assert.equal(p.parse("1Ya 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1ⵢⴰ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yaxya 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 ⵢⵈⵢⴰ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yaxya 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. ⵢⵈⵢⴰ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (ttq)", () => {
		const samples = [
			"1Ya 1:1",
			"1ⵢⴰ 1:1",
			"1 Yaxya 1:1",
			"1 ⵢⵈⵢⴰ 1:1",
			"1. Yaxya 1:1",
			"1. ⵢⵈⵢⴰ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (ttq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (ttq)", () => {
		assert.equal(p.parse("2Ya 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2ⵢⴰ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yaxya 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 ⵢⵈⵢⴰ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yaxya 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. ⵢⵈⵢⴰ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (ttq)", () => {
		const samples = [
			"2Ya 1:1",
			"2ⵢⴰ 1:1",
			"2 Yaxya 1:1",
			"2 ⵢⵈⵢⴰ 1:1",
			"2. Yaxya 1:1",
			"2. ⵢⵈⵢⴰ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (ttq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (ttq)", () => {
		assert.equal(p.parse("3 Yaxya 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 ⵢⵈⵢⴰ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Ya 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3ⵢⴰ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (ttq)", () => {
		const samples = [
			"3 Yaxya 1:1",
			"3 ⵢⵈⵢⴰ 1:1",
			"3Ya 1:1",
			"3ⵢⴰ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (ttq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (ttq)", () => {
		assert.equal(p.parse("Yaxya 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ⵢⵈⵢⴰ 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yax 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ⵢⵈ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (ttq)", () => {
		const samples = [
			"Yaxya 1:1",
			"ⵢⵈⵢⴰ 1:1",
			"Yax 1:1",
			"ⵢⵈ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (ttq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (ttq)", () => {
		assert.equal(p.parse("Igitan 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Igi 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("ⴶⵜⵏ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("ⴶⵢ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (ttq)", () => {
		const samples = [
			"Igitan 1:1",
			"Igi 1:1",
			"ⴶⵜⵏ 1:1",
			"ⴶⵢ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (ttq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (ttq)", () => {
		assert.equal(p.parse("Kǝl-Ǝrrum 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("ⴾⵍⵔⵎ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Ǝrr 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("ⵔ 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (ttq)", () => {
		const samples = [
			"Kǝl-Ǝrrum 1:1",
			"ⴾⵍⵔⵎ 1:1",
			"Ǝrr 1:1",
			"ⵔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (ttq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (ttq)", () => {
		assert.equal(p.parse("1 Kǝl-Korent 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 ⴾⵍⴾⵔⵏ⵿ⵜ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kǝl-Korent 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. ⴾⵍⴾⵔⵏ⵿ⵜ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Ko 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1ⴾ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (ttq)", () => {
		const samples = [
			"1 Kǝl-Korent 1:1",
			"1 ⴾⵍⴾⵔⵏ⵿ⵜ 1:1",
			"1. Kǝl-Korent 1:1",
			"1. ⴾⵍⴾⵔⵏ⵿ⵜ 1:1",
			"1Ko 1:1",
			"1ⴾ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (ttq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (ttq)", () => {
		assert.equal(p.parse("2 Kǝl-Korent 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 ⴾⵍⴾⵔⵏ⵿ⵜ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kǝl-Korent 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. ⴾⵍⴾⵔⵏ⵿ⵜ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Ko 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2ⴾ 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (ttq)", () => {
		const samples = [
			"2 Kǝl-Korent 1:1",
			"2 ⴾⵍⴾⵔⵏ⵿ⵜ 1:1",
			"2. Kǝl-Korent 1:1",
			"2. ⴾⵍⴾⵔⵏ⵿ⵜ 1:1",
			"2Ko 1:1",
			"2ⴾ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (ttq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (ttq)", () => {
		assert.equal(p.parse("Kǝl-Kolosǝya 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("ⴾⵍⴾⵍⵙⵢⴰ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("ⴾⵍ 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (ttq)", () => {
		const samples = [
			"Kǝl-Kolosǝya 1:1",
			"ⴾⵍⴾⵍⵙⵢⴰ 1:1",
			"Kol 1:1",
			"ⴾⵍ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (ttq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (ttq)", () => {
		assert.equal(p.parse("Kǝl-Galatǝya 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("ⴾⵍⴶⵍⵜⵢⴰ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("ⴶⵍ 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (ttq)", () => {
		const samples = [
			"Kǝl-Galatǝya 1:1",
			"ⴾⵍⴶⵍⵜⵢⴰ 1:1",
			"Gal 1:1",
			"ⴶⵍ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (ttq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (ttq)", () => {
		assert.equal(p.parse("Kǝl-Efez 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ⴾⵍⴼⵤ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efe 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ⴼ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (ttq)", () => {
		const samples = [
			"Kǝl-Efez 1:1",
			"ⴾⵍⴼⵤ 1:1",
			"Efe 1:1",
			"ⴼ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (ttq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (ttq)", () => {
		assert.equal(p.parse("Kǝl-Filib 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ⴾⵍⴼⵍⵀ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Flb 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ⴼⵍⵀ 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (ttq)", () => {
		const samples = [
			"Kǝl-Filib 1:1",
			"ⴾⵍⴼⵍⵀ 1:1",
			"Flb 1:1",
			"ⴼⵍⵀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (ttq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (ttq)", () => {
		assert.equal(p.parse("1 Kǝl-Tesalonik 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 ⴾⵍ⵿ⵜⵙⵍⵏⴾ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Kǝl-Tesalonik 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. ⴾⵍ⵿ⵜⵙⵍⵏⴾ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Te 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1ⵜ 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (ttq)", () => {
		const samples = [
			"1 Kǝl-Tesalonik 1:1",
			"1 ⴾⵍ⵿ⵜⵙⵍⵏⴾ 1:1",
			"1. Kǝl-Tesalonik 1:1",
			"1. ⴾⵍ⵿ⵜⵙⵍⵏⴾ 1:1",
			"1Te 1:1",
			"1ⵜ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (ttq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (ttq)", () => {
		assert.equal(p.parse("2 Kǝl-Tesalonik 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 ⴾⵍ⵿ⵜⵙⵍⵏⴾ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Kǝl-Tesalonik 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. ⴾⵍ⵿ⵜⵙⵍⵏⴾ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Te 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2ⵜ 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (ttq)", () => {
		const samples = [
			"2 Kǝl-Tesalonik 1:1",
			"2 ⴾⵍ⵿ⵜⵙⵍⵏⴾ 1:1",
			"2. Kǝl-Tesalonik 1:1",
			"2. ⴾⵍ⵿ⵜⵙⵍⵏⴾ 1:1",
			"2Te 1:1",
			"2ⵜ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (ttq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (ttq)", () => {
		assert.equal(p.parse("1 Timotay 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 ⵜⵎⵜⵢ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timotay 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. ⵜⵎⵜⵢ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Ti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1ⵜⵢ 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (ttq)", () => {
		const samples = [
			"1 Timotay 1:1",
			"1 ⵜⵎⵜⵢ 1:1",
			"1. Timotay 1:1",
			"1. ⵜⵎⵜⵢ 1:1",
			"1Ti 1:1",
			"1ⵜⵢ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (ttq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (ttq)", () => {
		assert.equal(p.parse("2 Timotay 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 ⵜⵎⵜⵢ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timotay 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. ⵜⵎⵜⵢ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Ti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2ⵜⵢ 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (ttq)", () => {
		const samples = [
			"2 Timotay 1:1",
			"2 ⵜⵎⵜⵢ 1:1",
			"2. Timotay 1:1",
			"2. ⵜⵎⵜⵢ 1:1",
			"2Ti 1:1",
			"2ⵜⵢ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (ttq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (ttq)", () => {
		assert.equal(p.parse("Titǝs 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("ⵜⵜⵙ 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("ⵜⵜ 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (ttq)", () => {
		const samples = [
			"Titǝs 1:1",
			"Tit 1:1",
			"ⵜⵜⵙ 1:1",
			"ⵜⵜ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (ttq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (ttq)", () => {
		assert.equal(p.parse("Filemona 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ⴼⵍⵎⵏⴰ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Flm 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ⴼⵍⵎ 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (ttq)", () => {
		const samples = [
			"Filemona 1:1",
			"ⴼⵍⵎⵏⴰ 1:1",
			"Flm 1:1",
			"ⴼⵍⵎ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (ttq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (ttq)", () => {
		assert.equal(p.parse("Kǝl-Ɣibri 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ⴾⵍⵗⵀⵔⵢ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ɣib 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ⵗⵀ 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (ttq)", () => {
		const samples = [
			"Kǝl-Ɣibri 1:1",
			"ⴾⵍⵗⵀⵔⵢ 1:1",
			"Ɣib 1:1",
			"ⵗⵀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (ttq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (ttq)", () => {
		assert.equal(p.parse("Yaqub 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yaq 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ⵢⵆⵀ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ⵢⵆ 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (ttq)", () => {
		const samples = [
			"Yaqub 1:1",
			"Yaq 1:1",
			"ⵢⵆⵀ 1:1",
			"ⵢⵆ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (ttq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (ttq)", () => {
		assert.equal(p.parse("1 Butros 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 ⵀⵜⵔⵙ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Butros 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. ⵀⵜⵔⵙ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Bu 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1ⵀⵓ 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (ttq)", () => {
		const samples = [
			"1 Butros 1:1",
			"1 ⵀⵜⵔⵙ 1:1",
			"1. Butros 1:1",
			"1. ⵀⵜⵔⵙ 1:1",
			"1Bu 1:1",
			"1ⵀⵓ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (ttq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (ttq)", () => {
		assert.equal(p.parse("2 Butros 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 ⵀⵜⵔⵙ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Butros 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. ⵀⵜⵔⵙ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Bu 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2ⵀⵓ 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (ttq)", () => {
		const samples = [
			"2 Butros 1:1",
			"2 ⵀⵜⵔⵙ 1:1",
			"2. Butros 1:1",
			"2. ⵀⵜⵔⵙ 1:1",
			"2Bu 1:1",
			"2ⵀⵓ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (ttq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (ttq)", () => {
		assert.equal(p.parse("Yuday 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yud 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("ⵢⴹⵢ 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("ⵢⴹ 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (ttq)", () => {
		const samples = [
			"Yuday 1:1",
			"Yud 1:1",
			"ⵢⴹⵢ 1:1",
			"ⵢⴹ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (ttq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (ttq)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Ya - 3 Yaxya").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Ya – 3 Yaxya").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Ya — 3 Yaxya").osis(), "1John.1-3John.1");
	});
});
