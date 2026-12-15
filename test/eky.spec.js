import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/eky.js";

describe("Localized book Gen (eky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (eky)", () => {
		assert.equal(p.parse("เห่ขุทวาลู่ 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (eky)", () => {
		const samples = [
			"เห่ขุทวาลู่ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (eky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (eky)", () => {
		assert.equal(p.parse("ꤒꤢꤩ꤬ꤘꤣꤧꤜꤥ꤭ꤓꤢꤧ꤬ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("เตเด๊อะโลแถ่ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (eky)", () => {
		const samples = [
			"ꤒꤢꤩ꤬ꤘꤣꤧꤜꤥ꤭ꤓꤢꤧ꤬ 1:1",
			"เตเด๊อะโลแถ่ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (eky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (eky)", () => {
		assert.equal(p.parse("มัทธิว 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("ꤗꤢꤞꤢꤧ 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (eky)", () => {
		const samples = [
			"มัทธิว 1:1",
			"ꤗꤢꤞꤢꤧ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (eky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (eky)", () => {
		assert.equal(p.parse("มาระโก 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("ꤗꤢ꤬ꤊꤢꤨ 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (eky)", () => {
		const samples = [
			"มาระโก 1:1",
			"ꤗꤢ꤬ꤊꤢꤨ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (eky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (eky)", () => {
		assert.equal(p.parse("ꤜꤢꤨꤊꤢ꤬ 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("ลูกา 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (eky)", () => {
		const samples = [
			"ꤜꤢꤨꤊꤢ꤬ 1:1",
			"ลูกา 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (eky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (eky)", () => {
		assert.equal(p.parse("ยอห์น อาเหร่อเล๊อ ต๊าบ่า 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("ꤛꤥ꤭ꤟꤢ꤬ ꤢ꤬ꤚ꤫ꤣꤧ꤬ꤜꤣ ꤒꤣ꤬ꤙꤢ꤬ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (eky)", () => {
		const samples = [
			"ยอห์น อาเหร่อเล๊อ ต๊าบ่า 1:1",
			"ꤛꤥ꤭ꤟꤢ꤬ ꤢ꤬ꤚ꤫ꤣꤧ꤬ꤜꤣ ꤒꤣ꤬ꤙꤢ꤬ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (eky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (eky)", () => {
		assert.equal(p.parse("ꤛꤥ꤭ꤟꤢ꤬ ꤔꤣꤧ꤭ꤙꤢ꤬ ꤒꤣ꤬ꤙꤢ꤬ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("ยอห์น เนอบ่า ต๊าบ่า 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (eky)", () => {
		const samples = [
			"ꤛꤥ꤭ꤟꤢ꤬ ꤔꤣꤧ꤭ꤙꤢ꤬ ꤒꤣ꤬ꤙꤢ꤬ 1:1",
			"ยอห์น เนอบ่า ต๊าบ่า 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (eky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (eky)", () => {
		assert.equal(p.parse("ꤛꤥ꤭ꤟꤢ꤬ ꤞꤥ꤭ꤙꤢ꤬ ꤒꤣ꤬ꤙꤢ꤬ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("ยอห์น โซบ่า ต๊าบ่า 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (eky)", () => {
		const samples = [
			"ꤛꤥ꤭ꤟꤢ꤬ ꤞꤥ꤭ꤙꤢ꤬ ꤒꤣ꤬ꤙꤢ꤬ 1:1",
			"ยอห์น โซบ่า ต๊าบ่า 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (eky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (eky)", () => {
		assert.equal(p.parse("ꤛꤥ꤭ꤟꤢ꤬ 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ยอห์น 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (eky)", () => {
		const samples = [
			"ꤛꤥ꤭ꤟꤢ꤬ 1:1",
			"ยอห์น 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (eky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (eky)", () => {
		assert.equal(p.parse("ꤖꤚꤢꤩ꤬ꤘꤥ꤬ꤔꤢꤧ꤭ꤖꤢꤨ ꤒꤣꤧ꤬ꤟꤢꤩ꤬ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("เพรโด่แนพู๊ เต๊เห่ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (eky)", () => {
		const samples = [
			"ꤖꤚꤢꤩ꤬ꤘꤥ꤬ꤔꤢꤧ꤭ꤖꤢꤨ ꤒꤣꤧ꤬ꤟꤢꤩ꤬ 1:1",
			"เพรโด่แนพู๊ เต๊เห่ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (eky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (eky)", () => {
		assert.equal(p.parse("ꤚꤥꤗꤢꤩ꤬ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("โรม 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (eky)", () => {
		const samples = [
			"ꤚꤥꤗꤢꤩ꤬ 1:1",
			"โรม 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (eky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (eky)", () => {
		assert.equal(p.parse("ꤊꤢ꤬ꤚꤤ꤬ꤞꤢꤨ꤬ ꤢ꤬ꤚ꤫ꤣꤧ꤬ꤜꤣ ꤒꤣ꤬ꤙꤢ꤬ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("โครินธ์ อาเหร่อเล๊อ ต๊าบ่า 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (eky)", () => {
		const samples = [
			"ꤊꤢ꤬ꤚꤤ꤬ꤞꤢꤨ꤬ ꤢ꤬ꤚ꤫ꤣꤧ꤬ꤜꤣ ꤒꤣ꤬ꤙꤢ꤬ 1:1",
			"โครินธ์ อาเหร่อเล๊อ ต๊าบ่า 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (eky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (eky)", () => {
		assert.equal(p.parse("ꤊꤢ꤬ꤚꤤ꤬ꤞꤢꤨ꤬ ꤔꤣꤧ꤭ꤙꤢ꤬ ꤒꤣ꤬ꤙꤢ꤬ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("โครินธ์ เนอบ่า ต๊าบ่า 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (eky)", () => {
		const samples = [
			"ꤊꤢ꤬ꤚꤤ꤬ꤞꤢꤨ꤬ ꤔꤣꤧ꤭ꤙꤢ꤬ ꤒꤣ꤬ꤙꤢ꤬ 1:1",
			"โครินธ์ เนอบ่า ต๊าบ่า 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (eky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (eky)", () => {
		assert.equal(p.parse("ꤊꤢ꤬ꤜꤢꤪ꤬ꤎꤢꤧ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("โคโลสี 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (eky)", () => {
		const samples = [
			"ꤊꤢ꤬ꤜꤢꤪ꤬ꤎꤢꤧ 1:1",
			"โคโลสี 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (eky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (eky)", () => {
		assert.equal(p.parse("กาลาเทีย 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("ꤊꤢ꤬ꤜꤢ꤬ꤒꤤ 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (eky)", () => {
		const samples = [
			"กาลาเทีย 1:1",
			"ꤊꤢ꤬ꤜꤢ꤬ꤒꤤ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (eky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (eky)", () => {
		assert.equal(p.parse("ꤢꤩꤖꤢꤩꤎꤢꤨ꤬ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("เอเฟซัส 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (eky)", () => {
		const samples = [
			"ꤢꤩꤖꤢꤩꤎꤢꤨ꤬ 1:1",
			"เอเฟซัส 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (eky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (eky)", () => {
		assert.equal(p.parse("ꤖꤤꤜꤤ꤬ꤕꤤ꤬ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ฟีลิบปี 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ฟีลิปปี 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (eky)", () => {
		const samples = [
			"ꤖꤤꤜꤤ꤬ꤕꤤ꤬ 1:1",
			"ฟีลิบปี 1:1",
			"ฟีลิปปี 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (eky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (eky)", () => {
		assert.equal(p.parse("เธสะโลนิกา อาเหร่อเล๊อ ต๊าบ่า 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("ꤞꤢꤩ꤬ꤎꤢ꤬ꤜꤢ꤬ꤔꤤ ꤢ꤬ꤚ꤫ꤣꤧ꤬ꤜꤣ ꤒꤣ꤬ꤙꤢ꤬ 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (eky)", () => {
		const samples = [
			"เธสะโลนิกา อาเหร่อเล๊อ ต๊าบ่า 1:1",
			"ꤞꤢꤩ꤬ꤎꤢ꤬ꤜꤢ꤬ꤔꤤ ꤢ꤬ꤚ꤫ꤣꤧ꤬ꤜꤣ ꤒꤣ꤬ꤙꤢ꤬ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (eky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (eky)", () => {
		assert.equal(p.parse("ꤞꤢꤩ꤬ꤎꤢ꤬ꤜꤢ꤬ꤔꤤ ꤔꤣꤧ꤭ꤙꤢ꤬ ꤒꤣ꤬ꤙꤢ꤬ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("เธสะโลนิกา เนอบ่า ต๊าบ่า 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (eky)", () => {
		const samples = [
			"ꤞꤢꤩ꤬ꤎꤢ꤬ꤜꤢ꤬ꤔꤤ ꤔꤣꤧ꤭ꤙꤢ꤬ ꤒꤣ꤬ꤙꤢ꤬ 1:1",
			"เธสะโลนิกา เนอบ่า ต๊าบ่า 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (eky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (eky)", () => {
		assert.equal(p.parse("ꤒꤤ꤬ꤗꤢ꤬ꤞꤢꤩ꤬ ꤢ꤬ꤚ꤫ꤣꤧ꤬ꤜꤣ ꤒꤣ꤬ꤙꤢ꤬ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("ทิโมธี อาเหร่อเล๊อ ต๊าบ่า 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (eky)", () => {
		const samples = [
			"ꤒꤤ꤬ꤗꤢ꤬ꤞꤢꤩ꤬ ꤢ꤬ꤚ꤫ꤣꤧ꤬ꤜꤣ ꤒꤣ꤬ꤙꤢ꤬ 1:1",
			"ทิโมธี อาเหร่อเล๊อ ต๊าบ่า 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (eky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (eky)", () => {
		assert.equal(p.parse("ꤒꤤ꤬ꤗꤢ꤬ꤞꤢꤩ꤬ ꤔꤣꤧ꤭ꤙꤢ꤬ ꤒꤣ꤬ꤙꤢ꤬ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("ทิโมธี เนอบ่า ต๊าบ่า 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (eky)", () => {
		const samples = [
			"ꤒꤤ꤬ꤗꤢ꤬ꤞꤢꤩ꤬ ꤔꤣꤧ꤭ꤙꤢ꤬ ꤒꤣ꤬ꤙꤢ꤬ 1:1",
			"ทิโมธี เนอบ่า ต๊าบ่า 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (eky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (eky)", () => {
		assert.equal(p.parse("ติตัส 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("ꤒꤤꤒꤢꤨ 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (eky)", () => {
		const samples = [
			"ติตัส 1:1",
			"ꤒꤤꤒꤢꤨ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (eky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (eky)", () => {
		assert.equal(p.parse("ꤖꤤꤜꤢ꤬ꤗꤥ꤬ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ฟีเลโมน 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (eky)", () => {
		const samples = [
			"ꤖꤤꤜꤢ꤬ꤗꤥ꤬ 1:1",
			"ฟีเลโมน 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (eky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (eky)", () => {
		assert.equal(p.parse("ꤟꤤꤙꤚꤢꤨ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ฮีบรู 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (eky)", () => {
		const samples = [
			"ꤟꤤꤙꤚꤢꤨ 1:1",
			"ฮีบรู 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (eky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (eky)", () => {
		assert.equal(p.parse("ꤡꤛꤢꤩ꤭ꤗꤢ꤬ꤎꤣ꤬ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ยากอบ 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (eky)", () => {
		const samples = [
			"ꤡꤛꤢꤩ꤭ꤗꤢ꤬ꤎꤣ꤬ 1:1",
			"ยากอบ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (eky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (eky)", () => {
		assert.equal(p.parse("ꤕꤢꤩ꤬ꤒꤢ꤬ꤚꤢꤨ ꤢ꤬ꤚ꤫ꤣꤧ꤬ꤜꤣ ꤒꤣ꤬ꤙꤢ꤬ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("เปโตร อาเหร่อเล๊อ ต๊าบ่า 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (eky)", () => {
		const samples = [
			"ꤕꤢꤩ꤬ꤒꤢ꤬ꤚꤢꤨ ꤢ꤬ꤚ꤫ꤣꤧ꤬ꤜꤣ ꤒꤣ꤬ꤙꤢ꤬ 1:1",
			"เปโตร อาเหร่อเล๊อ ต๊าบ่า 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (eky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (eky)", () => {
		assert.equal(p.parse("ꤕꤢꤩ꤬ꤒꤢ꤬ꤚꤢꤨ ꤔꤣꤧ꤭ꤙꤢ꤬ ꤒꤣ꤬ꤙꤢ꤬ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("เปโตร เนอบ่า ต๊าบ่า 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (eky)", () => {
		const samples = [
			"ꤕꤢꤩ꤬ꤒꤢ꤬ꤚꤢꤨ ꤔꤣꤧ꤭ꤙꤢ꤬ ꤒꤣ꤬ꤙꤢ꤬ 1:1",
			"เปโตร เนอบ่า ต๊าบ่า 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (eky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (eky)", () => {
		assert.equal(p.parse("ยูดาห์ 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("ꤛꤢꤨꤘꤢ꤬ 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (eky)", () => {
		const samples = [
			"ยูดาห์ 1:1",
			"ꤛꤢꤨꤘꤢ꤬ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (eky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (eky)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("ยอห์น อาเหร่อเล๊อ ต๊าบ่า - ꤛꤥ꤭ꤟꤢ꤬ ꤞꤥ꤭ꤙꤢ꤬ ꤒꤣ꤬ꤙꤢ꤬").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("ยอห์น อาเหร่อเล๊อ ต๊าบ่า – ꤛꤥ꤭ꤟꤢ꤬ ꤞꤥ꤭ꤙꤢ꤬ ꤒꤣ꤬ꤙꤢ꤬").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("ยอห์น อาเหร่อเล๊อ ต๊าบ่า — ꤛꤥ꤭ꤟꤢ꤬ ꤞꤥ꤭ꤙꤢ꤬ ꤒꤣ꤬ꤙꤢ꤬").osis(), "1John.1-3John.1");
	});
});
