import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/prt.js";

describe("Localized book Gen (prt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (prt)", () => {
		assert.equal(p.parse("เกาตีนา 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("กตน. 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (prt)", () => {
		const samples = [
			"เกาตีนา 1:1",
			"กตน. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (prt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (prt)", () => {
		assert.equal(p.parse("อิซราเอล ญาย 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("อซญ. 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (prt)", () => {
		const samples = [
			"อิซราเอล ญาย 1:1",
			"อซญ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (prt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (prt)", () => {
		assert.equal(p.parse("อุ ตี แลง 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("อตล. 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (prt)", () => {
		const samples = [
			"อุ ตี แลง 1:1",
			"อตล. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (prt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (prt)", () => {
		assert.equal(p.parse("เยซู โตะ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("ยซต. 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (prt)", () => {
		const samples = [
			"เยซู โตะ 1:1",
			"ยซต. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (prt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (prt)", () => {
		assert.equal(p.parse("รูด 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (prt)", () => {
		const samples = [
			"รูด 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (prt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (prt)", () => {
		assert.equal(p.parse("โยนา 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("ยน 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (prt)", () => {
		const samples = [
			"โยนา 1:1",
			"ยน 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (prt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (prt)", () => {
		assert.equal(p.parse("มัดทิว 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("มท. 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (prt)", () => {
		const samples = [
			"มัดทิว 1:1",
			"มท. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (prt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (prt)", () => {
		assert.equal(p.parse("มาระโก 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (prt)", () => {
		const samples = [
			"มาระโก 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (prt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (prt)", () => {
		assert.equal(p.parse("ลูกา 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("ลก. 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (prt)", () => {
		const samples = [
			"ลูกา 1:1",
			"ลก. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (prt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (prt)", () => {
		assert.equal(p.parse("1 ยน. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 ยอน 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. ยน. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. ยอน 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (prt)", () => {
		const samples = [
			"1 ยน. 1:1",
			"1 ยอน 1:1",
			"1. ยน. 1:1",
			"1. ยอน 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (prt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (prt)", () => {
		assert.equal(p.parse("2 ยน. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 ยอน 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. ยน. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. ยอน 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (prt)", () => {
		const samples = [
			"2 ยน. 1:1",
			"2 ยอน 1:1",
			"2. ยน. 1:1",
			"2. ยอน 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (prt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (prt)", () => {
		assert.equal(p.parse("3 ยน. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 ยอน 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. ยน. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. ยอน 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (prt)", () => {
		const samples = [
			"3 ยน. 1:1",
			"3 ยอน 1:1",
			"3. ยน. 1:1",
			"3. ยอน 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (prt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (prt)", () => {
		assert.equal(p.parse("ยอน 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (prt)", () => {
		const samples = [
			"ยอน 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (prt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (prt)", () => {
		assert.equal(p.parse("ตัวแทน 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("ตยซ. 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (prt)", () => {
		const samples = [
			"ตัวแทน 1:1",
			"ตยซ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (prt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (prt)", () => {
		assert.equal(p.parse("รม. 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("โรม 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (prt)", () => {
		const samples = [
			"รม. 1:1",
			"โรม 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (prt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (prt)", () => {
		assert.equal(p.parse("1 โคริน 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 โคร. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. โคริน 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. โคร. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (prt)", () => {
		const samples = [
			"1 โคริน 1:1",
			"1 โคร. 1:1",
			"1. โคริน 1:1",
			"1. โคร. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (prt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (prt)", () => {
		assert.equal(p.parse("2 โคริน 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 โคร. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. โคริน 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. โคร. 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (prt)", () => {
		const samples = [
			"2 โคริน 1:1",
			"2 โคร. 1:1",
			"2. โคริน 1:1",
			"2. โคร. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (prt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (prt)", () => {
		assert.equal(p.parse("โคโลซี 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("คลซ. 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (prt)", () => {
		const samples = [
			"โคโลซี 1:1",
			"คลซ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (prt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (prt)", () => {
		assert.equal(p.parse("กาลาเทีย 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("กลท. 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (prt)", () => {
		const samples = [
			"กาลาเทีย 1:1",
			"กลท. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (prt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (prt)", () => {
		assert.equal(p.parse("เอเฟซัด 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("อฟซ. 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (prt)", () => {
		const samples = [
			"เอเฟซัด 1:1",
			"อฟซ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (prt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (prt)", () => {
		assert.equal(p.parse("ฟีลิบปี 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ฟลป. 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (prt)", () => {
		const samples = [
			"ฟีลิบปี 1:1",
			"ฟลป. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (prt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (prt)", () => {
		assert.equal(p.parse("1 เทซะโลนิกา 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 ทซก. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. เทซะโลนิกา 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. ทซก. 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (prt)", () => {
		const samples = [
			"1 เทซะโลนิกา 1:1",
			"1 ทซก. 1:1",
			"1. เทซะโลนิกา 1:1",
			"1. ทซก. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (prt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (prt)", () => {
		assert.equal(p.parse("2 เทซะโลนิกา 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 ทซก. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. เทซะโลนิกา 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. ทซก. 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (prt)", () => {
		const samples = [
			"2 เทซะโลนิกา 1:1",
			"2 ทซก. 1:1",
			"2. เทซะโลนิกา 1:1",
			"2. ทซก. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (prt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (prt)", () => {
		assert.equal(p.parse("1 ทิโมที 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 ทมท 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. ทิโมที 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. ทมท 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (prt)", () => {
		const samples = [
			"1 ทิโมที 1:1",
			"1 ทมท 1:1",
			"1. ทิโมที 1:1",
			"1. ทมท 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (prt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (prt)", () => {
		assert.equal(p.parse("2 ทิโมที 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 ทมท. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. ทิโมที 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. ทมท. 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (prt)", () => {
		const samples = [
			"2 ทิโมที 1:1",
			"2 ทมท. 1:1",
			"2. ทิโมที 1:1",
			"2. ทมท. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (prt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (prt)", () => {
		assert.equal(p.parse("ทีตัด 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("ทต. 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (prt)", () => {
		const samples = [
			"ทีตัด 1:1",
			"ทต. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (prt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (prt)", () => {
		assert.equal(p.parse("ฟีลีโมน 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ฟลม. 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (prt)", () => {
		const samples = [
			"ฟีลีโมน 1:1",
			"ฟลม. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (prt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (prt)", () => {
		assert.equal(p.parse("ฮีบรู 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ฮบ. 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (prt)", () => {
		const samples = [
			"ฮีบรู 1:1",
			"ฮบ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (prt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (prt)", () => {
		assert.equal(p.parse("ยากอบ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ยก. 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (prt)", () => {
		const samples = [
			"ยากอบ 1:1",
			"ยก. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (prt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (prt)", () => {
		assert.equal(p.parse("1 เปโตร 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 ปต. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. เปโตร 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. ปต. 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (prt)", () => {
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
describe("Localized book 2Pet (prt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (prt)", () => {
		assert.equal(p.parse("2 เปโตร 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 ปต. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. เปโตร 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. ปต. 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (prt)", () => {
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
describe("Localized book Jude (prt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (prt)", () => {
		assert.equal(p.parse("ยูดา 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("ยด. 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (prt)", () => {
		const samples = [
			"ยูดา 1:1",
			"ยด. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (prt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (prt)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 ยน. - 3 ยน.").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 ยน. – 3 ยน.").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 ยน. — 3 ยน.").osis(), "1John.1-3John.1");
	});
});
