import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/urk.js";

describe("Localized book Gen (urk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (urk)", () => {
		assert.equal(p.parse("ลามูลา 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("ลมล 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (urk)", () => {
		const samples = [
			"ลามูลา 1:1",
			"ลมล 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (urk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (urk)", () => {
		assert.equal(p.parse("บราเกะ ลารี 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("บรล 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (urk)", () => {
		const samples = [
			"บราเกะ ลารี 1:1",
			"บรล 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (urk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (urk)", () => {
		assert.equal(p.parse("เลวี 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (urk)", () => {
		const samples = [
			"เลวี 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (urk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (urk)", () => {
		assert.equal(p.parse("กีรา 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (urk)", () => {
		const samples = [
			"กีรา 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (urk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (urk)", () => {
		assert.equal(p.parse("บือปาโตด 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("บปต 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (urk)", () => {
		const samples = [
			"บือปาโตด 1:1",
			"บปต 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (urk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (urk)", () => {
		assert.equal(p.parse("ปลีฮัจ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("ปล. 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (urk)", () => {
		const samples = [
			"ปลีฮัจ 1:1",
			"ปล. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (urk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (urk)", () => {
		assert.equal(p.parse("ปือมือเลา ฮูโกบ 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("ปฮก 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (urk)", () => {
		const samples = [
			"ปือมือเลา ฮูโกบ 1:1",
			"ปฮก 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (urk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (urk)", () => {
		assert.equal(p.parse("โยซูวา 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("ยซว 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (urk)", () => {
		const samples = [
			"โยซูวา 1:1",
			"ยซว 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (urk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (urk)", () => {
		assert.equal(p.parse("ซือมียา กรัจ ฮูโกบ 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("ซกฮ 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (urk)", () => {
		const samples = [
			"ซือมียา กรัจ ฮูโกบ 1:1",
			"ซกฮ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (urk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (urk)", () => {
		assert.equal(p.parse("รูด 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (urk)", () => {
		const samples = [
			"รูด 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (urk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (urk)", () => {
		assert.equal(p.parse("อิซายา 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("อซย 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (urk)", () => {
		const samples = [
			"อิซายา 1:1",
			"อซย 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (urk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (urk)", () => {
		assert.equal(p.parse("1 ซามูเอน 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. ซามูเอน 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1ซม 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (urk)", () => {
		const samples = [
			"1 ซามูเอน 1:1",
			"1. ซามูเอน 1:1",
			"1ซม 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (urk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (urk)", () => {
		assert.equal(p.parse("2 ซามูเอน 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. ซามูเอน 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2ซม 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (urk)", () => {
		const samples = [
			"2 ซามูเอน 1:1",
			"2. ซามูเอน 1:1",
			"2ซม 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (urk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (urk)", () => {
		assert.equal(p.parse("1 ราฌา 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. ราฌา 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1รฌ 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (urk)", () => {
		const samples = [
			"1 ราฌา 1:1",
			"1. ราฌา 1:1",
			"1รฌ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (urk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (urk)", () => {
		assert.equal(p.parse("2 ราฌา 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. ราฌา 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2รฌ 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (urk)", () => {
		const samples = [
			"2 ราฌา 1:1",
			"2. ราฌา 1:1",
			"2รฌ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (urk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (urk)", () => {
		assert.equal(p.parse("1 จรือตา 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. จรือตา 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1จร 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (urk)", () => {
		const samples = [
			"1 จรือตา 1:1",
			"1. จรือตา 1:1",
			"1จร 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (urk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (urk)", () => {
		assert.equal(p.parse("2 จรือตา 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. จรือตา 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2จร 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (urk)", () => {
		const samples = [
			"2 จรือตา 1:1",
			"2. จรือตา 1:1",
			"2จร 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (urk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (urk)", () => {
		assert.equal(p.parse("เอซรา 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("อซร 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (urk)", () => {
		const samples = [
			"เอซรา 1:1",
			"อซร 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (urk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (urk)", () => {
		assert.equal(p.parse("เนฮะมียา 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("นมย 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (urk)", () => {
		const samples = [
			"เนฮะมียา 1:1",
			"นมย 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (urk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (urk)", () => {
		assert.equal(p.parse("เอซะเทอ 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("อซท 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (urk)", () => {
		const samples = [
			"เอซะเทอ 1:1",
			"อซท 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (urk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (urk)", () => {
		assert.equal(p.parse("โยบ 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (urk)", () => {
		const samples = [
			"โยบ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (urk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (urk)", () => {
		assert.equal(p.parse("ลาฆู มือญาญี 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("มปต 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (urk)", () => {
		const samples = [
			"ลาฆู มือญาญี 1:1",
			"มปต 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (urk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (urk)", () => {
		assert.equal(p.parse("ฮาดัจ 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("ฮปอ 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (urk)", () => {
		const samples = [
			"ฮาดัจ 1:1",
			"ฮปอ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (urk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (urk)", () => {
		assert.equal(p.parse("ซือมียา อาฌัยํ 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("ซอฌ 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (urk)", () => {
		const samples = [
			"ซือมียา อาฌัยํ 1:1",
			"ซอฌ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (urk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (urk)", () => {
		assert.equal(p.parse("มือญาญี นะ ซาโลมอน 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("มซล 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (urk)", () => {
		const samples = [
			"มือญาญี นะ ซาโลมอน 1:1",
			"มซล 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (urk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (urk)", () => {
		assert.equal(p.parse("เยเรมียา 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("ยรม 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (urk)", () => {
		const samples = [
			"เยเรมียา 1:1",
			"ยรม 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (urk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (urk)", () => {
		assert.equal(p.parse("เอเซเคียน 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("อซค 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (urk)", () => {
		const samples = [
			"เอเซเคียน 1:1",
			"อซค 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (urk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (urk)", () => {
		assert.equal(p.parse("ดาเนียน 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("ดนย 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (urk)", () => {
		const samples = [
			"ดาเนียน 1:1",
			"ดนย 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (urk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (urk)", () => {
		assert.equal(p.parse("โฮเชยา 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("ฮชย 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (urk)", () => {
		const samples = [
			"โฮเชยา 1:1",
			"ฮชย 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (urk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (urk)", () => {
		assert.equal(p.parse("โยเอน 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("โยล 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (urk)", () => {
		const samples = [
			"โยเอน 1:1",
			"โยล 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (urk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (urk)", () => {
		assert.equal(p.parse("อาโมด 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("อมด 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (urk)", () => {
		const samples = [
			"อาโมด 1:1",
			"อมด 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (urk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (urk)", () => {
		assert.equal(p.parse("โอบาดียา 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("อบด 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (urk)", () => {
		const samples = [
			"โอบาดียา 1:1",
			"อบด 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (urk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (urk)", () => {
		assert.equal(p.parse("โยนา 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("โยน 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (urk)", () => {
		const samples = [
			"โยนา 1:1",
			"โยน 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (urk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (urk)", () => {
		assert.equal(p.parse("มีคา 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("มคา 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (urk)", () => {
		const samples = [
			"มีคา 1:1",
			"มคา 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (urk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (urk)", () => {
		assert.equal(p.parse("นาฮูม 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("นฮม 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (urk)", () => {
		const samples = [
			"นาฮูม 1:1",
			"นฮม 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (urk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (urk)", () => {
		assert.equal(p.parse("ฮาบากุก 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("ฮบก 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (urk)", () => {
		const samples = [
			"ฮาบากุก 1:1",
			"ฮบก 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (urk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (urk)", () => {
		assert.equal(p.parse("เซฟันยา 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("ซฟย 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (urk)", () => {
		const samples = [
			"เซฟันยา 1:1",
			"ซฟย 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (urk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (urk)", () => {
		assert.equal(p.parse("ฮักกัย 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("ฮกก 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (urk)", () => {
		const samples = [
			"ฮักกัย 1:1",
			"ฮกก 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (urk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (urk)", () => {
		assert.equal(p.parse("ซะคารียา 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("ซคร 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (urk)", () => {
		const samples = [
			"ซะคารียา 1:1",
			"ซคร 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (urk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (urk)", () => {
		assert.equal(p.parse("มาลาคี 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("มลค 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (urk)", () => {
		const samples = [
			"มาลาคี 1:1",
			"มลค 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (urk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (urk)", () => {
		assert.equal(p.parse("มัดทัย 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("มท. 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (urk)", () => {
		const samples = [
			"มัดทัย 1:1",
			"มท. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (urk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (urk)", () => {
		assert.equal(p.parse("มาระโก 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("มก. 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (urk)", () => {
		const samples = [
			"มาระโก 1:1",
			"มก. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (urk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (urk)", () => {
		assert.equal(p.parse("ลูกา 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("ลก. 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (urk)", () => {
		const samples = [
			"ลูกา 1:1",
			"ลก. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (urk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (urk)", () => {
		assert.equal(p.parse("1 โยฮัน 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 ยน. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. โยฮัน 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. ยน. 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (urk)", () => {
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
describe("Localized book 2John (urk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (urk)", () => {
		assert.equal(p.parse("2 โยฮัน 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 ยน. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. โยฮัน 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. ยน. 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (urk)", () => {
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
describe("Localized book 3John (urk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (urk)", () => {
		assert.equal(p.parse("3 โยฮัน 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 ยน. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. โยฮัน 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. ยน. 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (urk)", () => {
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
describe("Localized book John (urk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (urk)", () => {
		assert.equal(p.parse("โยฮัน 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ยน. 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (urk)", () => {
		const samples = [
			"โยฮัน 1:1",
			"ยน. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (urk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (urk)", () => {
		assert.equal(p.parse("ปือบูวัจ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("ปบ. 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (urk)", () => {
		const samples = [
			"ปือบูวัจ 1:1",
			"ปบ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (urk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (urk)", () => {
		assert.equal(p.parse("รม. 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("โรม 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (urk)", () => {
		const samples = [
			"รม. 1:1",
			"โรม 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (urk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (urk)", () => {
		assert.equal(p.parse("1 โกริน 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 กร. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. โกริน 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. กร. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (urk)", () => {
		const samples = [
			"1 โกริน 1:1",
			"1 กร. 1:1",
			"1. โกริน 1:1",
			"1. กร. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (urk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (urk)", () => {
		assert.equal(p.parse("2 โกริน 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 กร. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. โกริน 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. กร. 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (urk)", () => {
		const samples = [
			"2 โกริน 1:1",
			"2 กร. 1:1",
			"2. โกริน 1:1",
			"2. กร. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (urk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (urk)", () => {
		assert.equal(p.parse("โกโลซี 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("กซ. 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (urk)", () => {
		const samples = [
			"โกโลซี 1:1",
			"กซ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (urk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (urk)", () => {
		assert.equal(p.parse("ฆาลาเตีย 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("ฆล. 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (urk)", () => {
		const samples = [
			"ฆาลาเตีย 1:1",
			"ฆล. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (urk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (urk)", () => {
		assert.equal(p.parse("เอเฟซัด 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("อฟ. 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (urk)", () => {
		const samples = [
			"เอเฟซัด 1:1",
			"อฟ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (urk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (urk)", () => {
		assert.equal(p.parse("ฟีลิบปี 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ฟป. 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (urk)", () => {
		const samples = [
			"ฟีลิบปี 1:1",
			"ฟป. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (urk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (urk)", () => {
		assert.equal(p.parse("1 เทซะโลนิกา 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 ทซ. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. เทซะโลนิกา 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. ทซ. 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (urk)", () => {
		const samples = [
			"1 เทซะโลนิกา 1:1",
			"1 ทซ. 1:1",
			"1. เทซะโลนิกา 1:1",
			"1. ทซ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (urk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (urk)", () => {
		assert.equal(p.parse("2 เทซะโลนิกา 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 ทซ. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. เทซะโลนิกา 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. ทซ. 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (urk)", () => {
		const samples = [
			"2 เทซะโลนิกา 1:1",
			"2 ทซ. 1:1",
			"2. เทซะโลนิกา 1:1",
			"2. ทซ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (urk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (urk)", () => {
		assert.equal(p.parse("1 ทิโมที 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 ทท. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. ทิโมที 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. ทท. 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (urk)", () => {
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
describe("Localized book 2Tim (urk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (urk)", () => {
		assert.equal(p.parse("2 ทิโมที 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 ทท. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. ทิโมที 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. ทท. 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (urk)", () => {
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
describe("Localized book Titus (urk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (urk)", () => {
		assert.equal(p.parse("ทีตัด 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("ทต. 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (urk)", () => {
		const samples = [
			"ทีตัด 1:1",
			"ทต. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (urk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (urk)", () => {
		assert.equal(p.parse("ฟีเลโมน 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ฟม. 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (urk)", () => {
		const samples = [
			"ฟีเลโมน 1:1",
			"ฟม. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (urk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (urk)", () => {
		assert.equal(p.parse("ฮีบรู 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ฮบ. 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (urk)", () => {
		const samples = [
			"ฮีบรู 1:1",
			"ฮบ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (urk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (urk)", () => {
		assert.equal(p.parse("ยากอบ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ยก. 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (urk)", () => {
		const samples = [
			"ยากอบ 1:1",
			"ยก. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (urk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (urk)", () => {
		assert.equal(p.parse("1 เปโตร 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 ปต. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. เปโตร 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. ปต. 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (urk)", () => {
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
describe("Localized book 2Pet (urk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (urk)", () => {
		assert.equal(p.parse("2 เปโตร 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 ปต. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. เปโตร 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. ปต. 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (urk)", () => {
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
describe("Localized book Jude (urk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (urk)", () => {
		assert.equal(p.parse("ยูดา 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("ยด. 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (urk)", () => {
		const samples = [
			"ยูดา 1:1",
			"ยด. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (urk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (urk)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 โยฮัน - 3 โยฮัน").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 โยฮัน – 3 โยฮัน").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 โยฮัน — 3 โยฮัน").osis(), "1John.1-3John.1");
	});
});
