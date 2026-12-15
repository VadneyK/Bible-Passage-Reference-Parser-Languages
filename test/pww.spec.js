import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/pww.js";

describe("Localized book Gen (pww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (pww)", () => {
		assert.equal(p.parse("ทอคางไท้ะ 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("ทคท. 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (pww)", () => {
		const samples = [
			"ทอคางไท้ะ 1:1",
			"ทคท. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (pww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (pww)", () => {
		assert.equal(p.parse("ทไจทางไฆวะ 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("ทจฆ. 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (pww)", () => {
		const samples = [
			"ทไจทางไฆวะ 1:1",
			"ทจฆ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (pww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (pww)", () => {
		assert.equal(p.parse("เลวี​อ​ไฌ่ 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("เลวีอไฌ่ 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("ลวฌ. 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (pww)", () => {
		const samples = [
			"เลวี​อ​ไฌ่ 1:1",
			"เลวีอไฌ่ 1:1",
			"ลวฌ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (pww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (pww)", () => {
		assert.equal(p.parse("เกล้​ท​ซ้ะวี่ง 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("เกล้ทซ้ะวี่ง 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("กทซ. 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (pww)", () => {
		const samples = [
			"เกล้​ท​ซ้ะวี่ง 1:1",
			"เกล้ทซ้ะวี่ง 1:1",
			"กทซ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (pww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (pww)", () => {
		assert.equal(p.parse("ท​ฌางล้างย้าล้าง 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("ทฌางล้างย้าล้าง 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("ทฌล. 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (pww)", () => {
		const samples = [
			"ท​ฌางล้างย้าล้าง 1:1",
			"ทฌางล้างย้าล้าง 1:1",
			"ทฌล. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (pww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (pww)", () => {
		assert.equal(p.parse("ท​เน​โพล​ทาง 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("ทเนโพลทาง 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("ทนท. 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (pww)", () => {
		const samples = [
			"ท​เน​โพล​ทาง 1:1",
			"ทเนโพลทาง 1:1",
			"ทนท. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (pww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (pww)", () => {
		assert.equal(p.parse("โล้​ล้างที๊ง​ทอางแม้เลา 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("โล้ล้างที๊งทอางแม้เลา 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("ลทอ. 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (pww)", () => {
		const samples = [
			"โล้​ล้างที๊ง​ทอางแม้เลา 1:1",
			"โล้ล้างที๊งทอางแม้เลา 1:1",
			"ลทอ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (pww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (pww)", () => {
		assert.equal(p.parse("โยชูวา 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("ยชว. 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (pww)", () => {
		const samples = [
			"โยชูวา 1:1",
			"ยชว. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (pww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (pww)", () => {
		assert.equal(p.parse("โพล้งต้ะเซ๊งเท่อ 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("พตท. 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (pww)", () => {
		const samples = [
			"โพล้งต้ะเซ๊งเท่อ 1:1",
			"พตท. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (pww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (pww)", () => {
		assert.equal(p.parse("น่าง​รุ้ 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("น่างรุ้ 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("นร. 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (pww)", () => {
		const samples = [
			"น่าง​รุ้ 1:1",
			"น่างรุ้ 1:1",
			"นร. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (pww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (pww)", () => {
		assert.equal(p.parse("อีซยา 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("อซย. 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (pww)", () => {
		const samples = [
			"อีซยา 1:1",
			"อซย. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (pww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (pww)", () => {
		assert.equal(p.parse("1ซามูเอง 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1ซมอ. 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (pww)", () => {
		const samples = [
			"1ซามูเอง 1:1",
			"1ซมอ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (pww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (pww)", () => {
		assert.equal(p.parse("2​ซามูเอง 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2ซามูเอง 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2ซมอ. 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (pww)", () => {
		const samples = [
			"2​ซามูเอง 1:1",
			"2ซามูเอง 1:1",
			"2ซมอ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (pww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (pww)", () => {
		assert.equal(p.parse("1​กจุ้แฆว้ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1กจุ้แฆว้ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1กจฆ. 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (pww)", () => {
		const samples = [
			"1​กจุ้แฆว้ 1:1",
			"1กจุ้แฆว้ 1:1",
			"1กจฆ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (pww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (pww)", () => {
		assert.equal(p.parse("2​กจุ้แฆว้ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2กจุ้แฆว้ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2กจฆ. 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (pww)", () => {
		const samples = [
			"2​กจุ้แฆว้ 1:1",
			"2กจุ้แฆว้ 1:1",
			"2กจฆ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (pww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (pww)", () => {
		assert.equal(p.parse("1​ทกวิ้ไน 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1ทกวิ้ไน 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1ทกน. 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (pww)", () => {
		const samples = [
			"1​ทกวิ้ไน 1:1",
			"1ทกวิ้ไน 1:1",
			"1ทกน. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (pww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (pww)", () => {
		assert.equal(p.parse("2ทกวิ้ไน 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2ทกน. 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (pww)", () => {
		const samples = [
			"2ทกวิ้ไน 1:1",
			"2ทกน. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (pww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (pww)", () => {
		assert.equal(p.parse("เอซรา 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("อซร. 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (pww)", () => {
		const samples = [
			"เอซรา 1:1",
			"อซร. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (pww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (pww)", () => {
		assert.equal(p.parse("เนฮะมี 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("นฮม. 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (pww)", () => {
		const samples = [
			"เนฮะมี 1:1",
			"นฮม. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (pww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (pww)", () => {
		assert.equal(p.parse("เอซเทอ 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("อซท. 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (pww)", () => {
		const samples = [
			"เอซเทอ 1:1",
			"อซท. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (pww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (pww)", () => {
		assert.equal(p.parse("โยบา 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("ยบ. 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (pww)", () => {
		const samples = [
			"โยบา 1:1",
			"ยบ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (pww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (pww)", () => {
		assert.equal(p.parse("ทอางปฆ้า 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("ทอฆ. 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (pww)", () => {
		const samples = [
			"ทอางปฆ้า 1:1",
			"ทอฆ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (pww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (pww)", () => {
		assert.equal(p.parse("ทอางด้อง 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("ทอด. 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (pww)", () => {
		const samples = [
			"ทอางด้อง 1:1",
			"ทอด. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (pww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (pww)", () => {
		assert.equal(p.parse("ทโกงซีมองแบ 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("ทกบ. 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (pww)", () => {
		const samples = [
			"ทโกงซีมองแบ 1:1",
			"ทกบ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (pww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (pww)", () => {
		assert.equal(p.parse("ซาโลโมอแท๊ 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("ซลม. 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (pww)", () => {
		const samples = [
			"ซาโลโมอแท๊ 1:1",
			"ซลม. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (pww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (pww)", () => {
		assert.equal(p.parse("เยเรมี 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("ยรม. 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (pww)", () => {
		const samples = [
			"เยเรมี 1:1",
			"ยรม. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (pww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (pww)", () => {
		assert.equal(p.parse("เอเซเคียง 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("อซค. 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (pww)", () => {
		const samples = [
			"เอเซเคียง 1:1",
			"อซค. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (pww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (pww)", () => {
		assert.equal(p.parse("ดานีเอง 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("ดนอ. 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (pww)", () => {
		const samples = [
			"ดานีเอง 1:1",
			"ดนอ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (pww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (pww)", () => {
		assert.equal(p.parse("โฮเชยา 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("ฮชย. 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (pww)", () => {
		const samples = [
			"โฮเชยา 1:1",
			"ฮชย. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (pww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (pww)", () => {
		assert.equal(p.parse("โยเอง 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("ยอ. 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (pww)", () => {
		const samples = [
			"โยเอง 1:1",
			"ยอ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (pww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (pww)", () => {
		assert.equal(p.parse("อาโม 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("อม. 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (pww)", () => {
		const samples = [
			"อาโม 1:1",
			"อม. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (pww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (pww)", () => {
		assert.equal(p.parse("โอบาดี 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("อบด. 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (pww)", () => {
		const samples = [
			"โอบาดี 1:1",
			"อบด. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (pww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (pww)", () => {
		assert.equal(p.parse("โยนา 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("ยน. 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (pww)", () => {
		const samples = [
			"โยนา 1:1",
			"ยน. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (pww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (pww)", () => {
		assert.equal(p.parse("มีคา 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("มค. 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (pww)", () => {
		const samples = [
			"มีคา 1:1",
			"มค. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (pww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (pww)", () => {
		assert.equal(p.parse("นาฮูง 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("นฮ. 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (pww)", () => {
		const samples = [
			"นาฮูง 1:1",
			"นฮ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (pww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (pww)", () => {
		assert.equal(p.parse("ฮาบากุ้ 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("ฮบก. 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (pww)", () => {
		const samples = [
			"ฮาบากุ้ 1:1",
			"ฮบก. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (pww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (pww)", () => {
		assert.equal(p.parse("เซฟางยา 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("ซฟย. 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (pww)", () => {
		const samples = [
			"เซฟางยา 1:1",
			"ซฟย. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (pww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (pww)", () => {
		assert.equal(p.parse("ฮะไก 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("ฮก. 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (pww)", () => {
		const samples = [
			"ฮะไก 1:1",
			"ฮก. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (pww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (pww)", () => {
		assert.equal(p.parse("เซคารียา 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("ซคย. 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (pww)", () => {
		const samples = [
			"เซคารียา 1:1",
			"ซคย. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (pww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (pww)", () => {
		assert.equal(p.parse("มาลาคี 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("มลค. 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (pww)", () => {
		const samples = [
			"มาลาคี 1:1",
			"มลค. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (pww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (pww)", () => {
		assert.equal(p.parse("ม้ะทู 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("มท. 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (pww)", () => {
		const samples = [
			"ม้ะทู 1:1",
			"มท. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (pww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (pww)", () => {
		assert.equal(p.parse("มาร้ะกู 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("มรก. 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (pww)", () => {
		const samples = [
			"มาร้ะกู 1:1",
			"มรก. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (pww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (pww)", () => {
		assert.equal(p.parse("ลูกา 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("ลก. 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (pww)", () => {
		const samples = [
			"ลูกา 1:1",
			"ลก. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (pww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (pww)", () => {
		assert.equal(p.parse("1​โยฮาง 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1โยฮาง 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1ยฮ. 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (pww)", () => {
		const samples = [
			"1​โยฮาง 1:1",
			"1โยฮาง 1:1",
			"1ยฮ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (pww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (pww)", () => {
		assert.equal(p.parse("2​โยฮาง 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2โยฮาง 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2ยฮ. 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (pww)", () => {
		const samples = [
			"2​โยฮาง 1:1",
			"2โยฮาง 1:1",
			"2ยฮ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (pww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (pww)", () => {
		assert.equal(p.parse("3​โยฮาง 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3โยฮาง 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3ยฮ. 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (pww)", () => {
		const samples = [
			"3​โยฮาง 1:1",
			"3โยฮาง 1:1",
			"3ยฮ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (pww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (pww)", () => {
		assert.equal(p.parse("โยฮาง 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ยฮ. 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (pww)", () => {
		const samples = [
			"โยฮาง 1:1",
			"ยฮ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (pww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (pww)", () => {
		assert.equal(p.parse("ท​แม้ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("ทแม้ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("ทม. 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (pww)", () => {
		const samples = [
			"ท​แม้ 1:1",
			"ทแม้ 1:1",
			"ทม. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (pww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (pww)", () => {
		assert.equal(p.parse("โรมา 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("รม. 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (pww)", () => {
		const samples = [
			"โรมา 1:1",
			"รม. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (pww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (pww)", () => {
		assert.equal(p.parse("1​โคเรง 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1โคเรง 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1คร. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (pww)", () => {
		const samples = [
			"1​โคเรง 1:1",
			"1โคเรง 1:1",
			"1คร. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (pww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (pww)", () => {
		assert.equal(p.parse("2​โคเรง 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2โคเรง 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2คร. 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (pww)", () => {
		const samples = [
			"2​โคเรง 1:1",
			"2โคเรง 1:1",
			"2คร. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (pww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (pww)", () => {
		assert.equal(p.parse("โคโลซี 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("คลซ. 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (pww)", () => {
		const samples = [
			"โคโลซี 1:1",
			"คลซ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (pww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (pww)", () => {
		assert.equal(p.parse("กาลาเต 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("กลต. 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (pww)", () => {
		const samples = [
			"กาลาเต 1:1",
			"กลต. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (pww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (pww)", () => {
		assert.equal(p.parse("เอเฟโซ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("อฟซ. 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (pww)", () => {
		const samples = [
			"เอเฟโซ 1:1",
			"อฟซ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (pww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (pww)", () => {
		assert.equal(p.parse("ฟีลิ้ปี 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ฟลป. 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (pww)", () => {
		const samples = [
			"ฟีลิ้ปี 1:1",
			"ฟลป. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (pww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (pww)", () => {
		assert.equal(p.parse("1​เทซาโลนีเก 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1เทซาโลนีเก 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1ทซล. 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (pww)", () => {
		const samples = [
			"1​เทซาโลนีเก 1:1",
			"1เทซาโลนีเก 1:1",
			"1ทซล. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (pww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (pww)", () => {
		assert.equal(p.parse("2​เทซาโลนีเก 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2เทซาโลนีเก 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2ทซล. 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (pww)", () => {
		const samples = [
			"2​เทซาโลนีเก 1:1",
			"2เทซาโลนีเก 1:1",
			"2ทซล. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (pww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (pww)", () => {
		assert.equal(p.parse("1​ทีโมเท 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1ทีโมเท 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1ทมท. 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (pww)", () => {
		const samples = [
			"1​ทีโมเท 1:1",
			"1ทีโมเท 1:1",
			"1ทมท. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (pww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (pww)", () => {
		assert.equal(p.parse("2​ทีโมเท 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2ทีโมเท 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2ทมท. 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (pww)", () => {
		const samples = [
			"2​ทีโมเท 1:1",
			"2ทีโมเท 1:1",
			"2ทมท. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (pww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (pww)", () => {
		assert.equal(p.parse("ทีต๊ะ 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("ทต. 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (pww)", () => {
		const samples = [
			"ทีต๊ะ 1:1",
			"ทต. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (pww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (pww)", () => {
		assert.equal(p.parse("ฟีเลโมง 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ฟลม. 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (pww)", () => {
		const samples = [
			"ฟีเลโมง 1:1",
			"ฟลม. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (pww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (pww)", () => {
		assert.equal(p.parse("ฮีบรู 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ฮบ. 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (pww)", () => {
		const samples = [
			"ฮีบรู 1:1",
			"ฮบ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (pww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (pww)", () => {
		assert.equal(p.parse("ยาเก้า 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ยก. 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (pww)", () => {
		const samples = [
			"ยาเก้า 1:1",
			"ยก. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (pww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (pww)", () => {
		assert.equal(p.parse("1เปโต 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1ปต. 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (pww)", () => {
		const samples = [
			"1เปโต 1:1",
			"1ปต. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (pww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (pww)", () => {
		assert.equal(p.parse("2​เปโต 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2เปโต 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2ปต. 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (pww)", () => {
		const samples = [
			"2​เปโต 1:1",
			"2เปโต 1:1",
			"2ปต. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (pww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (pww)", () => {
		assert.equal(p.parse("ยูด้ะ 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("ยด. 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (pww)", () => {
		const samples = [
			"ยูด้ะ 1:1",
			"ยด. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (pww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (pww)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1​โยฮาง - 3​โยฮาง").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1​โยฮาง – 3​โยฮาง").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1​โยฮาง — 3​โยฮาง").osis(), "1John.1-3John.1");
	});
});
