import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/bzi.js";

describe("Localized book Rev (bzi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (bzi)", () => {
		assert.equal(p.parse("วิวรณ์ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("วว. 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (bzi)", () => {
		const samples = [
			"วิวรณ์ 1:1",
			"วว. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (bzi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (bzi)", () => {
		assert.equal(p.parse("มัทธิว 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("มธ. 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (bzi)", () => {
		const samples = [
			"มัทธิว 1:1",
			"มธ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (bzi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (bzi)", () => {
		assert.equal(p.parse("มาระโก 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("มก. 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (bzi)", () => {
		const samples = [
			"มาระโก 1:1",
			"มก. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (bzi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (bzi)", () => {
		assert.equal(p.parse("ลูกา 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("ลก. 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (bzi)", () => {
		const samples = [
			"ลูกา 1:1",
			"ลก. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (bzi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (bzi)", () => {
		assert.equal(p.parse("1 ยอห์น 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 ยน. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. ยอห์น 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. ยน. 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (bzi)", () => {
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
describe("Localized book 2John (bzi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (bzi)", () => {
		assert.equal(p.parse("2 ยอห์น 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 ยน. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. ยอห์น 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. ยน. 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (bzi)", () => {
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
describe("Localized book 3John (bzi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (bzi)", () => {
		assert.equal(p.parse("3 ยอห์น 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 ยน. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. ยอห์น 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. ยน. 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (bzi)", () => {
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
describe("Localized book John (bzi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (bzi)", () => {
		assert.equal(p.parse("ยอห์น 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ยน. 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (bzi)", () => {
		const samples = [
			"ยอห์น 1:1",
			"ยน. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (bzi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (bzi)", () => {
		assert.equal(p.parse("กิจการ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("กจ. 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (bzi)", () => {
		const samples = [
			"กิจการ 1:1",
			"กจ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (bzi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (bzi)", () => {
		assert.equal(p.parse("รม. 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("โรม 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (bzi)", () => {
		const samples = [
			"รม. 1:1",
			"โรม 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (bzi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (bzi)", () => {
		assert.equal(p.parse("1 โครินธ์ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 คธ. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. โครินธ์ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. คธ. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (bzi)", () => {
		const samples = [
			"1 โครินธ์ 1:1",
			"1 คธ. 1:1",
			"1. โครินธ์ 1:1",
			"1. คธ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (bzi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (bzi)", () => {
		assert.equal(p.parse("2 โครินธ์ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 คร. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. โครินธ์ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. คร. 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (bzi)", () => {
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
describe("Localized book Col (bzi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (bzi)", () => {
		assert.equal(p.parse("โคโลสี 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("คส. 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (bzi)", () => {
		const samples = [
			"โคโลสี 1:1",
			"คส. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (bzi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (bzi)", () => {
		assert.equal(p.parse("กาลาเทีย 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("กท. 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (bzi)", () => {
		const samples = [
			"กาลาเทีย 1:1",
			"กท. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (bzi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (bzi)", () => {
		assert.equal(p.parse("เอเฟซัส 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("อฟ. 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (bzi)", () => {
		const samples = [
			"เอเฟซัส 1:1",
			"อฟ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (bzi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (bzi)", () => {
		assert.equal(p.parse("ฟีลิปปี 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ฟป. 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (bzi)", () => {
		const samples = [
			"ฟีลิปปี 1:1",
			"ฟป. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (bzi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (bzi)", () => {
		assert.equal(p.parse("1 เธสะ‌โลนิกา 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. เธสะ‌โลนิกา 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1ธส. 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (bzi)", () => {
		const samples = [
			"1 เธสะ‌โลนิกา 1:1",
			"1. เธสะ‌โลนิกา 1:1",
			"1ธส. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (bzi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (bzi)", () => {
		assert.equal(p.parse("2 เธสะโลนิกา 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 ธส. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. เธสะโลนิกา 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. ธส. 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (bzi)", () => {
		const samples = [
			"2 เธสะโลนิกา 1:1",
			"2 ธส. 1:1",
			"2. เธสะโลนิกา 1:1",
			"2. ธส. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (bzi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (bzi)", () => {
		assert.equal(p.parse("1 ทิโมธี 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 ทธ. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. ทิโมธี 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. ทธ. 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (bzi)", () => {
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
describe("Localized book 2Tim (bzi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (bzi)", () => {
		assert.equal(p.parse("2 ทิโมธี 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 ทธ. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. ทิโมธี 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. ทธ. 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (bzi)", () => {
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
describe("Localized book Titus (bzi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (bzi)", () => {
		assert.equal(p.parse("ทิตัส 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("ทต. 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (bzi)", () => {
		const samples = [
			"ทิตัส 1:1",
			"ทต. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (bzi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (bzi)", () => {
		assert.equal(p.parse("ฟีเลโมน 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ฟม. 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (bzi)", () => {
		const samples = [
			"ฟีเลโมน 1:1",
			"ฟม. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (bzi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (bzi)", () => {
		assert.equal(p.parse("ฮีบรู 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ฮบ. 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (bzi)", () => {
		const samples = [
			"ฮีบรู 1:1",
			"ฮบ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (bzi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (bzi)", () => {
		assert.equal(p.parse("ยากอบ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ยก. 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (bzi)", () => {
		const samples = [
			"ยากอบ 1:1",
			"ยก. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (bzi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (bzi)", () => {
		assert.equal(p.parse("1 เปโตร 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 ปต. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. เปโตร 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. ปต. 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (bzi)", () => {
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
describe("Localized book 2Pet (bzi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (bzi)", () => {
		assert.equal(p.parse("2 เปโตร 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 ปต. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. เปโตร 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. ปต. 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (bzi)", () => {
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
describe("Localized book Jude (bzi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (bzi)", () => {
		assert.equal(p.parse("ยูดา 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("ยด. 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (bzi)", () => {
		const samples = [
			"ยูดา 1:1",
			"ยด. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (bzi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (bzi)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 ยอห์น - 3 ยอห์น").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 ยอห์น – 3 ยอห์น").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 ยอห์น — 3 ยอห์น").osis(), "1John.1-3John.1");
	});
});
