import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/bst.js";

describe("Localized book Rev (bst)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (bst)", () => {
		assert.equal(p.parse("ሳጻ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (bst)", () => {
		const samples = [
			"ሳጻ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (bst)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (bst)", () => {
		assert.equal(p.parse("ማ̈ቶ̈ሳ 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("ማ̈ቶ̈ 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (bst)", () => {
		const samples = [
			"ማ̈ቶ̈ሳ 1:1",
			"ማ̈ቶ̈ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (bst)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (bst)", () => {
		assert.equal(p.parse("ማ̈ርቆ̈ሳ 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("ማ̈ር 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (bst)", () => {
		const samples = [
			"ማ̈ርቆ̈ሳ 1:1",
			"ማ̈ር 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (bst)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (bst)", () => {
		assert.equal(p.parse("ሉቃ̈ሳ 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("ሉቃ̈ 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (bst)", () => {
		const samples = [
			"ሉቃ̈ሳ 1:1",
			"ሉቃ̈ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (bst)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (bst)", () => {
		assert.equal(p.parse("1 ዋ̈ኒ̇ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. ዋ̈ኒ̇ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (bst)", () => {
		const samples = [
			"1 ዋ̈ኒ̇ 1:1",
			"1. ዋ̈ኒ̇ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (bst)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (bst)", () => {
		assert.equal(p.parse("2 ዋ̈ኒ̇ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. ዋ̈ኒ̇ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (bst)", () => {
		const samples = [
			"2 ዋ̈ኒ̇ 1:1",
			"2. ዋ̈ኒ̇ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (bst)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (bst)", () => {
		assert.equal(p.parse("3 ዋ̈ኒ̇ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. ዋ̈ኒ̇ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (bst)", () => {
		const samples = [
			"3 ዋ̈ኒ̇ 1:1",
			"3. ዋ̈ኒ̇ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (bst)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (bst)", () => {
		assert.equal(p.parse("ዋ̈ኒ̇ሳ 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ዋ̈ኒ̇ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (bst)", () => {
		const samples = [
			"ዋ̈ኒ̇ሳ 1:1",
			"ዋ̈ኒ̇ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (bst)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (bst)", () => {
		assert.equal(p.parse("ሃዋ̈ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (bst)", () => {
		const samples = [
			"ሃዋ̈ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (bst)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (bst)", () => {
		assert.equal(p.parse("ሮሜ 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (bst)", () => {
		const samples = [
			"ሮሜ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (bst)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (bst)", () => {
		assert.equal(p.parse("1 ቆሮ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. ቆሮ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (bst)", () => {
		const samples = [
			"1 ቆሮ 1:1",
			"1. ቆሮ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (bst)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (bst)", () => {
		assert.equal(p.parse("2 ቆሮ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. ቆሮ 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (bst)", () => {
		const samples = [
			"2 ቆሮ 1:1",
			"2. ቆሮ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (bst)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (bst)", () => {
		assert.equal(p.parse("ቆላ̈ 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (bst)", () => {
		const samples = [
			"ቆላ̈ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (bst)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (bst)", () => {
		assert.equal(p.parse("ጋላ̈ 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (bst)", () => {
		const samples = [
			"ጋላ̈ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (bst)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (bst)", () => {
		assert.equal(p.parse("ኤፍ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (bst)", () => {
		const samples = [
			"ኤፍ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (bst)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (bst)", () => {
		assert.equal(p.parse("ፊል 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (bst)", () => {
		const samples = [
			"ፊል 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (bst)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (bst)", () => {
		assert.equal(p.parse("1 ታሳ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. ታሳ 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (bst)", () => {
		const samples = [
			"1 ታሳ 1:1",
			"1. ታሳ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (bst)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (bst)", () => {
		assert.equal(p.parse("2 ታሳ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. ታሳ 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (bst)", () => {
		const samples = [
			"2 ታሳ 1:1",
			"2. ታሳ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (bst)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (bst)", () => {
		assert.equal(p.parse("1 ጢማ̈ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. ጢማ̈ 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (bst)", () => {
		const samples = [
			"1 ጢማ̈ 1:1",
			"1. ጢማ̈ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (bst)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (bst)", () => {
		assert.equal(p.parse("2 ጢማ̈ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. ጢማ̈ 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (bst)", () => {
		const samples = [
			"2 ጢማ̈ 1:1",
			"2. ጢማ̈ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (bst)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (bst)", () => {
		assert.equal(p.parse("ቲ̈ታ̇ 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (bst)", () => {
		const samples = [
			"ቲ̈ታ̇ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (bst)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (bst)", () => {
		assert.equal(p.parse("ፊልሞ̈ና 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (bst)", () => {
		const samples = [
			"ፊልሞ̈ና 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (bst)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (bst)", () => {
		assert.equal(p.parse("ኢብ 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (bst)", () => {
		const samples = [
			"ኢብ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (bst)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (bst)", () => {
		assert.equal(p.parse("ዓይ 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (bst)", () => {
		const samples = [
			"ዓይ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (bst)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (bst)", () => {
		assert.equal(p.parse("1 ጴጥ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. ጴጥ 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (bst)", () => {
		const samples = [
			"1 ጴጥ 1:1",
			"1. ጴጥ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (bst)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (bst)", () => {
		assert.equal(p.parse("2 ጴጥ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. ጴጥ 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (bst)", () => {
		const samples = [
			"2 ጴጥ 1:1",
			"2. ጴጥ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (bst)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (bst)", () => {
		assert.equal(p.parse("ዪሁ 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (bst)", () => {
		const samples = [
			"ዪሁ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (bst)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (bst)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 ዋ̈ኒ̇ - 3 ዋ̈ኒ̇").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 ዋ̈ኒ̇ – 3 ዋ̈ኒ̇").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 ዋ̈ኒ̇ — 3 ዋ̈ኒ̇").osis(), "1John.1-3John.1");
	});
});
