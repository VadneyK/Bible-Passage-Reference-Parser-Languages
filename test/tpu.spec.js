import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/tpu.js";

describe("Localized book Rev (tpu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (tpu)", () => {
		assert.equal(p.parse("សារ តាំបាង 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("វិវរណៈ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (tpu)", () => {
		const samples = [
			"សារ តាំបាង 1:1",
			"វិវរណៈ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (tpu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (tpu)", () => {
		assert.equal(p.parse("ម៉ាថាយ 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (tpu)", () => {
		const samples = [
			"ម៉ាថាយ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (tpu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (tpu)", () => {
		assert.equal(p.parse("ម៉ាកុះ 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (tpu)", () => {
		const samples = [
			"ម៉ាកុះ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (tpu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (tpu)", () => {
		assert.equal(p.parse("លូកា 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (tpu)", () => {
		const samples = [
			"លូកា 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (tpu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (tpu)", () => {
		assert.equal(p.parse("១ យូហាន 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("១. យូហាន 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (tpu)", () => {
		const samples = [
			"១ យូហាន 1:1",
			"១. យូហាន 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (tpu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (tpu)", () => {
		assert.equal(p.parse("២ យូហាន 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("២. យូហាន 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (tpu)", () => {
		const samples = [
			"២ យូហាន 1:1",
			"២. យូហាន 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (tpu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (tpu)", () => {
		assert.equal(p.parse("៣ យូហាន 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("៣. យូហាន 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (tpu)", () => {
		const samples = [
			"៣ យូហាន 1:1",
			"៣. យូហាន 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (tpu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (tpu)", () => {
		assert.equal(p.parse("យូហាន 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (tpu)", () => {
		const samples = [
			"យូហាន 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (tpu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (tpu)", () => {
		assert.equal(p.parse("ង៉ារ មួត រ៉ះ ប៉ាតាង យីស៊ូ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("កិច្ច 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("ការ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (tpu)", () => {
		const samples = [
			"ង៉ារ មួត រ៉ះ ប៉ាតាង យីស៊ូ 1:1",
			"កិច្ច 1:1",
			"ការ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (tpu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (tpu)", () => {
		assert.equal(p.parse("រ៉ូម 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (tpu)", () => {
		const samples = [
			"រ៉ូម 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (tpu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (tpu)", () => {
		assert.equal(p.parse("១ កូរិនថូះ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("១. កូរិនថូះ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (tpu)", () => {
		const samples = [
			"១ កូរិនថូះ 1:1",
			"១. កូរិនថូះ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (tpu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (tpu)", () => {
		assert.equal(p.parse("២ កូរិនថូះ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("២. កូរិនថូះ 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (tpu)", () => {
		const samples = [
			"២ កូរិនថូះ 1:1",
			"២. កូរិនថូះ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (tpu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (tpu)", () => {
		assert.equal(p.parse("កូឡូះ 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (tpu)", () => {
		const samples = [
			"កូឡូះ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (tpu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (tpu)", () => {
		assert.equal(p.parse("កាឡាទី 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (tpu)", () => {
		const samples = [
			"កាឡាទី 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (tpu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (tpu)", () => {
		assert.equal(p.parse("អេភេសូ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (tpu)", () => {
		const samples = [
			"អេភេសូ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (tpu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (tpu)", () => {
		assert.equal(p.parse("ភីលីប 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (tpu)", () => {
		const samples = [
			"ភីលីប 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (tpu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (tpu)", () => {
		assert.equal(p.parse("១ ថេសាឡូនិក 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("១. ថេសាឡូនិក 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (tpu)", () => {
		const samples = [
			"១ ថេសាឡូនិក 1:1",
			"១. ថេសាឡូនិក 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (tpu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (tpu)", () => {
		assert.equal(p.parse("២ ថេសាឡូនិក 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("២. ថេសាឡូនិក 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (tpu)", () => {
		const samples = [
			"២ ថេសាឡូនិក 1:1",
			"២. ថេសាឡូនិក 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (tpu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (tpu)", () => {
		assert.equal(p.parse("១ ធីម៉ូថេ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("១. ធីម៉ូថេ 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (tpu)", () => {
		const samples = [
			"១ ធីម៉ូថេ 1:1",
			"១. ធីម៉ូថេ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (tpu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (tpu)", () => {
		assert.equal(p.parse("២ ធីម៉ូថេ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("២. ធីម៉ូថេ 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (tpu)", () => {
		const samples = [
			"២ ធីម៉ូថេ 1:1",
			"២. ធីម៉ូថេ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (tpu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (tpu)", () => {
		assert.equal(p.parse("ទីតុះ 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (tpu)", () => {
		const samples = [
			"ទីតុះ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (tpu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (tpu)", () => {
		assert.equal(p.parse("ភីលេម៉ូន 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (tpu)", () => {
		const samples = [
			"ភីលេម៉ូន 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (tpu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (tpu)", () => {
		assert.equal(p.parse("ហេព្រឺ 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (tpu)", () => {
		const samples = [
			"ហេព្រឺ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (tpu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (tpu)", () => {
		assert.equal(p.parse("យ៉ាកុប 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (tpu)", () => {
		const samples = [
			"យ៉ាកុប 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (tpu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (tpu)", () => {
		assert.equal(p.parse("១ ពេត្រុះ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("១. ពេត្រុះ 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (tpu)", () => {
		const samples = [
			"១ ពេត្រុះ 1:1",
			"១. ពេត្រុះ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (tpu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (tpu)", () => {
		assert.equal(p.parse("២ ពេត្រុះ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("២. ពេត្រុះ 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (tpu)", () => {
		const samples = [
			"២ ពេត្រុះ 1:1",
			"២. ពេត្រុះ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (tpu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (tpu)", () => {
		assert.equal(p.parse("យូដះ 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (tpu)", () => {
		const samples = [
			"យូដះ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (tpu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (tpu)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("១ យូហាន - ៣ យូហាន").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("១ យូហាន – ៣ យូហាន").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("១ យូហាន — ៣ យូហាន").osis(), "1John.1-3John.1");
	});
});
