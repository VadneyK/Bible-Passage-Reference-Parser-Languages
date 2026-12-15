import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/mri.js";

describe("Localized book Gen (mri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (mri)", () => {
		assert.equal(p.parse("Kenehi 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Kene 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (mri)", () => {
		const samples = [
			"Kenehi 1:1",
			"Kene 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (mri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (mri)", () => {
		assert.equal(p.parse("Ekoruhe 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Ekor 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (mri)", () => {
		const samples = [
			"Ekoruhe 1:1",
			"Ekor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (mri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (mri)", () => {
		assert.equal(p.parse("Rewitikuha 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Rewi 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (mri)", () => {
		const samples = [
			"Rewitikuha 1:1",
			"Rewi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (mri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (mri)", () => {
		assert.equal(p.parse("Tauanga 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Taua 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (mri)", () => {
		const samples = [
			"Tauanga 1:1",
			"Taua 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (mri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (mri)", () => {
		assert.equal(p.parse("Ngā Tangi 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Tangi 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Tang 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (mri)", () => {
		const samples = [
			"Ngā Tangi 1:1",
			"Tangi 1:1",
			"Tang 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (mri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (mri)", () => {
		assert.equal(p.parse("Whakakitenga 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Kite 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (mri)", () => {
		const samples = [
			"Whakakitenga 1:1",
			"Kite 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (mri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (mri)", () => {
		assert.equal(p.parse("Tiuteronomi 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Tiut 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (mri)", () => {
		const samples = [
			"Tiuteronomi 1:1",
			"Tiut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (mri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (mri)", () => {
		assert.equal(p.parse("Hohua 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Hohu 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (mri)", () => {
		const samples = [
			"Hohua 1:1",
			"Hohu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (mri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (mri)", () => {
		assert.equal(p.parse("Kaiwhakariterite 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Kwhk 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (mri)", () => {
		const samples = [
			"Kaiwhakariterite 1:1",
			"Kwhk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (mri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (mri)", () => {
		assert.equal(p.parse("Rutu 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (mri)", () => {
		const samples = [
			"Rutu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (mri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (mri)", () => {
		assert.equal(p.parse("Ihaia 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Ihāia 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Ihai 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Ihāi 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (mri)", () => {
		const samples = [
			"Ihaia 1:1",
			"Ihāia 1:1",
			"Ihai 1:1",
			"Ihāi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (mri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (mri)", () => {
		assert.equal(p.parse("1 Hamuera 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Hamuera 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Ham 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (mri)", () => {
		const samples = [
			"1 Hamuera 1:1",
			"1. Hamuera 1:1",
			"1Ham 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (mri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (mri)", () => {
		assert.equal(p.parse("2 Hamuera 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Hamuera 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Ham 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (mri)", () => {
		const samples = [
			"2 Hamuera 1:1",
			"2. Hamuera 1:1",
			"2Ham 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (mri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (mri)", () => {
		assert.equal(p.parse("1 Kingi 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Kīngi 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Kingi 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Kīngi 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Kng 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (mri)", () => {
		const samples = [
			"1 Kingi 1:1",
			"1 Kīngi 1:1",
			"1. Kingi 1:1",
			"1. Kīngi 1:1",
			"1Kng 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (mri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (mri)", () => {
		assert.equal(p.parse("2 Kingi 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Kīngi 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Kingi 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Kīngi 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Kng 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (mri)", () => {
		const samples = [
			"2 Kingi 1:1",
			"2 Kīngi 1:1",
			"2. Kingi 1:1",
			"2. Kīngi 1:1",
			"2Kng 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (mri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (mri)", () => {
		assert.equal(p.parse("1 Whakapapa 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Whakapapa 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Wkp 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (mri)", () => {
		const samples = [
			"1 Whakapapa 1:1",
			"1. Whakapapa 1:1",
			"1Wkp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (mri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (mri)", () => {
		assert.equal(p.parse("2 Whakapapa 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Whakapapa 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Wkp 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (mri)", () => {
		const samples = [
			"2 Whakapapa 1:1",
			"2. Whakapapa 1:1",
			"2Wkp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (mri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (mri)", () => {
		assert.equal(p.parse("Etera 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Eter 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (mri)", () => {
		const samples = [
			"Etera 1:1",
			"Eter 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (mri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (mri)", () => {
		assert.equal(p.parse("Nehemia 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nehe 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (mri)", () => {
		const samples = [
			"Nehemia 1:1",
			"Nehe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (mri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (mri)", () => {
		assert.equal(p.parse("Ehetere 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Ehet 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (mri)", () => {
		const samples = [
			"Ehetere 1:1",
			"Ehet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (mri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (mri)", () => {
		assert.equal(p.parse("Hopa 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (mri)", () => {
		const samples = [
			"Hopa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (mri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (mri)", () => {
		assert.equal(p.parse("Whakatauki 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Wtki 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (mri)", () => {
		const samples = [
			"Whakatauki 1:1",
			"Wtki 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (mri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (mri)", () => {
		assert.equal(p.parse("Kaikauwhau 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Kkwh 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (mri)", () => {
		const samples = [
			"Kaikauwhau 1:1",
			"Kkwh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (mri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (mri)", () => {
		assert.equal(p.parse("Waiata a Horomona 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Waih 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (mri)", () => {
		const samples = [
			"Waiata a Horomona 1:1",
			"Waih 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (mri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (mri)", () => {
		assert.equal(p.parse("Waiata 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Waia 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (mri)", () => {
		const samples = [
			"Waiata 1:1",
			"Waia 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (mri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (mri)", () => {
		assert.equal(p.parse("Heremaia 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Here 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (mri)", () => {
		const samples = [
			"Heremaia 1:1",
			"Here 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (mri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (mri)", () => {
		assert.equal(p.parse("Ehekiera 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ehek 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (mri)", () => {
		const samples = [
			"Ehekiera 1:1",
			"Ehek 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (mri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (mri)", () => {
		assert.equal(p.parse("Raniera 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Rani 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (mri)", () => {
		const samples = [
			"Raniera 1:1",
			"Rani 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (mri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (mri)", () => {
		assert.equal(p.parse("Hohea 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hōhea 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hohe 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hōhe 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (mri)", () => {
		const samples = [
			"Hohea 1:1",
			"Hōhea 1:1",
			"Hohe 1:1",
			"Hōhe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (mri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (mri)", () => {
		assert.equal(p.parse("Hoera 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Hoer 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (mri)", () => {
		const samples = [
			"Hoera 1:1",
			"Hoer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (mri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (mri)", () => {
		assert.equal(p.parse("Amoho 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Āmoho 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amoh 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Āmoh 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (mri)", () => {
		const samples = [
			"Amoho 1:1",
			"Āmoho 1:1",
			"Amoh 1:1",
			"Āmoh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (mri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (mri)", () => {
		assert.equal(p.parse("Oparia 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Opāria 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Opar 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Opār 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (mri)", () => {
		const samples = [
			"Oparia 1:1",
			"Opāria 1:1",
			"Opar 1:1",
			"Opār 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (mri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (mri)", () => {
		assert.equal(p.parse("Hona 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (mri)", () => {
		const samples = [
			"Hona 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (mri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (mri)", () => {
		assert.equal(p.parse("Mika 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (mri)", () => {
		const samples = [
			"Mika 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (mri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (mri)", () => {
		assert.equal(p.parse("Nahumu 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nahu 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (mri)", () => {
		const samples = [
			"Nahumu 1:1",
			"Nahu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (mri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (mri)", () => {
		assert.equal(p.parse("Hapakuku 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hapa 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (mri)", () => {
		const samples = [
			"Hapakuku 1:1",
			"Hapa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (mri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (mri)", () => {
		assert.equal(p.parse("Tepania 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Tepa 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (mri)", () => {
		const samples = [
			"Tepania 1:1",
			"Tepa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (mri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (mri)", () => {
		assert.equal(p.parse("Hakai 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hākai 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Haka 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hāka 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (mri)", () => {
		const samples = [
			"Hakai 1:1",
			"Hākai 1:1",
			"Haka 1:1",
			"Hāka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (mri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (mri)", () => {
		assert.equal(p.parse("Hakaraia 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Hakr 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (mri)", () => {
		const samples = [
			"Hakaraia 1:1",
			"Hakr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (mri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (mri)", () => {
		assert.equal(p.parse("Maraki 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mara 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (mri)", () => {
		const samples = [
			"Maraki 1:1",
			"Mara 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (mri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (mri)", () => {
		assert.equal(p.parse("Matiu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mati 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (mri)", () => {
		const samples = [
			"Matiu 1:1",
			"Mati 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (mri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (mri)", () => {
		assert.equal(p.parse("Maka 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Māka 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (mri)", () => {
		const samples = [
			"Maka 1:1",
			"Māka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (mri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (mri)", () => {
		assert.equal(p.parse("Ruka 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (mri)", () => {
		const samples = [
			"Ruka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (mri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (mri)", () => {
		assert.equal(p.parse("1Hoa 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Hoani 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Hoani 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (mri)", () => {
		const samples = [
			"1Hoa 1:1",
			"1 Hoani 1:1",
			"1. Hoani 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (mri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (mri)", () => {
		assert.equal(p.parse("2Hoa 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Hoani 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Hoani 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (mri)", () => {
		const samples = [
			"2Hoa 1:1",
			"2 Hoani 1:1",
			"2. Hoani 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (mri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (mri)", () => {
		assert.equal(p.parse("3 Hoani 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Hoa 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (mri)", () => {
		const samples = [
			"3 Hoani 1:1",
			"3Hoa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (mri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (mri)", () => {
		assert.equal(p.parse("Hoani 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Hoan 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (mri)", () => {
		const samples = [
			"Hoani 1:1",
			"Hoan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (mri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (mri)", () => {
		assert.equal(p.parse("Ngā Mahi 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Mahi 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (mri)", () => {
		const samples = [
			"Ngā Mahi 1:1",
			"Mahi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (mri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (mri)", () => {
		assert.equal(p.parse("Roma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rōma 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (mri)", () => {
		const samples = [
			"Roma 1:1",
			"Rōma 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (mri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (mri)", () => {
		assert.equal(p.parse("1 Koriniti 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Koriniti 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Kor 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (mri)", () => {
		const samples = [
			"1 Koriniti 1:1",
			"1. Koriniti 1:1",
			"1Kor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (mri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (mri)", () => {
		assert.equal(p.parse("2 Koriniti 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Koriniti 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Kor 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (mri)", () => {
		const samples = [
			"2 Koriniti 1:1",
			"2. Koriniti 1:1",
			"2Kor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (mri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (mri)", () => {
		assert.equal(p.parse("Korohe 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Koro 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (mri)", () => {
		const samples = [
			"Korohe 1:1",
			"Koro 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (mri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (mri)", () => {
		assert.equal(p.parse("Karatia 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Kara 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (mri)", () => {
		const samples = [
			"Karatia 1:1",
			"Kara 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (mri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (mri)", () => {
		assert.equal(p.parse("Epeha 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Epeh 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (mri)", () => {
		const samples = [
			"Epeha 1:1",
			"Epeh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (mri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (mri)", () => {
		assert.equal(p.parse("Piripai 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Pirp 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (mri)", () => {
		const samples = [
			"Piripai 1:1",
			"Pirp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (mri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (mri)", () => {
		assert.equal(p.parse("1 Teharonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Teharonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Teh 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (mri)", () => {
		const samples = [
			"1 Teharonika 1:1",
			"1. Teharonika 1:1",
			"1Teh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (mri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (mri)", () => {
		assert.equal(p.parse("2 Teharonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Teharonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Teh 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (mri)", () => {
		const samples = [
			"2 Teharonika 1:1",
			"2. Teharonika 1:1",
			"2Teh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (mri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (mri)", () => {
		assert.equal(p.parse("1 Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (mri)", () => {
		const samples = [
			"1 Timoti 1:1",
			"1. Timoti 1:1",
			"1Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (mri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (mri)", () => {
		assert.equal(p.parse("2 Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (mri)", () => {
		const samples = [
			"2 Timoti 1:1",
			"2. Timoti 1:1",
			"2Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (mri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (mri)", () => {
		assert.equal(p.parse("Taituha 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tait 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (mri)", () => {
		const samples = [
			"Taituha 1:1",
			"Tait 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (mri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (mri)", () => {
		assert.equal(p.parse("Pirimona 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Prmn 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (mri)", () => {
		const samples = [
			"Pirimona 1:1",
			"Prmn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (mri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (mri)", () => {
		assert.equal(p.parse("Ngā Hiperu 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hiperu 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hepe 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hipe 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (mri)", () => {
		const samples = [
			"Ngā Hiperu 1:1",
			"Hiperu 1:1",
			"Hepe 1:1",
			"Hipe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (mri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (mri)", () => {
		assert.equal(p.parse("Hemi 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Hēmi 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (mri)", () => {
		const samples = [
			"Hemi 1:1",
			"Hēmi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (mri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (mri)", () => {
		assert.equal(p.parse("1 Pita 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pita 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pit 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (mri)", () => {
		const samples = [
			"1 Pita 1:1",
			"1. Pita 1:1",
			"1Pit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (mri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (mri)", () => {
		assert.equal(p.parse("2 Pita 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pita 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pit 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (mri)", () => {
		const samples = [
			"2 Pita 1:1",
			"2. Pita 1:1",
			"2Pit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (mri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (mri)", () => {
		assert.equal(p.parse("Hura 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Hūrā 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (mri)", () => {
		const samples = [
			"Hura 1:1",
			"Hūrā 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (mri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (mri)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Hoa - 3 Hoani").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Hoa – 3 Hoani").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Hoa — 3 Hoani").osis(), "1John.1-3John.1");
	});
});
