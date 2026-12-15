import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/saz.js";

describe("Localized book Gen (saz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (saz)", () => {
		assert.equal(p.parse("ஆதியாகமம் 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("ஆதி 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (saz)", () => {
		const samples = [
			"ஆதியாகமம் 1:1",
			"ஆதி 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (saz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (saz)", () => {
		assert.equal(p.parse("யாத்ராகமம் 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("யாத் 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (saz)", () => {
		const samples = [
			"யாத்ராகமம் 1:1",
			"யாத் 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (saz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (saz)", () => {
		assert.equal(p.parse("லேவியராகமம் 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("லேவி 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (saz)", () => {
		const samples = [
			"லேவியராகமம் 1:1",
			"லேவி 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (saz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (saz)", () => {
		assert.equal(p.parse("ஸங்க்²யாகமம் 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("ஸங்க் 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (saz)", () => {
		const samples = [
			"ஸங்க்²யாகமம் 1:1",
			"ஸங்க் 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (saz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (saz)", () => {
		assert.equal(p.parse("ரொட்னி 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (saz)", () => {
		const samples = [
			"ரொட்னி 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (saz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (saz)", () => {
		assert.equal(p.parse("தர்ஸன புஸ்தவ் 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("தர்ஸன 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (saz)", () => {
		const samples = [
			"தர்ஸன புஸ்தவ் 1:1",
			"தர்ஸன 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (saz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (saz)", () => {
		assert.equal(p.parse("உபாகமம் 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("உபா 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (saz)", () => {
		const samples = [
			"உபாகமம் 1:1",
			"உபா 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (saz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (saz)", () => {
		assert.equal(p.parse("யோசுவா 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("யோசு 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (saz)", () => {
		const samples = [
			"யோசுவா 1:1",
			"யோசு 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (saz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (saz)", () => {
		assert.equal(p.parse("நியாயாதிபதின் 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("நியா 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (saz)", () => {
		const samples = [
			"நியாயாதிபதின் 1:1",
			"நியா 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (saz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (saz)", () => {
		assert.equal(p.parse("ரூத் 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (saz)", () => {
		const samples = [
			"ரூத் 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (saz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (saz)", () => {
		assert.equal(p.parse("ஏசாயா 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("ஏசா 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (saz)", () => {
		const samples = [
			"ஏசாயா 1:1",
			"ஏசா 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (saz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (saz)", () => {
		assert.equal(p.parse("1 சாமுயேல் 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 சாமு 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. சாமுயேல் 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. சாமு 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (saz)", () => {
		const samples = [
			"1 சாமுயேல் 1:1",
			"1 சாமு 1:1",
			"1. சாமுயேல் 1:1",
			"1. சாமு 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (saz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (saz)", () => {
		assert.equal(p.parse("2 சாமுயேல் 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 சாமு 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. சாமுயேல் 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. சாமு 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (saz)", () => {
		const samples = [
			"2 சாமுயேல் 1:1",
			"2 சாமு 1:1",
			"2. சாமுயேல் 1:1",
			"2. சாமு 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (saz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (saz)", () => {
		assert.equal(p.parse("1 ரஜான் 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 ரஜா 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. ரஜான் 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. ரஜா 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (saz)", () => {
		const samples = [
			"1 ரஜான் 1:1",
			"1 ரஜா 1:1",
			"1. ரஜான் 1:1",
			"1. ரஜா 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (saz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (saz)", () => {
		assert.equal(p.parse("2 ரஜான் 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 ரஜா 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. ரஜான் 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. ரஜா 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (saz)", () => {
		const samples = [
			"2 ரஜான் 1:1",
			"2 ரஜா 1:1",
			"2. ரஜான் 1:1",
			"2. ரஜா 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (saz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (saz)", () => {
		assert.equal(p.parse("1 சரித்ரு 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 சரி 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. சரித்ரு 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. சரி 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (saz)", () => {
		const samples = [
			"1 சரித்ரு 1:1",
			"1 சரி 1:1",
			"1. சரித்ரு 1:1",
			"1. சரி 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (saz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (saz)", () => {
		assert.equal(p.parse("2 சரித்ரு 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 சரி 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. சரித்ரு 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. சரி 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (saz)", () => {
		const samples = [
			"2 சரித்ரு 1:1",
			"2 சரி 1:1",
			"2. சரித்ரு 1:1",
			"2. சரி 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (saz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (saz)", () => {
		assert.equal(p.parse("எஸ்ரா 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (saz)", () => {
		const samples = [
			"எஸ்ரா 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (saz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (saz)", () => {
		assert.equal(p.parse("நெகேமியா 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("நெகே 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (saz)", () => {
		const samples = [
			"நெகேமியா 1:1",
			"நெகே 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (saz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (saz)", () => {
		assert.equal(p.parse("எஸ்தர் 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("எஸ் 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (saz)", () => {
		const samples = [
			"எஸ்தர் 1:1",
			"எஸ் 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (saz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (saz)", () => {
		assert.equal(p.parse("யோபு 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (saz)", () => {
		const samples = [
			"யோபு 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (saz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (saz)", () => {
		assert.equal(p.parse("ஸங்கீதுன் 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("ஸங் 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (saz)", () => {
		const samples = [
			"ஸங்கீதுன் 1:1",
			"ஸங் 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (saz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (saz)", () => {
		assert.equal(p.parse("நீதி வத்தான் 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("நீதி 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (saz)", () => {
		const samples = [
			"நீதி வத்தான் 1:1",
			"நீதி 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (saz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (saz)", () => {
		assert.equal(p.parse("பிரஸங்கி 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("பிர 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (saz)", () => {
		const samples = [
			"பிரஸங்கி 1:1",
			"பிர 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (saz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (saz)", () => {
		assert.equal(p.parse("உன்னத கீத் 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("உன் 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (saz)", () => {
		const samples = [
			"உன்னத கீத் 1:1",
			"உன் 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (saz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (saz)", () => {
		assert.equal(p.parse("எரேமியா 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("எரே 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (saz)", () => {
		const samples = [
			"எரேமியா 1:1",
			"எரே 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (saz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (saz)", () => {
		assert.equal(p.parse("எசேக்கியேல் 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("எசே 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (saz)", () => {
		const samples = [
			"எசேக்கியேல் 1:1",
			"எசே 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (saz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (saz)", () => {
		assert.equal(p.parse("தானியேல் 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("தானி 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (saz)", () => {
		const samples = [
			"தானியேல் 1:1",
			"தானி 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (saz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (saz)", () => {
		assert.equal(p.parse("ஓசியா 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("ஓசி 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (saz)", () => {
		const samples = [
			"ஓசியா 1:1",
			"ஓசி 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (saz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (saz)", () => {
		assert.equal(p.parse("யோயேல் 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (saz)", () => {
		const samples = [
			"யோயேல் 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (saz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (saz)", () => {
		assert.equal(p.parse("ஆமோஸ் 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("ஆமோ 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (saz)", () => {
		const samples = [
			"ஆமோஸ் 1:1",
			"ஆமோ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (saz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (saz)", () => {
		assert.equal(p.parse("ஒபதியா 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("ஒப 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (saz)", () => {
		const samples = [
			"ஒபதியா 1:1",
			"ஒப 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (saz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (saz)", () => {
		assert.equal(p.parse("யோனா 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (saz)", () => {
		const samples = [
			"யோனா 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (saz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (saz)", () => {
		assert.equal(p.parse("மீகா 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (saz)", () => {
		const samples = [
			"மீகா 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (saz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (saz)", () => {
		assert.equal(p.parse("நாகூம் 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("நாகூ 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (saz)", () => {
		const samples = [
			"நாகூம் 1:1",
			"நாகூ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (saz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (saz)", () => {
		assert.equal(p.parse("ஆபகூக் 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("ஆப 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (saz)", () => {
		const samples = [
			"ஆபகூக் 1:1",
			"ஆப 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (saz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (saz)", () => {
		assert.equal(p.parse("செப்பனியா 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("செப் 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (saz)", () => {
		const samples = [
			"செப்பனியா 1:1",
			"செப் 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (saz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (saz)", () => {
		assert.equal(p.parse("ஆகாய் 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("ஆகா 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (saz)", () => {
		const samples = [
			"ஆகாய் 1:1",
			"ஆகா 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (saz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (saz)", () => {
		assert.equal(p.parse("சகரியா 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("சக 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (saz)", () => {
		const samples = [
			"சகரியா 1:1",
			"சக 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (saz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (saz)", () => {
		assert.equal(p.parse("மல்கியா 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("மல் 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (saz)", () => {
		const samples = [
			"மல்கியா 1:1",
			"மல் 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (saz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (saz)", () => {
		assert.equal(p.parse("மத்தேயு 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("மத் 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (saz)", () => {
		const samples = [
			"மத்தேயு 1:1",
			"மத் 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (saz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (saz)", () => {
		assert.equal(p.parse("மாற்கு 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (saz)", () => {
		const samples = [
			"மாற்கு 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (saz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (saz)", () => {
		assert.equal(p.parse("லூக்கா 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("லூக் 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (saz)", () => {
		const samples = [
			"லூக்கா 1:1",
			"லூக் 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (saz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (saz)", () => {
		assert.equal(p.parse("1 யோவான் 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 யோவா 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. யோவான் 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. யோவா 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (saz)", () => {
		const samples = [
			"1 யோவான் 1:1",
			"1 யோவா 1:1",
			"1. யோவான் 1:1",
			"1. யோவா 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (saz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (saz)", () => {
		assert.equal(p.parse("2 யோவான் 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 யோவா 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. யோவான் 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. யோவா 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (saz)", () => {
		const samples = [
			"2 யோவான் 1:1",
			"2 யோவா 1:1",
			"2. யோவான் 1:1",
			"2. யோவா 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (saz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (saz)", () => {
		assert.equal(p.parse("3 யோவான் 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 யோவா 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. யோவான் 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. யோவா 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (saz)", () => {
		const samples = [
			"3 யோவான் 1:1",
			"3 யோவா 1:1",
			"3. யோவான் 1:1",
			"3. யோவா 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (saz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (saz)", () => {
		assert.equal(p.parse("யோவான் 1:1").osis(), "John.1.1");
		assert.equal(p.parse("யோவா 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (saz)", () => {
		const samples = [
			"யோவான் 1:1",
			"யோவா 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (saz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (saz)", () => {
		assert.equal(p.parse("அப்போஸ்தலர் 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("அப் 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (saz)", () => {
		const samples = [
			"அப்போஸ்தலர் 1:1",
			"அப் 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (saz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (saz)", () => {
		assert.equal(p.parse("ரோமர் 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (saz)", () => {
		const samples = [
			"ரோமர் 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (saz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (saz)", () => {
		assert.equal(p.parse("1 கொரிந்தியர் 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 கொரி 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. கொரிந்தியர் 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. கொரி 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (saz)", () => {
		const samples = [
			"1 கொரிந்தியர் 1:1",
			"1 கொரி 1:1",
			"1. கொரிந்தியர் 1:1",
			"1. கொரி 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (saz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (saz)", () => {
		assert.equal(p.parse("2 கொரிந்தியர் 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 கொரி 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. கொரிந்தியர் 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. கொரி 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (saz)", () => {
		const samples = [
			"2 கொரிந்தியர் 1:1",
			"2 கொரி 1:1",
			"2. கொரிந்தியர் 1:1",
			"2. கொரி 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (saz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (saz)", () => {
		assert.equal(p.parse("கொலோசெயர் 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("கொலோ 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (saz)", () => {
		const samples = [
			"கொலோசெயர் 1:1",
			"கொலோ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (saz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (saz)", () => {
		assert.equal(p.parse("கலாத்தியர் 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("கலா 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (saz)", () => {
		const samples = [
			"கலாத்தியர் 1:1",
			"கலா 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (saz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (saz)", () => {
		assert.equal(p.parse("எபேசியர் 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("எபே 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (saz)", () => {
		const samples = [
			"எபேசியர் 1:1",
			"எபே 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (saz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (saz)", () => {
		assert.equal(p.parse("பிலிப்பியர் 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("பிலி 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (saz)", () => {
		const samples = [
			"பிலிப்பியர் 1:1",
			"பிலி 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (saz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (saz)", () => {
		assert.equal(p.parse("1 தெசலோனிக்கேயர் 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 தெச 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. தெசலோனிக்கேயர் 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. தெச 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (saz)", () => {
		const samples = [
			"1 தெசலோனிக்கேயர் 1:1",
			"1 தெச 1:1",
			"1. தெசலோனிக்கேயர் 1:1",
			"1. தெச 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (saz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (saz)", () => {
		assert.equal(p.parse("2 தெசலோனிக்கேயர் 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 தெச 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. தெசலோனிக்கேயர் 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. தெச 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (saz)", () => {
		const samples = [
			"2 தெசலோனிக்கேயர் 1:1",
			"2 தெச 1:1",
			"2. தெசலோனிக்கேயர் 1:1",
			"2. தெச 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (saz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (saz)", () => {
		assert.equal(p.parse("1 தீமோத்தேயு 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 தீமோ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. தீமோத்தேயு 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. தீமோ 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (saz)", () => {
		const samples = [
			"1 தீமோத்தேயு 1:1",
			"1 தீமோ 1:1",
			"1. தீமோத்தேயு 1:1",
			"1. தீமோ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (saz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (saz)", () => {
		assert.equal(p.parse("2 தீமோத்தேயு 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 தீமோ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. தீமோத்தேயு 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. தீமோ 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (saz)", () => {
		const samples = [
			"2 தீமோத்தேயு 1:1",
			"2 தீமோ 1:1",
			"2. தீமோத்தேயு 1:1",
			"2. தீமோ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (saz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (saz)", () => {
		assert.equal(p.parse("தீத்து 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("தீத் 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (saz)", () => {
		const samples = [
			"தீத்து 1:1",
			"தீத் 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (saz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (saz)", () => {
		assert.equal(p.parse("பிலேமோன் 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("பிலே 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (saz)", () => {
		const samples = [
			"பிலேமோன் 1:1",
			"பிலே 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (saz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (saz)", () => {
		assert.equal(p.parse("எபிரேயர் 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("எபி 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (saz)", () => {
		const samples = [
			"எபிரேயர் 1:1",
			"எபி 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (saz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (saz)", () => {
		assert.equal(p.parse("யாக்கோபு 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("யாக் 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (saz)", () => {
		const samples = [
			"யாக்கோபு 1:1",
			"யாக் 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (saz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (saz)", () => {
		assert.equal(p.parse("1 பேதுரு 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. பேதுரு 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (saz)", () => {
		const samples = [
			"1 பேதுரு 1:1",
			"1. பேதுரு 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (saz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (saz)", () => {
		assert.equal(p.parse("2 பேதுரு 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. பேதுரு 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (saz)", () => {
		const samples = [
			"2 பேதுரு 1:1",
			"2. பேதுரு 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (saz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (saz)", () => {
		assert.equal(p.parse("யூதா 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (saz)", () => {
		const samples = [
			"யூதா 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (saz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (saz)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 யோவான் - 3 யோவான்").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 யோவான் – 3 யோவான்").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 யோவான் — 3 யோவான்").osis(), "1John.1-3John.1");
	});
});
