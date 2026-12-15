import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/lcp.js";

describe("Localized book Gen (lcp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (lcp)", () => {
		assert.equal(p.parse("1 มเซ. 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("1 โมเซ 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (lcp)", () => {
		const samples = [
			"1 มเซ. 1:1",
			"1 โมเซ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (lcp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (lcp)", () => {
		assert.equal(p.parse("2 มเซ. 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("2 โมเซ 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (lcp)", () => {
		const samples = [
			"2 มเซ. 1:1",
			"2 โมเซ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (lcp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (lcp)", () => {
		assert.equal(p.parse("3 มเซ. 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("3 โมเซ 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (lcp)", () => {
		const samples = [
			"3 มเซ. 1:1",
			"3 โมเซ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (lcp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (lcp)", () => {
		assert.equal(p.parse("4 มเซ. 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("4 โมเซ 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (lcp)", () => {
		const samples = [
			"4 มเซ. 1:1",
			"4 โมเซ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (lcp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (lcp)", () => {
		assert.equal(p.parse("รซอมเยือม 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("รซย. 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (lcp)", () => {
		const samples = [
			"รซอมเยือม 1:1",
			"รซย. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (lcp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (lcp)", () => {
		assert.equal(p.parse("รโฮงะ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("รฮ. 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (lcp)", () => {
		const samples = [
			"รโฮงะ 1:1",
			"รฮ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (lcp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (lcp)", () => {
		assert.equal(p.parse("5 มเซ. 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("5 โมเซ 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (lcp)", () => {
		const samples = [
			"5 มเซ. 1:1",
			"5 โมเซ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (lcp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (lcp)", () => {
		assert.equal(p.parse("โยชูวา 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("ยชว. 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (lcp)", () => {
		const samples = [
			"โยชูวา 1:1",
			"ยชว. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (lcp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (lcp)", () => {
		assert.equal(p.parse("ปรเตีฮรตุม 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("ปรต. 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (lcp)", () => {
		const samples = [
			"ปรเตีฮรตุม 1:1",
			"ปรต. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (lcp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (lcp)", () => {
		assert.equal(p.parse("รูต. 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("รูต 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (lcp)", () => {
		const samples = [
			"รูต. 1:1",
			"รูต 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (lcp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (lcp)", () => {
		assert.equal(p.parse("อิซยา 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("อซย. 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (lcp)", () => {
		const samples = [
			"อิซยา 1:1",
			"อซย. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (lcp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (lcp)", () => {
		assert.equal(p.parse("1 ซามูเอน 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 ซมอ. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. ซามูเอน 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. ซมอ. 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (lcp)", () => {
		const samples = [
			"1 ซามูเอน 1:1",
			"1 ซมอ. 1:1",
			"1. ซามูเอน 1:1",
			"1. ซมอ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (lcp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (lcp)", () => {
		assert.equal(p.parse("2 ซามูเอน 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 ซมอ. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. ซามูเอน 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. ซมอ. 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (lcp)", () => {
		const samples = [
			"2 ซามูเอน 1:1",
			"2 ซมอ. 1:1",
			"2. ซามูเอน 1:1",
			"2. ซมอ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (lcp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (lcp)", () => {
		assert.equal(p.parse("3 กซต. 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("3 กซัต 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (lcp)", () => {
		const samples = [
			"3 กซต. 1:1",
			"3 กซัต 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (lcp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (lcp)", () => {
		assert.equal(p.parse("4 กซต. 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("4 กซัต 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (lcp)", () => {
		const samples = [
			"4 กซต. 1:1",
			"4 กซัต 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (lcp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (lcp)", () => {
		assert.equal(p.parse("1 กซต. 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 กซัต 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. กซต. 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. กซัต 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (lcp)", () => {
		const samples = [
			"1 กซต. 1:1",
			"1 กซัต 1:1",
			"1. กซต. 1:1",
			"1. กซัต 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (lcp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (lcp)", () => {
		assert.equal(p.parse("2 กซต. 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 กซัต 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. กซต. 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. กซัต 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (lcp)", () => {
		const samples = [
			"2 กซต. 1:1",
			"2 กซัต 1:1",
			"2. กซต. 1:1",
			"2. กซัต 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (lcp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (lcp)", () => {
		assert.equal(p.parse("เอซรา 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("อซร. 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (lcp)", () => {
		const samples = [
			"เอซรา 1:1",
			"อซร. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (lcp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (lcp)", () => {
		assert.equal(p.parse("เนฮะมี 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("นฮม. 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (lcp)", () => {
		const samples = [
			"เนฮะมี 1:1",
			"นฮม. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (lcp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (lcp)", () => {
		assert.equal(p.parse("เอซเทอ 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("อซท. 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (lcp)", () => {
		const samples = [
			"เอซเทอ 1:1",
			"อซท. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (lcp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (lcp)", () => {
		assert.equal(p.parse("โยป. 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("โยป 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (lcp)", () => {
		const samples = [
			"โยป. 1:1",
			"โยป 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (lcp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (lcp)", () => {
		assert.equal(p.parse("ลืลาว 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("ลลว. 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (lcp)", () => {
		const samples = [
			"ลืลาว 1:1",
			"ลลว. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (lcp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (lcp)", () => {
		assert.equal(p.parse("ซตอกรเง่อึม 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("ซตง. 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (lcp)", () => {
		const samples = [
			"ซตอกรเง่อึม 1:1",
			"ซตง. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (lcp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (lcp)", () => {
		assert.equal(p.parse("คูไมจพันญา 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("คมญ. 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (lcp)", () => {
		const samples = [
			"คูไมจพันญา 1:1",
			"คมญ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (lcp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (lcp)", () => {
		assert.equal(p.parse("รซอมเชียซาโลมอน 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("ซลม. 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (lcp)", () => {
		const samples = [
			"รซอมเชียซาโลมอน 1:1",
			"ซลม. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (lcp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (lcp)", () => {
		assert.equal(p.parse("เยเรมี 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("ยรม. 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (lcp)", () => {
		const samples = [
			"เยเรมี 1:1",
			"ยรม. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (lcp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (lcp)", () => {
		assert.equal(p.parse("เอเซเคียน 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("อซค. 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (lcp)", () => {
		const samples = [
			"เอเซเคียน 1:1",
			"อซค. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (lcp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (lcp)", () => {
		assert.equal(p.parse("ด่านีเอน 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("ดนอ. 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (lcp)", () => {
		const samples = [
			"ด่านีเอน 1:1",
			"ดนอ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (lcp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (lcp)", () => {
		assert.equal(p.parse("โฮเชยา 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("ฮชย. 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (lcp)", () => {
		const samples = [
			"โฮเชยา 1:1",
			"ฮชย. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (lcp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (lcp)", () => {
		assert.equal(p.parse("โยเอน 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("ยอน. 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (lcp)", () => {
		const samples = [
			"โยเอน 1:1",
			"ยอน. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (lcp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (lcp)", () => {
		assert.equal(p.parse("อาโมต 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("อมต. 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (lcp)", () => {
		const samples = [
			"อาโมต 1:1",
			"อมต. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (lcp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (lcp)", () => {
		assert.equal(p.parse("โอบ่าดี่ 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("อบด. 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (lcp)", () => {
		const samples = [
			"โอบ่าดี่ 1:1",
			"อบด. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (lcp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (lcp)", () => {
		assert.equal(p.parse("ยนา. 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("โยนา 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (lcp)", () => {
		const samples = [
			"ยนา. 1:1",
			"โยนา 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (lcp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (lcp)", () => {
		assert.equal(p.parse("มคา. 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("มีคา 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (lcp)", () => {
		const samples = [
			"มคา. 1:1",
			"มีคา 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (lcp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (lcp)", () => {
		assert.equal(p.parse("นาฮุม 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("นาฮ. 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (lcp)", () => {
		const samples = [
			"นาฮุม 1:1",
			"นาฮ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (lcp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (lcp)", () => {
		assert.equal(p.parse("ฮาบ่ากุก 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("ฮบก. 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (lcp)", () => {
		const samples = [
			"ฮาบ่ากุก 1:1",
			"ฮบก. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (lcp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (lcp)", () => {
		assert.equal(p.parse("เซฟันยา 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("ซฟย. 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (lcp)", () => {
		const samples = [
			"เซฟันยา 1:1",
			"ซฟย. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (lcp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (lcp)", () => {
		assert.equal(p.parse("ฮักไก 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("ฮกก. 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (lcp)", () => {
		const samples = [
			"ฮักไก 1:1",
			"ฮกก. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (lcp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (lcp)", () => {
		assert.equal(p.parse("เซคาริยา 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("ซคย. 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (lcp)", () => {
		const samples = [
			"เซคาริยา 1:1",
			"ซคย. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (lcp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (lcp)", () => {
		assert.equal(p.parse("มาลาคี 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("มลค. 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (lcp)", () => {
		const samples = [
			"มาลาคี 1:1",
			"มลค. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (lcp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (lcp)", () => {
		assert.equal(p.parse("มัตไท 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("มท. 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (lcp)", () => {
		const samples = [
			"มัตไท 1:1",
			"มท. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (lcp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (lcp)", () => {
		assert.equal(p.parse("มาระโก 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("มก. 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (lcp)", () => {
		const samples = [
			"มาระโก 1:1",
			"มก. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (lcp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (lcp)", () => {
		assert.equal(p.parse("ลูกา 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("ลก. 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (lcp)", () => {
		const samples = [
			"ลูกา 1:1",
			"ลก. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (lcp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (lcp)", () => {
		assert.equal(p.parse("1 โยฮัน 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 ยน. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. โยฮัน 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. ยน. 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (lcp)", () => {
		const samples = [
			"1 โยฮัน 1:1",
			"1 ยน. 1:1",
			"1. โยฮัน 1:1",
			"1. ยน. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (lcp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (lcp)", () => {
		assert.equal(p.parse("2 โยฮัน 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 ยน. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. โยฮัน 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. ยน. 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (lcp)", () => {
		const samples = [
			"2 โยฮัน 1:1",
			"2 ยน. 1:1",
			"2. โยฮัน 1:1",
			"2. ยน. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (lcp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (lcp)", () => {
		assert.equal(p.parse("3 โยฮัน 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 ยน. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. โยฮัน 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. ยน. 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (lcp)", () => {
		const samples = [
			"3 โยฮัน 1:1",
			"3 ยน. 1:1",
			"3. โยฮัน 1:1",
			"3. ยน. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (lcp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (lcp)", () => {
		assert.equal(p.parse("โยฮัน 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ยฮ. 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (lcp)", () => {
		const samples = [
			"โยฮัน 1:1",
			"ยฮ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (lcp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (lcp)", () => {
		assert.equal(p.parse("กันไกญกอ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("กก. 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (lcp)", () => {
		const samples = [
			"กันไกญกอ 1:1",
			"กก. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (lcp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (lcp)", () => {
		assert.equal(p.parse("รม. 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("โรม 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (lcp)", () => {
		const samples = [
			"รม. 1:1",
			"โรม 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (lcp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (lcp)", () => {
		assert.equal(p.parse("1 โคริน 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 คร. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. โคริน 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. คร. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (lcp)", () => {
		const samples = [
			"1 โคริน 1:1",
			"1 คร. 1:1",
			"1. โคริน 1:1",
			"1. คร. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (lcp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (lcp)", () => {
		assert.equal(p.parse("2 โคริน 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 คร. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. โคริน 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. คร. 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (lcp)", () => {
		const samples = [
			"2 โคริน 1:1",
			"2 คร. 1:1",
			"2. โคริน 1:1",
			"2. คร. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (lcp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (lcp)", () => {
		assert.equal(p.parse("โคโลซี 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("คซ. 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (lcp)", () => {
		const samples = [
			"โคโลซี 1:1",
			"คซ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (lcp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (lcp)", () => {
		assert.equal(p.parse("กะลาเทีย 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("กท. 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (lcp)", () => {
		const samples = [
			"กะลาเทีย 1:1",
			"กท. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (lcp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (lcp)", () => {
		assert.equal(p.parse("เอเฟโซ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("อฟ. 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (lcp)", () => {
		const samples = [
			"เอเฟโซ 1:1",
			"อฟ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (lcp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (lcp)", () => {
		assert.equal(p.parse("ฟีลิปปี 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ฟป. 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (lcp)", () => {
		const samples = [
			"ฟีลิปปี 1:1",
			"ฟป. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (lcp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (lcp)", () => {
		assert.equal(p.parse("1 เทซะโลนิกา 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 ทก. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. เทซะโลนิกา 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. ทก. 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (lcp)", () => {
		const samples = [
			"1 เทซะโลนิกา 1:1",
			"1 ทก. 1:1",
			"1. เทซะโลนิกา 1:1",
			"1. ทก. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (lcp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (lcp)", () => {
		assert.equal(p.parse("2 เทซะโลนิกา 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 ทก. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. เทซะโลนิกา 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. ทก. 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (lcp)", () => {
		const samples = [
			"2 เทซะโลนิกา 1:1",
			"2 ทก. 1:1",
			"2. เทซะโลนิกา 1:1",
			"2. ทก. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (lcp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (lcp)", () => {
		assert.equal(p.parse("1 ทิโมที 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 ทท. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. ทิโมที 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. ทท. 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (lcp)", () => {
		const samples = [
			"1 ทิโมที 1:1",
			"1 ทท. 1:1",
			"1. ทิโมที 1:1",
			"1. ทท. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (lcp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (lcp)", () => {
		assert.equal(p.parse("2 ทิโมที 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 ทท. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. ทิโมที 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. ทท. 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (lcp)", () => {
		const samples = [
			"2 ทิโมที 1:1",
			"2 ทท. 1:1",
			"2. ทิโมที 1:1",
			"2. ทท. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (lcp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (lcp)", () => {
		assert.equal(p.parse("ติโต 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("ตต. 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (lcp)", () => {
		const samples = [
			"ติโต 1:1",
			"ตต. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (lcp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (lcp)", () => {
		assert.equal(p.parse("ฟีเลโมน 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ฟม. 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (lcp)", () => {
		const samples = [
			"ฟีเลโมน 1:1",
			"ฟม. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (lcp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (lcp)", () => {
		assert.equal(p.parse("ฮีบรู 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ฮบ. 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (lcp)", () => {
		const samples = [
			"ฮีบรู 1:1",
			"ฮบ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (lcp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (lcp)", () => {
		assert.equal(p.parse("ยาโคโบ่ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ยบ. 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (lcp)", () => {
		const samples = [
			"ยาโคโบ่ 1:1",
			"ยบ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (lcp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (lcp)", () => {
		assert.equal(p.parse("1 เปโตร 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 ปต. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. เปโตร 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. ปต. 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (lcp)", () => {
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
describe("Localized book 2Pet (lcp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (lcp)", () => {
		assert.equal(p.parse("2 เปโตร 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 ปต. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. เปโตร 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. ปต. 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (lcp)", () => {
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
describe("Localized book Jude (lcp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (lcp)", () => {
		assert.equal(p.parse("ยูด่า 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("ยด. 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (lcp)", () => {
		const samples = [
			"ยูด่า 1:1",
			"ยด. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (lcp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (lcp)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 โยฮัน - 3 โยฮัน").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 โยฮัน – 3 โยฮัน").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 โยฮัน — 3 โยฮัน").osis(), "1John.1-3John.1");
	});
});
