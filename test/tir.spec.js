import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/tir.js";

describe("Localized book Gen (tir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (tir)", () => {
		assert.equal(p.parse("ዘፍጥረት 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("ዘፍ. 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (tir)", () => {
		const samples = [
			"ዘፍጥረት 1:1",
			"ዘፍ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (tir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (tir)", () => {
		assert.equal(p.parse("ዘጸኣት 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("ዘፀኣት 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("ዘፀ. 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (tir)", () => {
		const samples = [
			"ዘጸኣት 1:1",
			"ዘፀኣት 1:1",
			"ዘፀ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (tir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (tir)", () => {
		assert.equal(p.parse("ዘሌዋውያን 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("ዘሌ. 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (tir)", () => {
		const samples = [
			"ዘሌዋውያን 1:1",
			"ዘሌ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (tir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (tir)", () => {
		assert.equal(p.parse("ዘሑልቍ 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("ዘሑ. 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (tir)", () => {
		const samples = [
			"ዘሑልቍ 1:1",
			"ዘሑ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (tir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (tir)", () => {
		assert.equal(p.parse("ሰቆቃወ 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("ሰቆ. 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (tir)", () => {
		const samples = [
			"ሰቆቃወ 1:1",
			"ሰቆ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (tir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (tir)", () => {
		assert.equal(p.parse("ራእይ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (tir)", () => {
		const samples = [
			"ራእይ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (tir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (tir)", () => {
		assert.equal(p.parse("ዘዳግም 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("ዘዳ. 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (tir)", () => {
		const samples = [
			"ዘዳግም 1:1",
			"ዘዳ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (tir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (tir)", () => {
		assert.equal(p.parse("ኢያሱ 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("እያሱ 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (tir)", () => {
		const samples = [
			"ኢያሱ 1:1",
			"እያሱ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (tir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (tir)", () => {
		assert.equal(p.parse("መሳፍንት 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("መሳ. 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("ዳያኑ 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (tir)", () => {
		const samples = [
			"መሳፍንት 1:1",
			"መሳ. 1:1",
			"ዳያኑ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (tir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (tir)", () => {
		assert.equal(p.parse("ሩት 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (tir)", () => {
		const samples = [
			"ሩት 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (tir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (tir)", () => {
		assert.equal(p.parse("ኢሳይያስ 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("ኢሳያስ 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("ኢሳ. 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (tir)", () => {
		const samples = [
			"ኢሳይያስ 1:1",
			"ኢሳያስ 1:1",
			"ኢሳ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (tir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (tir)", () => {
		assert.equal(p.parse("1 ሳሙኤል 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 ሳሙ. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. ሳሙኤል 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. ሳሙ. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1ይ ሳሙኤል 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1ይ ሳሙ. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1ይ. ሳሙኤል 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1ይ. ሳሙ. 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (tir)", () => {
		const samples = [
			"1 ሳሙኤል 1:1",
			"1 ሳሙ. 1:1",
			"1. ሳሙኤል 1:1",
			"1. ሳሙ. 1:1",
			"1ይ ሳሙኤል 1:1",
			"1ይ ሳሙ. 1:1",
			"1ይ. ሳሙኤል 1:1",
			"1ይ. ሳሙ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (tir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (tir)", () => {
		assert.equal(p.parse("2 ሳሙኤል 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 ሳሙ. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. ሳሙኤል 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. ሳሙ. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2ይ ሳሙኤል 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2ይ ሳሙ. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2ይ. ሳሙኤል 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2ይ. ሳሙ. 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (tir)", () => {
		const samples = [
			"2 ሳሙኤል 1:1",
			"2 ሳሙ. 1:1",
			"2. ሳሙኤል 1:1",
			"2. ሳሙ. 1:1",
			"2ይ ሳሙኤል 1:1",
			"2ይ ሳሙ. 1:1",
			"2ይ. ሳሙኤል 1:1",
			"2ይ. ሳሙ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (tir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (tir)", () => {
		assert.equal(p.parse("1 ነገስታት 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 ነገስት 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 ነገ. 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. ነገስታት 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. ነገስት 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. ነገ. 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1ይ ነገስታት 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1ይ ነገስት 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1ይ ነገ. 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1ይ. ነገስታት 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1ይ. ነገስት 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1ይ. ነገ. 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (tir)", () => {
		const samples = [
			"1 ነገስታት 1:1",
			"1 ነገስት 1:1",
			"1 ነገ. 1:1",
			"1. ነገስታት 1:1",
			"1. ነገስት 1:1",
			"1. ነገ. 1:1",
			"1ይ ነገስታት 1:1",
			"1ይ ነገስት 1:1",
			"1ይ ነገ. 1:1",
			"1ይ. ነገስታት 1:1",
			"1ይ. ነገስት 1:1",
			"1ይ. ነገ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (tir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (tir)", () => {
		assert.equal(p.parse("2 ነገስታት 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 ነገስት 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 ነገ. 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. ነገስታት 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. ነገስት 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. ነገ. 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2ይ ነገስታት 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2ይ ነገስት 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2ይ ነገ. 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2ይ. ነገስታት 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2ይ. ነገስት 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2ይ. ነገ. 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (tir)", () => {
		const samples = [
			"2 ነገስታት 1:1",
			"2 ነገስት 1:1",
			"2 ነገ. 1:1",
			"2. ነገስታት 1:1",
			"2. ነገስት 1:1",
			"2. ነገ. 1:1",
			"2ይ ነገስታት 1:1",
			"2ይ ነገስት 1:1",
			"2ይ ነገ. 1:1",
			"2ይ. ነገስታት 1:1",
			"2ይ. ነገስት 1:1",
			"2ይ. ነገ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (tir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (tir)", () => {
		assert.equal(p.parse("1 ይ ዜና 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 ዜና. 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 ዜና 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. ይ ዜና 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. ዜና. 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. ዜና 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1ይ ይ ዜና 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1ይ ዜና. 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1ይ ዜና 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1ይ. ይ ዜና 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1ይ. ዜና. 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1ይ. ዜና 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (tir)", () => {
		const samples = [
			"1 ይ ዜና 1:1",
			"1 ዜና. 1:1",
			"1 ዜና 1:1",
			"1. ይ ዜና 1:1",
			"1. ዜና. 1:1",
			"1. ዜና 1:1",
			"1ይ ይ ዜና 1:1",
			"1ይ ዜና. 1:1",
			"1ይ ዜና 1:1",
			"1ይ. ይ ዜና 1:1",
			"1ይ. ዜና. 1:1",
			"1ይ. ዜና 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (tir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (tir)", () => {
		assert.equal(p.parse("2 ይ ዜና 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 ዜና. 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 ዜና 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. ይ ዜና 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. ዜና. 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. ዜና 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2ይ ይ ዜና 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2ይ ዜና. 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2ይ ዜና 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2ይ. ይ ዜና 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2ይ. ዜና. 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2ይ. ዜና 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (tir)", () => {
		const samples = [
			"2 ይ ዜና 1:1",
			"2 ዜና. 1:1",
			"2 ዜና 1:1",
			"2. ይ ዜና 1:1",
			"2. ዜና. 1:1",
			"2. ዜና 1:1",
			"2ይ ይ ዜና 1:1",
			"2ይ ዜና. 1:1",
			"2ይ ዜና 1:1",
			"2ይ. ይ ዜና 1:1",
			"2ይ. ዜና. 1:1",
			"2ይ. ዜና 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (tir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (tir)", () => {
		assert.equal(p.parse("እዝራ 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (tir)", () => {
		const samples = [
			"እዝራ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (tir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (tir)", () => {
		assert.equal(p.parse("ነህምያ 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("ነህ. 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (tir)", () => {
		const samples = [
			"ነህምያ 1:1",
			"ነህ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (tir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (tir)", () => {
		assert.equal(p.parse("ኣስቴር 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("ኣስ. 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (tir)", () => {
		const samples = [
			"ኣስቴር 1:1",
			"ኣስ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (tir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (tir)", () => {
		assert.equal(p.parse("ኢዮብ 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("እዮብ 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (tir)", () => {
		const samples = [
			"ኢዮብ 1:1",
			"እዮብ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (tir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (tir)", () => {
		assert.equal(p.parse("መዝ. 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("ዳዊት 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (tir)", () => {
		const samples = [
			"መዝ. 1:1",
			"ዳዊት 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (tir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (tir)", () => {
		assert.equal(p.parse("ምስላታት 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("ምሳ. 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("ምሳሌ 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (tir)", () => {
		const samples = [
			"ምስላታት 1:1",
			"ምሳ. 1:1",
			"ምሳሌ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (tir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (tir)", () => {
		assert.equal(p.parse("መክብብ 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("መክ. 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (tir)", () => {
		const samples = [
			"መክብብ 1:1",
			"መክ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (tir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (tir)", () => {
		assert.equal(p.parse("ናይ ሰሎሞን መሃልየ መሃልይ 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("መሃልየ 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("መሃ. 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (tir)", () => {
		const samples = [
			"ናይ ሰሎሞን መሃልየ መሃልይ 1:1",
			"መሃልየ 1:1",
			"መሃ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (tir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (tir)", () => {
		assert.equal(p.parse("ኤርሚያስ 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("ኤርምያስ 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("ኤር. 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (tir)", () => {
		const samples = [
			"ኤርሚያስ 1:1",
			"ኤርምያስ 1:1",
			"ኤር. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (tir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (tir)", () => {
		assert.equal(p.parse("ህዝቅኤል 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("ሕዝቅኤል 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("ሕዝ. 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (tir)", () => {
		const samples = [
			"ህዝቅኤል 1:1",
			"ሕዝቅኤል 1:1",
			"ሕዝ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (tir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (tir)", () => {
		assert.equal(p.parse("ዳኒኤል 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("ዳንኤል 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("ዳን. 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (tir)", () => {
		const samples = [
			"ዳኒኤል 1:1",
			"ዳንኤል 1:1",
			"ዳን. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (tir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (tir)", () => {
		assert.equal(p.parse("ሆሴኣ 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("ሆሴዕ 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (tir)", () => {
		const samples = [
			"ሆሴኣ 1:1",
			"ሆሴዕ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (tir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (tir)", () => {
		assert.equal(p.parse("ኢዩኤል 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("ኢዩ. 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("ጆኤል 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (tir)", () => {
		const samples = [
			"ኢዩኤል 1:1",
			"ኢዩ. 1:1",
			"ጆኤል 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (tir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (tir)", () => {
		assert.equal(p.parse("ኣሞፅ 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (tir)", () => {
		const samples = [
			"ኣሞፅ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (tir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (tir)", () => {
		assert.equal(p.parse("ኣብድዩ 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("ኦብድያ 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("ኣብ. 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (tir)", () => {
		const samples = [
			"ኣብድዩ 1:1",
			"ኦብድያ 1:1",
			"ኣብ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (tir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (tir)", () => {
		assert.equal(p.parse("ዮናስ 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (tir)", () => {
		const samples = [
			"ዮናስ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (tir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (tir)", () => {
		assert.equal(p.parse("ሚክያስ 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("ሚክ. 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (tir)", () => {
		const samples = [
			"ሚክያስ 1:1",
			"ሚክ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (tir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (tir)", () => {
		assert.equal(p.parse("ናሁም 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("ናሆም 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (tir)", () => {
		const samples = [
			"ናሁም 1:1",
			"ናሆም 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (tir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (tir)", () => {
		assert.equal(p.parse("ኣንባቆም 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("እንባቆም 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("እንባ. 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (tir)", () => {
		const samples = [
			"ኣንባቆም 1:1",
			"እንባቆም 1:1",
			"እንባ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (tir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (tir)", () => {
		assert.equal(p.parse("ሶፎንያስ 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("ጸፎንያስ 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("ሶፎ. 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (tir)", () => {
		const samples = [
			"ሶፎንያስ 1:1",
			"ጸፎንያስ 1:1",
			"ሶፎ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (tir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (tir)", () => {
		assert.equal(p.parse("ሃጋ 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("ሓጌ 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (tir)", () => {
		const samples = [
			"ሃጋ 1:1",
			"ሓጌ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (tir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (tir)", () => {
		assert.equal(p.parse("ዘካርያስ 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("ዘካ. 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (tir)", () => {
		const samples = [
			"ዘካርያስ 1:1",
			"ዘካ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (tir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (tir)", () => {
		assert.equal(p.parse("ሚልክያስ 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("ሚል. 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (tir)", () => {
		const samples = [
			"ሚልክያስ 1:1",
			"ሚል. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (tir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (tir)", () => {
		assert.equal(p.parse("ማቴዎስ 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("ማቴ. 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (tir)", () => {
		const samples = [
			"ማቴዎስ 1:1",
			"ማቴ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (tir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (tir)", () => {
		assert.equal(p.parse("ማርቆስ 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("ማር. 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (tir)", () => {
		const samples = [
			"ማርቆስ 1:1",
			"ማር. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (tir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (tir)", () => {
		assert.equal(p.parse("ሉቃ. 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("ሉቃስ 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (tir)", () => {
		const samples = [
			"ሉቃ. 1:1",
			"ሉቃስ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (tir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (tir)", () => {
		assert.equal(p.parse("3ይ ዮሃንስ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 ዮሃንስ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 ዮሓ. 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (tir)", () => {
		const samples = [
			"3ይ ዮሃንስ 1:1",
			"3 ዮሃንስ 1:1",
			"3 ዮሓ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (tir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (tir)", () => {
		assert.equal(p.parse("1 ይ ዮሃንስ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 ዮሃንስ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 ዮሓ. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. ይ ዮሃንስ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. ዮሃንስ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. ዮሓ. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1ይ ይ ዮሃንስ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1ይ ዮሃንስ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1ይ ዮሓ. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1ይ. ይ ዮሃንስ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1ይ. ዮሃንስ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1ይ. ዮሓ. 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (tir)", () => {
		const samples = [
			"1 ይ ዮሃንስ 1:1",
			"1 ዮሃንስ 1:1",
			"1 ዮሓ. 1:1",
			"1. ይ ዮሃንስ 1:1",
			"1. ዮሃንስ 1:1",
			"1. ዮሓ. 1:1",
			"1ይ ይ ዮሃንስ 1:1",
			"1ይ ዮሃንስ 1:1",
			"1ይ ዮሓ. 1:1",
			"1ይ. ይ ዮሃንስ 1:1",
			"1ይ. ዮሃንስ 1:1",
			"1ይ. ዮሓ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (tir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (tir)", () => {
		assert.equal(p.parse("2 ይ ዮሃንስ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 ዮሃንስ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 ዮሓ. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. ይ ዮሃንስ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. ዮሃንስ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. ዮሓ. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2ይ ይ ዮሃንስ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2ይ ዮሃንስ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2ይ ዮሓ. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2ይ. ይ ዮሃንስ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2ይ. ዮሃንስ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2ይ. ዮሓ. 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (tir)", () => {
		const samples = [
			"2 ይ ዮሃንስ 1:1",
			"2 ዮሃንስ 1:1",
			"2 ዮሓ. 1:1",
			"2. ይ ዮሃንስ 1:1",
			"2. ዮሃንስ 1:1",
			"2. ዮሓ. 1:1",
			"2ይ ይ ዮሃንስ 1:1",
			"2ይ ዮሃንስ 1:1",
			"2ይ ዮሓ. 1:1",
			"2ይ. ይ ዮሃንስ 1:1",
			"2ይ. ዮሃንስ 1:1",
			"2ይ. ዮሓ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (tir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (tir)", () => {
		assert.equal(p.parse("ዮሃንስ 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ዮሓ. 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (tir)", () => {
		const samples = [
			"ዮሃንስ 1:1",
			"ዮሓ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (tir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (tir)", () => {
		assert.equal(p.parse("ግብሪ ሃዋርያት 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("ግ.ሓ. 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (tir)", () => {
		const samples = [
			"ግብሪ ሃዋርያት 1:1",
			"ግ.ሓ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (tir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (tir)", () => {
		assert.equal(p.parse("ሮሜ 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (tir)", () => {
		const samples = [
			"ሮሜ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (tir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (tir)", () => {
		assert.equal(p.parse("1 ይ ቆሮንቶስ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 ቆሮንቶስ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 ቆሮ. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. ይ ቆሮንቶስ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. ቆሮንቶስ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. ቆሮ. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1ይ ይ ቆሮንቶስ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1ይ ቆሮንቶስ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1ይ ቆሮ. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1ይ. ይ ቆሮንቶስ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1ይ. ቆሮንቶስ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1ይ. ቆሮ. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (tir)", () => {
		const samples = [
			"1 ይ ቆሮንቶስ 1:1",
			"1 ቆሮንቶስ 1:1",
			"1 ቆሮ. 1:1",
			"1. ይ ቆሮንቶስ 1:1",
			"1. ቆሮንቶስ 1:1",
			"1. ቆሮ. 1:1",
			"1ይ ይ ቆሮንቶስ 1:1",
			"1ይ ቆሮንቶስ 1:1",
			"1ይ ቆሮ. 1:1",
			"1ይ. ይ ቆሮንቶስ 1:1",
			"1ይ. ቆሮንቶስ 1:1",
			"1ይ. ቆሮ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (tir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (tir)", () => {
		assert.equal(p.parse("2 ቆሮንቶስ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 ቆሮ. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. ቆሮንቶስ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. ቆሮ. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2ይ ቆሮንቶስ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2ይ ቆሮ. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2ይ. ቆሮንቶስ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2ይ. ቆሮ. 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (tir)", () => {
		const samples = [
			"2 ቆሮንቶስ 1:1",
			"2 ቆሮ. 1:1",
			"2. ቆሮንቶስ 1:1",
			"2. ቆሮ. 1:1",
			"2ይ ቆሮንቶስ 1:1",
			"2ይ ቆሮ. 1:1",
			"2ይ. ቆሮንቶስ 1:1",
			"2ይ. ቆሮ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (tir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (tir)", () => {
		assert.equal(p.parse("ቈላስይስ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("ቈላ. 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (tir)", () => {
		const samples = [
			"ቈላስይስ 1:1",
			"ቈላ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (tir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (tir)", () => {
		assert.equal(p.parse("ገላትያ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("ገላ. 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (tir)", () => {
		const samples = [
			"ገላትያ 1:1",
			"ገላ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (tir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (tir)", () => {
		assert.equal(p.parse("ኤፌሶን 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ኤፌ. 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (tir)", () => {
		const samples = [
			"ኤፌሶን 1:1",
			"ኤፌ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (tir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (tir)", () => {
		assert.equal(p.parse("ፊልጵስዩስ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ፊልጵ. 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (tir)", () => {
		const samples = [
			"ፊልጵስዩስ 1:1",
			"ፊልጵ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (tir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (tir)", () => {
		assert.equal(p.parse("1 ይ ተሰሎንቄ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 ተሰሎንቄ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 ተሰ. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. ይ ተሰሎንቄ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. ተሰሎንቄ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. ተሰ. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1ይ ይ ተሰሎንቄ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1ይ ተሰሎንቄ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1ይ ተሰ. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1ይ. ይ ተሰሎንቄ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1ይ. ተሰሎንቄ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1ይ. ተሰ. 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (tir)", () => {
		const samples = [
			"1 ይ ተሰሎንቄ 1:1",
			"1 ተሰሎንቄ 1:1",
			"1 ተሰ. 1:1",
			"1. ይ ተሰሎንቄ 1:1",
			"1. ተሰሎንቄ 1:1",
			"1. ተሰ. 1:1",
			"1ይ ይ ተሰሎንቄ 1:1",
			"1ይ ተሰሎንቄ 1:1",
			"1ይ ተሰ. 1:1",
			"1ይ. ይ ተሰሎንቄ 1:1",
			"1ይ. ተሰሎንቄ 1:1",
			"1ይ. ተሰ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (tir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (tir)", () => {
		assert.equal(p.parse("2 ይ ተሰሎንቄ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 ተሰሎንቄ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 ተሰ. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. ይ ተሰሎንቄ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. ተሰሎንቄ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. ተሰ. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2ይ ይ ተሰሎንቄ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2ይ ተሰሎንቄ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2ይ ተሰ. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2ይ. ይ ተሰሎንቄ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2ይ. ተሰሎንቄ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2ይ. ተሰ. 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (tir)", () => {
		const samples = [
			"2 ይ ተሰሎንቄ 1:1",
			"2 ተሰሎንቄ 1:1",
			"2 ተሰ. 1:1",
			"2. ይ ተሰሎንቄ 1:1",
			"2. ተሰሎንቄ 1:1",
			"2. ተሰ. 1:1",
			"2ይ ይ ተሰሎንቄ 1:1",
			"2ይ ተሰሎንቄ 1:1",
			"2ይ ተሰ. 1:1",
			"2ይ. ይ ተሰሎንቄ 1:1",
			"2ይ. ተሰሎንቄ 1:1",
			"2ይ. ተሰ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (tir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (tir)", () => {
		assert.equal(p.parse("1 ይ ጢሞቴዎስ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 ጢሞቴዎስ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 ጢሞ. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. ይ ጢሞቴዎስ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. ጢሞቴዎስ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. ጢሞ. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1ይ ይ ጢሞቴዎስ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1ይ ጢሞቴዎስ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1ይ ጢሞ. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1ይ. ይ ጢሞቴዎስ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1ይ. ጢሞቴዎስ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1ይ. ጢሞ. 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (tir)", () => {
		const samples = [
			"1 ይ ጢሞቴዎስ 1:1",
			"1 ጢሞቴዎስ 1:1",
			"1 ጢሞ. 1:1",
			"1. ይ ጢሞቴዎስ 1:1",
			"1. ጢሞቴዎስ 1:1",
			"1. ጢሞ. 1:1",
			"1ይ ይ ጢሞቴዎስ 1:1",
			"1ይ ጢሞቴዎስ 1:1",
			"1ይ ጢሞ. 1:1",
			"1ይ. ይ ጢሞቴዎስ 1:1",
			"1ይ. ጢሞቴዎስ 1:1",
			"1ይ. ጢሞ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (tir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (tir)", () => {
		assert.equal(p.parse("2 ይ ጢሞቴዎስ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 ጢሞቴዎስ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 ጢሞ. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. ይ ጢሞቴዎስ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. ጢሞቴዎስ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. ጢሞ. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2ይ ይ ጢሞቴዎስ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2ይ ጢሞቴዎስ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2ይ ጢሞ. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2ይ. ይ ጢሞቴዎስ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2ይ. ጢሞቴዎስ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2ይ. ጢሞ. 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (tir)", () => {
		const samples = [
			"2 ይ ጢሞቴዎስ 1:1",
			"2 ጢሞቴዎስ 1:1",
			"2 ጢሞ. 1:1",
			"2. ይ ጢሞቴዎስ 1:1",
			"2. ጢሞቴዎስ 1:1",
			"2. ጢሞ. 1:1",
			"2ይ ይ ጢሞቴዎስ 1:1",
			"2ይ ጢሞቴዎስ 1:1",
			"2ይ ጢሞ. 1:1",
			"2ይ. ይ ጢሞቴዎስ 1:1",
			"2ይ. ጢሞቴዎስ 1:1",
			"2ይ. ጢሞ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (tir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (tir)", () => {
		assert.equal(p.parse("ቲቶ 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (tir)", () => {
		const samples = [
			"ቲቶ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (tir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (tir)", () => {
		assert.equal(p.parse("ፊልሞና 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ፊል. 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (tir)", () => {
		const samples = [
			"ፊልሞና 1:1",
			"ፊል. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (tir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (tir)", () => {
		assert.equal(p.parse("እብራይስጢ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ዕብራውያን 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ዕብ. 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (tir)", () => {
		const samples = [
			"እብራይስጢ 1:1",
			"ዕብራውያን 1:1",
			"ዕብ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (tir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (tir)", () => {
		assert.equal(p.parse("ያእቆብ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ያዕቆብ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ያቆ. 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (tir)", () => {
		const samples = [
			"ያእቆብ 1:1",
			"ያዕቆብ 1:1",
			"ያቆ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (tir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (tir)", () => {
		assert.equal(p.parse("1 ይ ጴጥሮስ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 ጴጥሮስ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 ጴጥ. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. ይ ጴጥሮስ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. ጴጥሮስ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. ጴጥ. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1ይ ይ ጴጥሮስ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1ይ ጴጥሮስ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1ይ ጴጥ. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1ይ. ይ ጴጥሮስ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1ይ. ጴጥሮስ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1ይ. ጴጥ. 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (tir)", () => {
		const samples = [
			"1 ይ ጴጥሮስ 1:1",
			"1 ጴጥሮስ 1:1",
			"1 ጴጥ. 1:1",
			"1. ይ ጴጥሮስ 1:1",
			"1. ጴጥሮስ 1:1",
			"1. ጴጥ. 1:1",
			"1ይ ይ ጴጥሮስ 1:1",
			"1ይ ጴጥሮስ 1:1",
			"1ይ ጴጥ. 1:1",
			"1ይ. ይ ጴጥሮስ 1:1",
			"1ይ. ጴጥሮስ 1:1",
			"1ይ. ጴጥ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (tir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (tir)", () => {
		assert.equal(p.parse("2 ይ ጴጥሮስ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 ጴጥሮስ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 ጴጥ. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. ይ ጴጥሮስ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. ጴጥሮስ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. ጴጥ. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2ይ ይ ጴጥሮስ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2ይ ጴጥሮስ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2ይ ጴጥ. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2ይ. ይ ጴጥሮስ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2ይ. ጴጥሮስ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2ይ. ጴጥ. 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (tir)", () => {
		const samples = [
			"2 ይ ጴጥሮስ 1:1",
			"2 ጴጥሮስ 1:1",
			"2 ጴጥ. 1:1",
			"2. ይ ጴጥሮስ 1:1",
			"2. ጴጥሮስ 1:1",
			"2. ጴጥ. 1:1",
			"2ይ ይ ጴጥሮስ 1:1",
			"2ይ ጴጥሮስ 1:1",
			"2ይ ጴጥ. 1:1",
			"2ይ. ይ ጴጥሮስ 1:1",
			"2ይ. ጴጥሮስ 1:1",
			"2ይ. ጴጥ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (tir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (tir)", () => {
		assert.equal(p.parse("ይሁዳ 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (tir)", () => {
		const samples = [
			"ይሁዳ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (tir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (tir)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 ይ ዮሃንስ - 3ይ ዮሃንስ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 ይ ዮሃንስ – 3ይ ዮሃንስ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 ይ ዮሃንስ — 3ይ ዮሃንስ").osis(), "1John.1-3John.1");
	});
});
