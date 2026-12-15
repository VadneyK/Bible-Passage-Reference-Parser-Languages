import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/tha.js";

describe("Localized book John (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (tha)", () => {
		assert.equal(p.parse("โย​ฮัน 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ยอห์น 1:1").osis(), "John.1.1");
		assert.equal(p.parse("พระวรสารนักบุญจอห์น 1:1").osis(), "John.1.1");
		assert.equal(p.parse("John 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ยน 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ยฮ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (tha)", () => {
		const samples = [
			"โย​ฮัน 1:1",
			"ยอห์น 1:1",
			"พระวรสารนักบุญจอห์น 1:1",
			"John 1:1",
			"ยน 1:1",
			"ยฮ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gen (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (tha)", () => {
		assert.equal(p.parse("ปฐมกาล 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gen 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("ปฐก 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("หน​ังสือปฐมกาล 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("เยเนซิศ 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (tha)", () => {
		const samples = [
			"ปฐมกาล 1:1",
			"Gen 1:1",
			"ปฐก 1:1",
			"หน​ังสือปฐมกาล 1:1",
			"เยเนซิศ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (tha)", () => {
		assert.equal(p.parse("Exod 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("อพยพ 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("อพย 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("หน​ังสืออพยพ 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("เอ็ก​โซ​โด 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (tha)", () => {
		const samples = [
			"Exod 1:1",
			"อพยพ 1:1",
			"อพย 1:1",
			"หน​ังสืออพยพ 1:1",
			"เอ็ก​โซ​โด 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bel (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bel (tha)", () => {
		assert.equal(p.parse("Bel 1:1").osis(), "Bel.1.1");
	});
	it("should report the position of the whole reference: Bel (tha)", () => {
		const samples = [
			"Bel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (tha)", () => {
		assert.equal(p.parse("เลวีนิติ 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lev 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("ลนต 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("หน​ังสือเลวี​นิติ 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("เลวีติ​โก 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (tha)", () => {
		const samples = [
			"เลวีนิติ 1:1",
			"Lev 1:1",
			"ลนต 1:1",
			"หน​ังสือเลวี​นิติ 1:1",
			"เลวีติ​โก 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (tha)", () => {
		assert.equal(p.parse("กันดารวิถี 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Num 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("กดว 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("อาฤธโม 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (tha)", () => {
		const samples = [
			"กันดารวิถี 1:1",
			"Num 1:1",
			"กดว 1:1",
			"อาฤธโม 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (tha)", () => {
		assert.equal(p.parse("บุตรสิรา 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Sir 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (tha)", () => {
		const samples = [
			"บุตรสิรา 1:1",
			"Sir 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (tha)", () => {
		assert.equal(p.parse("ปรีชาญาณ 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Wis 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (tha)", () => {
		const samples = [
			"ปรีชาญาณ 1:1",
			"Wis 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (tha)", () => {
		assert.equal(p.parse("บทเพลงคร่ำครวญ 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("เพลงคร่ำครวญ 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Lam 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("พคค 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("บทเพลง_ร้องทุกข์ 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("บทเพลง​ร้องทุกข์​ 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (tha)", () => {
		const samples = [
			"บทเพลงคร่ำครวญ 1:1",
			"เพลงคร่ำครวญ 1:1",
			"Lam 1:1",
			"พคค 1:1",
			"บทเพลง_ร้องทุกข์ 1:1",
			"บทเพลง​ร้องทุกข์​ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book EpJer (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: EpJer (tha)", () => {
		assert.equal(p.parse("EpJer 1:1").osis(), "EpJer.1.1");
	});
	it("should report the position of the whole reference: EpJer (tha)", () => {
		const samples = [
			"EpJer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (tha)", () => {
		assert.equal(p.parse("วิวรณ์ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Rev 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("วว 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("หน​ังสือวิวรณ์ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (tha)", () => {
		const samples = [
			"วิวรณ์ 1:1",
			"Rev 1:1",
			"วว 1:1",
			"หน​ังสือวิวรณ์ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrMan (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrMan (tha)", () => {
		assert.equal(p.parse("PrMan 1:1").osis(), "PrMan.1.1");
	});
	it("should report the position of the whole reference: PrMan (tha)", () => {
		const samples = [
			"PrMan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (tha)", () => {
		assert.equal(p.parse("เฉลย​ธรรม​บัญญัติ 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("เฉลยธรรมบัญญัติ 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deut 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("ฉธบ 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("หน​ังสือพระราชบัญญั​ติ 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("พระบัญญัติ 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("พระราชบัญญัติ 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (tha)", () => {
		const samples = [
			"เฉลย​ธรรม​บัญญัติ 1:1",
			"เฉลยธรรมบัญญัติ 1:1",
			"Deut 1:1",
			"ฉธบ 1:1",
			"หน​ังสือพระราชบัญญั​ติ 1:1",
			"พระบัญญัติ 1:1",
			"พระราชบัญญัติ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (tha)", () => {
		assert.equal(p.parse("โยชูวา 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Josh 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("ยชว 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("ยะโฮซูอะ 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (tha)", () => {
		const samples = [
			"โยชูวา 1:1",
			"Josh 1:1",
			"ยชว 1:1",
			"ยะโฮซูอะ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (tha)", () => {
		assert.equal(p.parse("ผู้วินิจฉัย 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Judg 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("วนฉ 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("ผู้​วินิจฉัย 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("วินิจฉัย 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (tha)", () => {
		const samples = [
			"ผู้วินิจฉัย 1:1",
			"Judg 1:1",
			"วนฉ 1:1",
			"ผู้​วินิจฉัย 1:1",
			"วินิจฉัย 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (tha)", () => {
		assert.equal(p.parse("นางรูธ 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Ruth 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("นรธ 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("ประวัติ​นาง​รูธ 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("รูธ 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (tha)", () => {
		const samples = [
			"นางรูธ 1:1",
			"Ruth 1:1",
			"นรธ 1:1",
			"ประวัติ​นาง​รูธ 1:1",
			"รูธ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Esd (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Esd (tha)", () => {
		assert.equal(p.parse("1Esd 1:1").osis(), "1Esd.1.1");
	});
	it("should report the position of the whole reference: 1Esd (tha)", () => {
		const samples = [
			"1Esd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Esd (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Esd (tha)", () => {
		assert.equal(p.parse("2Esd 1:1").osis(), "2Esd.1.1");
	});
	it("should report the position of the whole reference: 2Esd (tha)", () => {
		const samples = [
			"2Esd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (tha)", () => {
		assert.equal(p.parse("อิสยาห์ 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isa 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("อสย 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("หน​ังสื​ออ​ิสยาห์ 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("ยะ​ซา​ยา 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (tha)", () => {
		const samples = [
			"อิสยาห์ 1:1",
			"Isa 1:1",
			"อสย 1:1",
			"หน​ังสื​ออ​ิสยาห์ 1:1",
			"ยะ​ซา​ยา 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (tha)", () => {
		assert.equal(p.parse("1 ซามูเอล 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 ซมอ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. ซามูเอล 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. ซมอ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("ซา​มูเอล​ฉะ​บับ​ต้น 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (tha)", () => {
		const samples = [
			"1 ซามูเอล 1:1",
			"1 ซมอ 1:1",
			"1. ซามูเอล 1:1",
			"1. ซมอ 1:1",
			"1Sam 1:1",
			"ซา​มูเอล​ฉะ​บับ​ต้น 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (tha)", () => {
		assert.equal(p.parse("2 ซามูเอล 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 ซมอ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. ซามูเอล 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. ซมอ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("ซา​มูเอล​ฉะ​บับ​สอง 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (tha)", () => {
		const samples = [
			"2 ซามูเอล 1:1",
			"2 ซมอ 1:1",
			"2. ซามูเอล 1:1",
			"2. ซมอ 1:1",
			"2Sam 1:1",
			"ซา​มูเอล​ฉะ​บับ​สอง 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (tha)", () => {
		assert.equal(p.parse("1 พงศ์กษัตริย์ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 พกษ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. พงศ์กษัตริย์ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. พกษ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Kgs 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 พงศ์​กษัตริย์ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("พงศาวดาร​กษัตริย์​ฉะ​บับ​ต้น 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (tha)", () => {
		const samples = [
			"1 พงศ์กษัตริย์ 1:1",
			"1 พกษ 1:1",
			"1. พงศ์กษัตริย์ 1:1",
			"1. พกษ 1:1",
			"1Kgs 1:1",
			"1 พงศ์​กษัตริย์ 1:1",
			"พงศาวดาร​กษัตริย์​ฉะ​บับ​ต้น 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (tha)", () => {
		assert.equal(p.parse("2 พงศ์กษัตริย์ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 พกษ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. พงศ์กษัตริย์ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. พกษ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Kgs 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 พงศ์​กษัตริย์ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("พงศาวดาร​กษัตริย์​ฉะ​บับ​สอง 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (tha)", () => {
		const samples = [
			"2 พงศ์กษัตริย์ 1:1",
			"2 พกษ 1:1",
			"2. พงศ์กษัตริย์ 1:1",
			"2. พกษ 1:1",
			"2Kgs 1:1",
			"2 พงศ์​กษัตริย์ 1:1",
			"พงศาวดาร​กษัตริย์​ฉะ​บับ​สอง 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (tha)", () => {
		assert.equal(p.parse("1 พงศาวดาร 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 พศด 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. พงศาวดาร 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. พศด 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Chr 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("โค​รนิ​กา​ฉะ​บับ​ต้น 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (tha)", () => {
		const samples = [
			"1 พงศาวดาร 1:1",
			"1 พศด 1:1",
			"1. พงศาวดาร 1:1",
			"1. พศด 1:1",
			"1Chr 1:1",
			"โค​รนิ​กา​ฉะ​บับ​ต้น 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (tha)", () => {
		assert.equal(p.parse("2 พงศาวดาร 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 พศด 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. พงศาวดาร 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. พศด 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Chr 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("โค​รนิ​กา​ฉะ​บับ​สอง 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (tha)", () => {
		const samples = [
			"2 พงศาวดาร 1:1",
			"2 พศด 1:1",
			"2. พงศาวดาร 1:1",
			"2. พศด 1:1",
			"2Chr 1:1",
			"โค​รนิ​กา​ฉะ​บับ​สอง 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (tha)", () => {
		assert.equal(p.parse("เอสรา 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezra 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("อสร 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("​เอษ​รา 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (tha)", () => {
		const samples = [
			"เอสรา 1:1",
			"Ezra 1:1",
			"อสร 1:1",
			"​เอษ​รา 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (tha)", () => {
		assert.equal(p.parse("เนหะมีย์ 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("นหม 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("เนหะมียาห์ 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("​นะ​เฮ​ม​ยา 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (tha)", () => {
		const samples = [
			"เนหะมีย์ 1:1",
			"Neh 1:1",
			"นหม 1:1",
			"เนหะมียาห์ 1:1",
			"​นะ​เฮ​ม​ยา 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book GkEsth (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (tha)", () => {
		assert.equal(p.parse("GkEsth 1:1").osis(), "GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (tha)", () => {
		const samples = [
			"GkEsth 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (tha)", () => {
		assert.equal(p.parse("เอสเธอร์ 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Esth 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("อสธ 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("เอศ​เธ​ระ 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (tha)", () => {
		const samples = [
			"เอสเธอร์ 1:1",
			"Esth 1:1",
			"อสธ 1:1",
			"เอศ​เธ​ระ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (tha)", () => {
		assert.equal(p.parse("Job 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("โยบ 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (tha)", () => {
		const samples = [
			"Job 1:1",
			"โยบ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (tha)", () => {
		assert.equal(p.parse("บทเพลงสรรเสริญ 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("เพลงสดุดี 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("สดุดี 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("สดด 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Ps 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (tha)", () => {
		const samples = [
			"บทเพลงสรรเสริญ 1:1",
			"เพลงสดุดี 1:1",
			"สดุดี 1:1",
			"สดด 1:1",
			"Ps 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrAzar (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrAzar (tha)", () => {
		assert.equal(p.parse("PrAzar 1:1").osis(), "PrAzar.1.1");
	});
	it("should report the position of the whole reference: PrAzar (tha)", () => {
		const samples = [
			"PrAzar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (tha)", () => {
		assert.equal(p.parse("สุภาษิต 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Prov 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("สภษ 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (tha)", () => {
		const samples = [
			"สุภาษิต 1:1",
			"Prov 1:1",
			"สภษ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (tha)", () => {
		assert.equal(p.parse("ปัญญาจารย์ 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eccl 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("ปญจ 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("หน​ังสือปัญญาจารย์ 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("ท่าน​ผู้ประกาศ 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (tha)", () => {
		const samples = [
			"ปัญญาจารย์ 1:1",
			"Eccl 1:1",
			"ปญจ 1:1",
			"หน​ังสือปัญญาจารย์ 1:1",
			"ท่าน​ผู้ประกาศ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book SgThree (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: SgThree (tha)", () => {
		assert.equal(p.parse("SgThree 1:1").osis(), "SgThree.1.1");
	});
	it("should report the position of the whole reference: SgThree (tha)", () => {
		const samples = [
			"SgThree 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (tha)", () => {
		assert.equal(p.parse("เพลงซาโลมอน 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("เพลงโซโลมอน 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Song 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("พซม 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("บทเพลง_ไพเราะ 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("เพลง​ไพเราะ​ 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (tha)", () => {
		const samples = [
			"เพลงซาโลมอน 1:1",
			"เพลงโซโลมอน 1:1",
			"Song 1:1",
			"พซม 1:1",
			"บทเพลง_ไพเราะ 1:1",
			"เพลง​ไพเราะ​ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (tha)", () => {
		assert.equal(p.parse("เยเรมียาห์ 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("เยเรมีย์ 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("ยรม 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("ยิ​ระ​มะ​ยา 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (tha)", () => {
		const samples = [
			"เยเรมียาห์ 1:1",
			"เยเรมีย์ 1:1",
			"Jer 1:1",
			"ยรม 1:1",
			"ยิ​ระ​มะ​ยา 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (tha)", () => {
		assert.equal(p.parse("เอเสเคียล 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezek 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("อสค 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("เอเสเคี​ยล 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("ยะเอศเคล 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (tha)", () => {
		const samples = [
			"เอเสเคียล 1:1",
			"Ezek 1:1",
			"อสค 1:1",
			"เอเสเคี​ยล 1:1",
			"ยะเอศเคล 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (tha)", () => {
		assert.equal(p.parse("ดาเนียล 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("ดนล 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("ดาเนี​ยล 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("ดานิเอล 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (tha)", () => {
		const samples = [
			"ดาเนียล 1:1",
			"Dan 1:1",
			"ดนล 1:1",
			"ดาเนี​ยล 1:1",
			"ดานิเอล 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (tha)", () => {
		assert.equal(p.parse("โฮเชยาห์ 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("โฮเชยา 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("ฮชย 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("​โฮ​เซ​อา 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (tha)", () => {
		const samples = [
			"โฮเชยาห์ 1:1",
			"โฮเชยา 1:1",
			"Hos 1:1",
			"ฮชย 1:1",
			"​โฮ​เซ​อา 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (tha)", () => {
		assert.equal(p.parse("โยเอล 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Joel 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("ยอล 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (tha)", () => {
		const samples = [
			"โยเอล 1:1",
			"Joel 1:1",
			"ยอล 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (tha)", () => {
		assert.equal(p.parse("อาโมส 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amos 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("อมส 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("อา​โม​ส 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (tha)", () => {
		const samples = [
			"อาโมส 1:1",
			"Amos 1:1",
			"อมส 1:1",
			"อา​โม​ส 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (tha)", () => {
		assert.equal(p.parse("โอบาดีย์ 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("โอบาดีห์ 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obad 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("อบด 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("โอบาดียาห์ 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("โอ​บัด​ยา 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (tha)", () => {
		const samples = [
			"โอบาดีย์ 1:1",
			"โอบาดีห์ 1:1",
			"Obad 1:1",
			"อบด 1:1",
			"โอบาดียาห์ 1:1",
			"โอ​บัด​ยา 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (tha)", () => {
		assert.equal(p.parse("โยนาห์ 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jonah 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("ยนา 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("โย​นา 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (tha)", () => {
		const samples = [
			"โยนาห์ 1:1",
			"Jonah 1:1",
			"ยนา 1:1",
			"โย​นา 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (tha)", () => {
		assert.equal(p.parse("มีคาห์ 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mic 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("มคา 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("มี​คาห์ 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("มี​คา 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (tha)", () => {
		const samples = [
			"มีคาห์ 1:1",
			"Mic 1:1",
			"มคา 1:1",
			"มี​คาห์ 1:1",
			"มี​คา 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (tha)", () => {
		assert.equal(p.parse("นาฮูม 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("นฮม 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("นา​ฮูม 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (tha)", () => {
		const samples = [
			"นาฮูม 1:1",
			"Nah 1:1",
			"นฮม 1:1",
			"นา​ฮูม 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (tha)", () => {
		assert.equal(p.parse("ฮาบากุก 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("ฮบก 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("ฮะ​บาฆูค 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (tha)", () => {
		const samples = [
			"ฮาบากุก 1:1",
			"Hab 1:1",
			"ฮบก 1:1",
			"ฮะ​บาฆูค 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (tha)", () => {
		assert.equal(p.parse("เศฟันยาห์ 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zeph 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("ศฟย 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("ซะ​ฟัน​ยา 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (tha)", () => {
		const samples = [
			"เศฟันยาห์ 1:1",
			"Zeph 1:1",
			"ศฟย 1:1",
			"ซะ​ฟัน​ยา 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (tha)", () => {
		assert.equal(p.parse("ฮักกัย 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("ฮกก 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("ฮั​กก​ัย 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("ฮา​ฆี 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (tha)", () => {
		const samples = [
			"ฮักกัย 1:1",
			"Hag 1:1",
			"ฮกก 1:1",
			"ฮั​กก​ัย 1:1",
			"ฮา​ฆี 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (tha)", () => {
		assert.equal(p.parse("เศคาริยาห์ 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zech 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("ศคย 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("เศคาริ​ยา 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("ซะ​คา​ระ​ยา 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (tha)", () => {
		const samples = [
			"เศคาริยาห์ 1:1",
			"Zech 1:1",
			"ศคย 1:1",
			"เศคาริ​ยา 1:1",
			"ซะ​คา​ระ​ยา 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (tha)", () => {
		assert.equal(p.parse("มาลาคี 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("มลค 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("มาลา​คี 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (tha)", () => {
		const samples = [
			"มาลาคี 1:1",
			"Mal 1:1",
			"มลค 1:1",
			"มาลา​คี 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (tha)", () => {
		assert.equal(p.parse("พระวรสารนักบุญแม็ทธิว 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("มัทธิว 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matt 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("มธ 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("มัดธาย 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (tha)", () => {
		const samples = [
			"พระวรสารนักบุญแม็ทธิว 1:1",
			"มัทธิว 1:1",
			"Matt 1:1",
			"มธ 1:1",
			"มัดธาย 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (tha)", () => {
		assert.equal(p.parse("พระวรสารนักบุญมาร์ค 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("มาระโก 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("มก 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("มาระ​โก 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (tha)", () => {
		const samples = [
			"พระวรสารนักบุญมาร์ค 1:1",
			"มาระโก 1:1",
			"Mark 1:1",
			"มก 1:1",
			"มาระ​โก 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (tha)", () => {
		assert.equal(p.parse("พระวรสารนักบุญลูค 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luke 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("ลูกา 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("ลก 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("ลู​กา 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (tha)", () => {
		const samples = [
			"พระวรสารนักบุญลูค 1:1",
			"Luke 1:1",
			"ลูกา 1:1",
			"ลก 1:1",
			"ลู​กา 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (tha)", () => {
		assert.equal(p.parse("1 ยอห์น 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1John 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 ยน 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. ยอห์น 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("โย​ฮัน​ฉะบับ​ต้น 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (tha)", () => {
		const samples = [
			"1 ยอห์น 1:1",
			"1John 1:1",
			"1 ยน 1:1",
			"1. ยอห์น 1:1",
			"โย​ฮัน​ฉะบับ​ต้น 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (tha)", () => {
		assert.equal(p.parse("2 ยอห์น 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2John 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 ยน 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. ยอห์น 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("โย​ฮัน​ฉะบับ​สอง 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (tha)", () => {
		const samples = [
			"2 ยอห์น 1:1",
			"2John 1:1",
			"2 ยน 1:1",
			"2. ยอห์น 1:1",
			"โย​ฮัน​ฉะบับ​สอง 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (tha)", () => {
		assert.equal(p.parse("3 ยอห์น 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3John 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 ยน 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. ยอห์น 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("โย​ฮัน​ฉะบับ​สาม 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (tha)", () => {
		const samples = [
			"3 ยอห์น 1:1",
			"3John 1:1",
			"3 ยน 1:1",
			"3. ยอห์น 1:1",
			"โย​ฮัน​ฉะบับ​สาม 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (tha)", () => {
		assert.equal(p.parse("กิจการ​ของ​อัครทูต 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("กิจการของอัครทูต 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("กิจการ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Acts 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("กจ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("หน​ังสื​อก​ิจการ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (tha)", () => {
		const samples = [
			"กิจการ​ของ​อัครทูต 1:1",
			"กิจการของอัครทูต 1:1",
			"กิจการ 1:1",
			"Acts 1:1",
			"กจ 1:1",
			"หน​ังสื​อก​ิจการ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (tha)", () => {
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("โรม 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("รม 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("หน​ังสือโรม 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (tha)", () => {
		const samples = [
			"Rom 1:1",
			"โรม 1:1",
			"รม 1:1",
			"หน​ังสือโรม 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (tha)", () => {
		assert.equal(p.parse("1 โครินธ์ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. โครินธ์ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 คธ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 คร 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Cor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("โก​รินโธ​ฉะบับ​ต้น 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (tha)", () => {
		const samples = [
			"1 โครินธ์ 1:1",
			"1. โครินธ์ 1:1",
			"1 คธ 1:1",
			"1 คร 1:1",
			"1Cor 1:1",
			"โก​รินโธ​ฉะบับ​ต้น 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (tha)", () => {
		assert.equal(p.parse("2 โครินธ์ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. โครินธ์ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 คธ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 คร 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Cor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("โก​ริน​โธ​ฉะบับ​ที่​สอง 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (tha)", () => {
		const samples = [
			"2 โครินธ์ 1:1",
			"2. โครินธ์ 1:1",
			"2 คธ 1:1",
			"2 คร 1:1",
			"2Cor 1:1",
			"โก​ริน​โธ​ฉะบับ​ที่​สอง 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (tha)", () => {
		assert.equal(p.parse("กาลาเทีย 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("กท 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("ฆะ​ลา​เตีย 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (tha)", () => {
		const samples = [
			"กาลาเทีย 1:1",
			"Gal 1:1",
			"กท 1:1",
			"ฆะ​ลา​เตีย 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (tha)", () => {
		assert.equal(p.parse("เอเฟซัส 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Eph 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("อฟ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("เอเฟ​โซ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (tha)", () => {
		const samples = [
			"เอเฟซัส 1:1",
			"Eph 1:1",
			"อฟ 1:1",
			"เอเฟ​โซ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (tha)", () => {
		assert.equal(p.parse("ฟีลิปปี 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Phil 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ฟป 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ฟี​ลิปปี 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ฟิ​ลิปปอย 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (tha)", () => {
		const samples = [
			"ฟีลิปปี 1:1",
			"Phil 1:1",
			"ฟป 1:1",
			"ฟี​ลิปปี 1:1",
			"ฟิ​ลิปปอย 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (tha)", () => {
		assert.equal(p.parse("โคโลสี 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Col 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("คส 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("โกโล​ซาย 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (tha)", () => {
		const samples = [
			"โคโลสี 1:1",
			"Col 1:1",
			"คส 1:1",
			"โกโล​ซาย 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (tha)", () => {
		assert.equal(p.parse("1 เธซะโลนิกา 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 เธสะโลนิกา 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. เธซะโลนิกา 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. เธสะโลนิกา 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Thess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 ธส 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 เธสะโลนิ​กา 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("เธ​ซะโล​นิ​เก​ฉะบับ​ต้น 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (tha)", () => {
		const samples = [
			"1 เธซะโลนิกา 1:1",
			"1 เธสะโลนิกา 1:1",
			"1. เธซะโลนิกา 1:1",
			"1. เธสะโลนิกา 1:1",
			"1Thess 1:1",
			"1 ธส 1:1",
			"1 เธสะโลนิ​กา 1:1",
			"เธ​ซะโล​นิ​เก​ฉะบับ​ต้น 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (tha)", () => {
		assert.equal(p.parse("2 เธซะโลนิกา 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 เธสะโลนิกา 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. เธซะโลนิกา 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. เธสะโลนิกา 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2ธสะโลนิกา 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Thess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 ธส 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 เธสะโลนิ​กา 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("เธ​ซะโล​นิ​เก​ฉะบับ​สอง 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (tha)", () => {
		const samples = [
			"2 เธซะโลนิกา 1:1",
			"2 เธสะโลนิกา 1:1",
			"2. เธซะโลนิกา 1:1",
			"2. เธสะโลนิกา 1:1",
			"2ธสะโลนิกา 1:1",
			"2Thess 1:1",
			"2 ธส 1:1",
			"2 เธสะโลนิ​กา 1:1",
			"เธ​ซะโล​นิ​เก​ฉะบับ​สอง 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (tha)", () => {
		assert.equal(p.parse("1 ทิโมธี 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. ทิโมธี 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 ทธ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("ติ​โม​เธียว​ฉะบับ​ต้น 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (tha)", () => {
		const samples = [
			"1 ทิโมธี 1:1",
			"1. ทิโมธี 1:1",
			"1 ทธ 1:1",
			"1Tim 1:1",
			"ติ​โม​เธียว​ฉะบับ​ต้น 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (tha)", () => {
		assert.equal(p.parse("2 ทิโมธี 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. ทิโมธี 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 ทธ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("ติ​โม​เธียว​ฉะบับ​สอง 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (tha)", () => {
		const samples = [
			"2 ทิโมธี 1:1",
			"2. ทิโมธี 1:1",
			"2 ทธ 1:1",
			"2Tim 1:1",
			"ติ​โม​เธียว​ฉะบับ​สอง 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (tha)", () => {
		assert.equal(p.parse("Titus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("ทิตัส 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("ทต 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("ติ​โต 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (tha)", () => {
		const samples = [
			"Titus 1:1",
			"ทิตัส 1:1",
			"ทต 1:1",
			"ติ​โต 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (tha)", () => {
		assert.equal(p.parse("ฟีเลโมน 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Phlm 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ฟม 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ฟี​เลโมน 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ฟิ​เลโมน 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (tha)", () => {
		const samples = [
			"ฟีเลโมน 1:1",
			"Phlm 1:1",
			"ฟม 1:1",
			"ฟี​เลโมน 1:1",
			"ฟิ​เลโมน 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (tha)", () => {
		assert.equal(p.parse("ฮีบรู 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ฮบ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ฮี​บรู 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("เฮ็บ​ราย 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (tha)", () => {
		const samples = [
			"ฮีบรู 1:1",
			"Heb 1:1",
			"ฮบ 1:1",
			"ฮี​บรู 1:1",
			"เฮ็บ​ราย 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (tha)", () => {
		assert.equal(p.parse("ยากอบ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jas 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ยก 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ยบ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ยา​โก​โบ 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (tha)", () => {
		const samples = [
			"ยากอบ 1:1",
			"Jas 1:1",
			"ยก 1:1",
			"ยบ 1:1",
			"ยา​โก​โบ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (tha)", () => {
		assert.equal(p.parse("1 เปโตร 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. เปโตร 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 ปต 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("เป​โตร​ฉะบับ​ต้น 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (tha)", () => {
		const samples = [
			"1 เปโตร 1:1",
			"1. เปโตร 1:1",
			"1 ปต 1:1",
			"1Pet 1:1",
			"เป​โตร​ฉะบับ​ต้น 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (tha)", () => {
		assert.equal(p.parse("2 เปโตร 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. เปโตร 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 ปต 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("เป​โตร​ฉะบับ​สอง 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (tha)", () => {
		const samples = [
			"2 เปโตร 1:1",
			"2. เปโตร 1:1",
			"2 ปต 1:1",
			"2Pet 1:1",
			"เป​โตร​ฉะบับ​สอง 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (tha)", () => {
		assert.equal(p.parse("Jude 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("ยูดา 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("ยด 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("ยู​ดาส 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("ยู​ดา 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("ยูดาส 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (tha)", () => {
		const samples = [
			"Jude 1:1",
			"ยูดา 1:1",
			"ยด 1:1",
			"ยู​ดาส 1:1",
			"ยู​ดา 1:1",
			"ยูดาส 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (tha)", () => {
		assert.equal(p.parse("โทบิต 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tob 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (tha)", () => {
		const samples = [
			"โทบิต 1:1",
			"Tob 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (tha)", () => {
		assert.equal(p.parse("ยูดิธ 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Jdt 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (tha)", () => {
		const samples = [
			"ยูดิธ 1:1",
			"Jdt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (tha)", () => {
		assert.equal(p.parse("พระธรรมบารุค 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("บารุค 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Bar 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (tha)", () => {
		const samples = [
			"พระธรรมบารุค 1:1",
			"บารุค 1:1",
			"Bar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sus (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sus (tha)", () => {
		assert.equal(p.parse("Sus 1:1").osis(), "Sus.1.1");
	});
	it("should report the position of the whole reference: Sus (tha)", () => {
		const samples = [
			"Sus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (tha)", () => {
		assert.equal(p.parse("1 มัคคาบี 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. มัคคาบี 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1Macc 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (tha)", () => {
		const samples = [
			"1 มัคคาบี 1:1",
			"1. มัคคาบี 1:1",
			"1Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (tha)", () => {
		assert.equal(p.parse("2 มัคคาบี 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. มัคคาบี 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2Macc 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (tha)", () => {
		const samples = [
			"2 มัคคาบี 1:1",
			"2. มัคคาบี 1:1",
			"2Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3Macc (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3Macc (tha)", () => {
		assert.equal(p.parse("3 มัคคาบี 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3. มัคคาบี 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3Macc 1:1").osis(), "3Macc.1.1");
	});
	it("should report the position of the whole reference: 3Macc (tha)", () => {
		const samples = [
			"3 มัคคาบี 1:1",
			"3. มัคคาบี 1:1",
			"3Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 4Macc (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 4Macc (tha)", () => {
		assert.equal(p.parse("4 มัคคาบี 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4. มัคคาบี 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4Macc 1:1").osis(), "4Macc.1.1");
	});
	it("should report the position of the whole reference: 4Macc (tha)", () => {
		const samples = [
			"4 มัคคาบี 1:1",
			"4. มัคคาบี 1:1",
			"4Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (tha)", () => {
		assert.equal(p.parse("Titus 1:1 - 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Matt 1-2").osis(), "Matt.1-Matt.2");
		assert.equal(p.parse("Phlm 2 - 3").osis(), "Phlm.1.2-Phlm.1.3");
		assert.equal(p.parse("Titus 1:1 – 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Matt 1–2").osis(), "Matt.1-Matt.2");
		assert.equal(p.parse("Phlm 2 – 3").osis(), "Phlm.1.2-Phlm.1.3");
		assert.equal(p.parse("Titus 1:1 — 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Matt 1—2").osis(), "Matt.1-Matt.2");
		assert.equal(p.parse("Phlm 2 — 3").osis(), "Phlm.1.2-Phlm.1.3");
	});
});
describe("Parser helper should handle chapters (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (tha)", () => {
		assert.equal(p.parse("Titus 1:1, บทที่ 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 บทที่ 6").osis(), "Matt.3.4,Matt.6");
	});
});
describe("Parser helper should handle verses (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle verses (tha)", () => {
		assert.equal(p.parse("Exod 1:1 verse 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm verse 6").osis(), "Phlm.1.6");
	});
});
describe("Parser helper should handle 'and' (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'and' (tha)", () => {
		assert.equal(p.parse("Exod 1:1 และ 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 และ 6").osis(), "Phlm.1.2,Phlm.1.6");
	});
});
describe("Parser helper should handle titles (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle titles (tha)", () => {
		assert.equal(p.parse("Ps 3 title, 4:2, 5:title").osis(), "Ps.3.1,Ps.4.2,Ps.5.1");
	});
});
describe("Parser helper should handle 'ff' (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'ff' (tha)", () => {
		assert.equal(p.parse("Rev 3ff, 4:2ff").osis(), "Rev.3-Rev.22,Rev.4.2-Rev.4.11");
	});
});
describe("Parser helper should handle translations (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle translations (tha)", () => {
		assert.deepEqual(p.parse("Lev 1 (NCV)").osis_and_translations(), [["Lev.1","NCV"]]);
		assert.deepEqual(p.parse("Lev 1 (ERV)").osis_and_translations(), [["Lev.1","ERV"]]);
	});
});
describe("Parser helper should handle book ranges (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (tha)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 ยอห์น - 3 ยอห์น").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 ยอห์น – 3 ยอห์น").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 ยอห์น — 3 ยอห์น").osis(), "1John.1-3John.1");
	});
});
describe("Parser helper should handle boundaries (tha)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle boundaries (tha)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("—Matt—").osis(), "Matt.1-Matt.28");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("“Matt 1:1”").osis(), "Matt.1.1");
	});
});
