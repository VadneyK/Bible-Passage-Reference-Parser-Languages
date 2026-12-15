import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/nod.js";

describe("Localized book Rev (nod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (nod)", () => {
		assert.equal(p.parse("วิวรณ์ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("วว. 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (nod)", () => {
		const samples = [
			"วิวรณ์ 1:1",
			"วว. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (nod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (nod)", () => {
		assert.equal(p.parse("มัทธิว 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("มธ. 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (nod)", () => {
		const samples = [
			"มัทธิว 1:1",
			"มธ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (nod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (nod)", () => {
		assert.equal(p.parse("มาระโก 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("มก. 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (nod)", () => {
		const samples = [
			"มาระโก 1:1",
			"มก. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (nod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (nod)", () => {
		assert.equal(p.parse("ลูก๋า 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("ลก. 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (nod)", () => {
		const samples = [
			"ลูก๋า 1:1",
			"ลก. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (nod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (nod)", () => {
		assert.equal(p.parse("1 ยอห์น 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 ยน. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. ยอห์น 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. ยน. 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (nod)", () => {
		const samples = [
			"1 ยอห์น 1:1",
			"1 ยน. 1:1",
			"1. ยอห์น 1:1",
			"1. ยน. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (nod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (nod)", () => {
		assert.equal(p.parse("2 ยอห์น 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 ยน. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. ยอห์น 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. ยน. 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (nod)", () => {
		const samples = [
			"2 ยอห์น 1:1",
			"2 ยน. 1:1",
			"2. ยอห์น 1:1",
			"2. ยน. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (nod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (nod)", () => {
		assert.equal(p.parse("3 ยอห์น 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 ยน. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. ยอห์น 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. ยน. 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (nod)", () => {
		const samples = [
			"3 ยอห์น 1:1",
			"3 ยน. 1:1",
			"3. ยอห์น 1:1",
			"3. ยน. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (nod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (nod)", () => {
		assert.equal(p.parse("ยอห์น 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ยน. 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (nod)", () => {
		const samples = [
			"ยอห์น 1:1",
			"ยน. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (nod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (nod)", () => {
		assert.equal(p.parse("กิจก๋าน 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("กจ. 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (nod)", () => {
		const samples = [
			"กิจก๋าน 1:1",
			"กจ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (nod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (nod)", () => {
		assert.equal(p.parse("รม. 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("โรม 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (nod)", () => {
		const samples = [
			"รม. 1:1",
			"โรม 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (nod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (nod)", () => {
		assert.equal(p.parse("1 โครินธ์ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 คร. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. โครินธ์ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. คร. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (nod)", () => {
		const samples = [
			"1 โครินธ์ 1:1",
			"1 คร. 1:1",
			"1. โครินธ์ 1:1",
			"1. คร. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (nod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (nod)", () => {
		assert.equal(p.parse("2 โครินธ์ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 คร. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. โครินธ์ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. คร. 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (nod)", () => {
		const samples = [
			"2 โครินธ์ 1:1",
			"2 คร. 1:1",
			"2. โครินธ์ 1:1",
			"2. คร. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (nod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (nod)", () => {
		assert.equal(p.parse("โคโลสี 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("คส. 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (nod)", () => {
		const samples = [
			"โคโลสี 1:1",
			"คส. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (nod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (nod)", () => {
		assert.equal(p.parse("กาลาเทีย 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("กท. 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (nod)", () => {
		const samples = [
			"กาลาเทีย 1:1",
			"กท. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (nod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (nod)", () => {
		assert.equal(p.parse("เอเฟซัส 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("อฟ. 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (nod)", () => {
		const samples = [
			"เอเฟซัส 1:1",
			"อฟ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (nod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (nod)", () => {
		assert.equal(p.parse("ฟีลิปปี 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ฟป. 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (nod)", () => {
		const samples = [
			"ฟีลิปปี 1:1",
			"ฟป. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (nod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (nod)", () => {
		assert.equal(p.parse("1 เธสะโลนิก๋า 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 ธส. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. เธสะโลนิก๋า 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. ธส. 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (nod)", () => {
		const samples = [
			"1 เธสะโลนิก๋า 1:1",
			"1 ธส. 1:1",
			"1. เธสะโลนิก๋า 1:1",
			"1. ธส. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (nod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (nod)", () => {
		assert.equal(p.parse("2 เธสะโลนิก๋า 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 ธส. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. เธสะโลนิก๋า 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. ธส. 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (nod)", () => {
		const samples = [
			"2 เธสะโลนิก๋า 1:1",
			"2 ธส. 1:1",
			"2. เธสะโลนิก๋า 1:1",
			"2. ธส. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (nod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (nod)", () => {
		assert.equal(p.parse("1 ทิโมธี 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 ทธ. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. ทิโมธี 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. ทธ. 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (nod)", () => {
		const samples = [
			"1 ทิโมธี 1:1",
			"1 ทธ. 1:1",
			"1. ทิโมธี 1:1",
			"1. ทธ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (nod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (nod)", () => {
		assert.equal(p.parse("2 ทิโมธี 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 ทธ. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. ทิโมธี 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. ทธ. 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (nod)", () => {
		const samples = [
			"2 ทิโมธี 1:1",
			"2 ทธ. 1:1",
			"2. ทิโมธี 1:1",
			"2. ทธ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (nod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (nod)", () => {
		assert.equal(p.parse("ทิตัส 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("ทต. 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (nod)", () => {
		const samples = [
			"ทิตัส 1:1",
			"ทต. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (nod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (nod)", () => {
		assert.equal(p.parse("ฟีเลโมน 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ฟม. 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (nod)", () => {
		const samples = [
			"ฟีเลโมน 1:1",
			"ฟม. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (nod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (nod)", () => {
		assert.equal(p.parse("ฮีบรู 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ฮบ. 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (nod)", () => {
		const samples = [
			"ฮีบรู 1:1",
			"ฮบ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (nod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (nod)", () => {
		assert.equal(p.parse("ยากอบ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ยก. 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (nod)", () => {
		const samples = [
			"ยากอบ 1:1",
			"ยก. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (nod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (nod)", () => {
		assert.equal(p.parse("1 เปโตร 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 ปต. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. เปโตร 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. ปต. 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (nod)", () => {
		const samples = [
			"1 เปโตร 1:1",
			"1 ปต. 1:1",
			"1. เปโตร 1:1",
			"1. ปต. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (nod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (nod)", () => {
		assert.equal(p.parse("2 เปโตร 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 ปต. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. เปโตร 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. ปต. 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (nod)", () => {
		const samples = [
			"2 เปโตร 1:1",
			"2 ปต. 1:1",
			"2. เปโตร 1:1",
			"2. ปต. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (nod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (nod)", () => {
		assert.equal(p.parse("ยูดา 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("ยด. 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (nod)", () => {
		const samples = [
			"ยูดา 1:1",
			"ยด. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (nod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (nod)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 ยอห์น - 3 ยอห์น").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 ยอห์น – 3 ยอห์น").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 ยอห์น — 3 ยอห์น").osis(), "1John.1-3John.1");
	});
});
