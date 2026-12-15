import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/ori.js";

describe("Localized book Gen (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (ori)", () => {
		assert.equal(p.parse("ଆଦିପୁସ୍ତକ 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gen 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("ଆଦି 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (ori)", () => {
		const samples = [
			"ଆଦିପୁସ୍ତକ 1:1",
			"Gen 1:1",
			"ଆଦି 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (ori)", () => {
		assert.equal(p.parse("ଯାତ୍ରା ପୁସ୍ତକ 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("ଯାତ୍ରାପୁସ୍ତକ 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("ଯାତ୍ରା 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Exod 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (ori)", () => {
		const samples = [
			"ଯାତ୍ରା ପୁସ୍ତକ 1:1",
			"ଯାତ୍ରାପୁସ୍ତକ 1:1",
			"ଯାତ୍ରା 1:1",
			"Exod 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bel (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bel (ori)", () => {
		assert.equal(p.parse("Bel 1:1").osis(), "Bel.1.1");
	});
	it("should report the position of the whole reference: Bel (ori)", () => {
		const samples = [
			"Bel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (ori)", () => {
		assert.equal(p.parse("ଲେବୀୟ ପୁସ୍ତକ 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("ଲେବୀୟ 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lev 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (ori)", () => {
		const samples = [
			"ଲେବୀୟ ପୁସ୍ତକ 1:1",
			"ଲେବୀୟ 1:1",
			"Lev 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (ori)", () => {
		assert.equal(p.parse("ଗଣନା ପୁସ୍ତକ 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("ଗଣନା 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Num 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (ori)", () => {
		const samples = [
			"ଗଣନା ପୁସ୍ତକ 1:1",
			"ଗଣନା 1:1",
			"Num 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (ori)", () => {
		assert.equal(p.parse("Sir 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (ori)", () => {
		const samples = [
			"Sir 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (ori)", () => {
		assert.equal(p.parse("Wis 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (ori)", () => {
		const samples = [
			"Wis 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (ori)", () => {
		assert.equal(p.parse("ଯିରିମିୟଙ୍କ ବିଳାପ 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Lam 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (ori)", () => {
		const samples = [
			"ଯିରିମିୟଙ୍କ ବିଳାପ 1:1",
			"Lam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book EpJer (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: EpJer (ori)", () => {
		assert.equal(p.parse("EpJer 1:1").osis(), "EpJer.1.1");
	});
	it("should report the position of the whole reference: EpJer (ori)", () => {
		const samples = [
			"EpJer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (ori)", () => {
		assert.equal(p.parse("ଯୋହନଙ୍କ ପ୍ରତି ପ୍ରକାଶିତ ବାକ୍ୟ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Rev 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (ori)", () => {
		const samples = [
			"ଯୋହନଙ୍କ ପ୍ରତି ପ୍ରକାଶିତ ବାକ୍ୟ 1:1",
			"Rev 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrMan (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrMan (ori)", () => {
		assert.equal(p.parse("PrMan 1:1").osis(), "PrMan.1.1");
	});
	it("should report the position of the whole reference: PrMan (ori)", () => {
		const samples = [
			"PrMan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (ori)", () => {
		assert.equal(p.parse("ଦ୍ୱିତୀୟ ବିବରଣୀ 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("ଦ୍ୱିତୀୟ ବିବରଣ 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deut 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("ବିବରଣି 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (ori)", () => {
		const samples = [
			"ଦ୍ୱିତୀୟ ବିବରଣୀ 1:1",
			"ଦ୍ୱିତୀୟ ବିବରଣ 1:1",
			"Deut 1:1",
			"ବିବରଣି 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (ori)", () => {
		assert.equal(p.parse("ଯିହୋଶୂୟଙ୍କର ପୁସ୍ତକ 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("ଯିହୋଶୂୟଙ୍କର 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Josh 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (ori)", () => {
		const samples = [
			"ଯିହୋଶୂୟଙ୍କର ପୁସ୍ତକ 1:1",
			"ଯିହୋଶୂୟଙ୍କର 1:1",
			"Josh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (ori)", () => {
		assert.equal(p.parse("ବିଗ୍ଭରକର୍ତ୍ତାମାନଙ୍କ ବିବରଣ 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Judg 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (ori)", () => {
		const samples = [
			"ବିଗ୍ଭରକର୍ତ୍ତାମାନଙ୍କ ବିବରଣ 1:1",
			"Judg 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (ori)", () => {
		assert.equal(p.parse("ଋତର ବିବରଣ ପୁସ୍ତକ 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Ruth 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (ori)", () => {
		const samples = [
			"ଋତର ବିବରଣ ପୁସ୍ତକ 1:1",
			"Ruth 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Esd (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Esd (ori)", () => {
		assert.equal(p.parse("1Esd 1:1").osis(), "1Esd.1.1");
	});
	it("should report the position of the whole reference: 1Esd (ori)", () => {
		const samples = [
			"1Esd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Esd (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Esd (ori)", () => {
		assert.equal(p.parse("2Esd 1:1").osis(), "2Esd.1.1");
	});
	it("should report the position of the whole reference: 2Esd (ori)", () => {
		const samples = [
			"2Esd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (ori)", () => {
		assert.equal(p.parse("ଯିଶାଇୟ ଭବିଷ୍ୟଦ୍ବକ୍ତାଙ୍କର ପୁସ୍ତକ 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("ଯାଶାଇୟ 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("ଯିଶାଇୟ 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("ଯୀଶାଇୟ 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("ୟଶାଇୟ 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("ୟିଶାୟ 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isa 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (ori)", () => {
		const samples = [
			"ଯିଶାଇୟ ଭବିଷ୍ୟଦ୍ବକ୍ତାଙ୍କର ପୁସ୍ତକ 1:1",
			"ଯାଶାଇୟ 1:1",
			"ଯିଶାଇୟ 1:1",
			"ଯୀଶାଇୟ 1:1",
			"ୟଶାଇୟ 1:1",
			"ୟିଶାୟ 1:1",
			"Isa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (ori)", () => {
		assert.equal(p.parse("ପ୍ରଥମ ଶାମୁୟେଲଙ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("ପ୍ରଥମ ଶାମୁୟେଲ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("ପ୍ରଥମ. ଶାମୁୟେଲଙ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("ପ୍ରଥମ. ଶାମୁୟେଲ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 ଶାମୁୟେଲଙ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 ଶାମୁୟେଲ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. ଶାମୁୟେଲଙ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. ଶାମୁୟେଲ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("ଶାମୁୟେଲଙ୍କ ପ୍ରଥମ ପୁସ୍ତକ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sam 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (ori)", () => {
		const samples = [
			"ପ୍ରଥମ ଶାମୁୟେଲଙ 1:1",
			"ପ୍ରଥମ ଶାମୁୟେଲ 1:1",
			"ପ୍ରଥମ. ଶାମୁୟେଲଙ 1:1",
			"ପ୍ରଥମ. ଶାମୁୟେଲ 1:1",
			"1 ଶାମୁୟେଲଙ 1:1",
			"1 ଶାମୁୟେଲ 1:1",
			"1. ଶାମୁୟେଲଙ 1:1",
			"1. ଶାମୁୟେଲ 1:1",
			"ଶାମୁୟେଲଙ୍କ ପ୍ରଥମ ପୁସ୍ତକ 1:1",
			"1Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (ori)", () => {
		assert.equal(p.parse("ଦ୍ୱିତୀୟ ଶାମୁୟେଲଙ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("ଦ୍ୱିତୀୟ ଶାମୁୟେଲ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("ଦ୍ୱିତୀୟ. ଶାମୁୟେଲଙ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("ଦ୍ୱିତୀୟ. ଶାମୁୟେଲ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 ଶାମୁୟେଲଙ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 ଶାମୁୟେଲ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. ଶାମୁୟେଲଙ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. ଶାମୁୟେଲ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("ଶାମୁୟେଲଙ୍କ ଦ୍ୱିତୀୟ ପୁସ୍ତକ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sam 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (ori)", () => {
		const samples = [
			"ଦ୍ୱିତୀୟ ଶାମୁୟେଲଙ 1:1",
			"ଦ୍ୱିତୀୟ ଶାମୁୟେଲ 1:1",
			"ଦ୍ୱିତୀୟ. ଶାମୁୟେଲଙ 1:1",
			"ଦ୍ୱିତୀୟ. ଶାମୁୟେଲ 1:1",
			"2 ଶାମୁୟେଲଙ 1:1",
			"2 ଶାମୁୟେଲ 1:1",
			"2. ଶାମୁୟେଲଙ 1:1",
			"2. ଶାମୁୟେଲ 1:1",
			"ଶାମୁୟେଲଙ୍କ ଦ୍ୱିତୀୟ ପୁସ୍ତକ 1:1",
			"2Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (ori)", () => {
		assert.equal(p.parse("ପ୍ରଥମ ରାଜାବଳୀର 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("ପ୍ରଥମ ରାଜାବଳୀ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("ପ୍ରଥମ. ରାଜାବଳୀର 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("ପ୍ରଥମ. ରାଜାବଳୀ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 ରାଜାବଳୀର 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 ରାଜାବଳୀ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. ରାଜାବଳୀର 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. ରାଜାବଳୀ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("ରାଜାବଳୀର ପ୍ରଥମ ପୁସ୍ତକ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Kgs 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (ori)", () => {
		const samples = [
			"ପ୍ରଥମ ରାଜାବଳୀର 1:1",
			"ପ୍ରଥମ ରାଜାବଳୀ 1:1",
			"ପ୍ରଥମ. ରାଜାବଳୀର 1:1",
			"ପ୍ରଥମ. ରାଜାବଳୀ 1:1",
			"1 ରାଜାବଳୀର 1:1",
			"1 ରାଜାବଳୀ 1:1",
			"1. ରାଜାବଳୀର 1:1",
			"1. ରାଜାବଳୀ 1:1",
			"ରାଜାବଳୀର ପ୍ରଥମ ପୁସ୍ତକ 1:1",
			"1Kgs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (ori)", () => {
		assert.equal(p.parse("ଦ୍ୱିତୀୟ ରାଜାବଳୀର 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("ଦ୍ୱିତୀୟ ରାଜାବଳୀ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("ଦ୍ୱିତୀୟ. ରାଜାବଳୀର 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("ଦ୍ୱିତୀୟ. ରାଜାବଳୀ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 ରାଜାବଳୀର 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 ରାଜାବଳୀ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. ରାଜାବଳୀର 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. ରାଜାବଳୀ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("ରାଜାବଳୀର ଦ୍ୱିତୀୟ ପୁସ୍ତକ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Kgs 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (ori)", () => {
		const samples = [
			"ଦ୍ୱିତୀୟ ରାଜାବଳୀର 1:1",
			"ଦ୍ୱିତୀୟ ରାଜାବଳୀ 1:1",
			"ଦ୍ୱିତୀୟ. ରାଜାବଳୀର 1:1",
			"ଦ୍ୱିତୀୟ. ରାଜାବଳୀ 1:1",
			"2 ରାଜାବଳୀର 1:1",
			"2 ରାଜାବଳୀ 1:1",
			"2. ରାଜାବଳୀର 1:1",
			"2. ରାଜାବଳୀ 1:1",
			"ରାଜାବଳୀର ଦ୍ୱିତୀୟ ପୁସ୍ତକ 1:1",
			"2Kgs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (ori)", () => {
		assert.equal(p.parse("ପ୍ରଥମ ବଂଶାବଳୀର 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("ପ୍ରଥମ ବଂଶାବଳୀ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("ପ୍ରଥମ. ବଂଶାବଳୀର 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("ପ୍ରଥମ. ବଂଶାବଳୀ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 ବଂଶାବଳୀର 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 ବଂଶାବଳୀ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. ବଂଶାବଳୀର 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. ବଂଶାବଳୀ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("ବଂଶାବଳୀର ପ୍ରଥମ ପୁସ୍ତକ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Chr 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (ori)", () => {
		const samples = [
			"ପ୍ରଥମ ବଂଶାବଳୀର 1:1",
			"ପ୍ରଥମ ବଂଶାବଳୀ 1:1",
			"ପ୍ରଥମ. ବଂଶାବଳୀର 1:1",
			"ପ୍ରଥମ. ବଂଶାବଳୀ 1:1",
			"1 ବଂଶାବଳୀର 1:1",
			"1 ବଂଶାବଳୀ 1:1",
			"1. ବଂଶାବଳୀର 1:1",
			"1. ବଂଶାବଳୀ 1:1",
			"ବଂଶାବଳୀର ପ୍ରଥମ ପୁସ୍ତକ 1:1",
			"1Chr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (ori)", () => {
		assert.equal(p.parse("ଦ୍ୱିତୀୟ ବଂଶାବଳୀର 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("ଦ୍ୱିତୀୟ ବଂଶାବଳୀ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("ଦ୍ୱିତୀୟ. ବଂଶାବଳୀର 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("ଦ୍ୱିତୀୟ. ବଂଶାବଳୀ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 ବଂଶାବଳୀର 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 ବଂଶାବଳୀ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. ବଂଶାବଳୀର 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. ବଂଶାବଳୀ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("ବଂଶାବଳୀର ଦ୍ୱିତୀୟ ପୁସ୍ତକ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Chr 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (ori)", () => {
		const samples = [
			"ଦ୍ୱିତୀୟ ବଂଶାବଳୀର 1:1",
			"ଦ୍ୱିତୀୟ ବଂଶାବଳୀ 1:1",
			"ଦ୍ୱିତୀୟ. ବଂଶାବଳୀର 1:1",
			"ଦ୍ୱିତୀୟ. ବଂଶାବଳୀ 1:1",
			"2 ବଂଶାବଳୀର 1:1",
			"2 ବଂଶାବଳୀ 1:1",
			"2. ବଂଶାବଳୀର 1:1",
			"2. ବଂଶାବଳୀ 1:1",
			"ବଂଶାବଳୀର ଦ୍ୱିତୀୟ ପୁସ୍ତକ 1:1",
			"2Chr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (ori)", () => {
		assert.equal(p.parse("ଏଜ୍ରା 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezra 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (ori)", () => {
		const samples = [
			"ଏଜ୍ରା 1:1",
			"Ezra 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (ori)", () => {
		assert.equal(p.parse("ନିହିମିୟାଙ୍କର ପୁସ୍ତକ 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("ନିହିମିୟାଙ୍କର 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (ori)", () => {
		const samples = [
			"ନିହିମିୟାଙ୍କର ପୁସ୍ତକ 1:1",
			"ନିହିମିୟାଙ୍କର 1:1",
			"Neh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book GkEsth (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (ori)", () => {
		assert.equal(p.parse("GkEsth 1:1").osis(), "GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (ori)", () => {
		const samples = [
			"GkEsth 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (ori)", () => {
		assert.equal(p.parse("ଏଷ୍ଟର ବିବରଣ 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Esth 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (ori)", () => {
		const samples = [
			"ଏଷ୍ଟର ବିବରଣ 1:1",
			"Esth 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (ori)", () => {
		assert.equal(p.parse("ଆୟୁବ ପୁସ୍ତକ 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("ଆୟୁବ 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Job 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (ori)", () => {
		const samples = [
			"ଆୟୁବ ପୁସ୍ତକ 1:1",
			"ଆୟୁବ 1:1",
			"Job 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (ori)", () => {
		assert.equal(p.parse("ଗୀତିସଂହିତା 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("ଗାତସଂହିତା 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("ଗୀତସଂହିତା 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Ps 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (ori)", () => {
		const samples = [
			"ଗୀତିସଂହିତା 1:1",
			"ଗାତସଂହିତା 1:1",
			"ଗୀତସଂହିତା 1:1",
			"Ps 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrAzar (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrAzar (ori)", () => {
		assert.equal(p.parse("PrAzar 1:1").osis(), "PrAzar.1.1");
	});
	it("should report the position of the whole reference: PrAzar (ori)", () => {
		const samples = [
			"PrAzar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (ori)", () => {
		assert.equal(p.parse("ହିତୋପଦେଶ 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Prov 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (ori)", () => {
		const samples = [
			"ହିତୋପଦେଶ 1:1",
			"Prov 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (ori)", () => {
		assert.equal(p.parse("ଉପଦେଶକ 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eccl 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (ori)", () => {
		const samples = [
			"ଉପଦେଶକ 1:1",
			"Eccl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book SgThree (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: SgThree (ori)", () => {
		assert.equal(p.parse("SgThree 1:1").osis(), "SgThree.1.1");
	});
	it("should report the position of the whole reference: SgThree (ori)", () => {
		const samples = [
			"SgThree 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (ori)", () => {
		assert.equal(p.parse("ପରମଗୀତ 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Song 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (ori)", () => {
		const samples = [
			"ପରମଗୀତ 1:1",
			"Song 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (ori)", () => {
		assert.equal(p.parse("ଯିରିମିୟ ଭବିଷ୍ୟଦ୍ବକ୍ତାଙ୍କ ପୁସ୍ତକ 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("ଯିରିମିୟ 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (ori)", () => {
		const samples = [
			"ଯିରିମିୟ ଭବିଷ୍ୟଦ୍ବକ୍ତାଙ୍କ ପୁସ୍ତକ 1:1",
			"ଯିରିମିୟ 1:1",
			"Jer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (ori)", () => {
		assert.equal(p.parse("ଯିହିଜିକଲ ଭବିଷ୍ୟଦ୍ବକ୍ତାଙ୍କ ପୁସ୍ତକ 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("ଯିହିଜିକଲ 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezek 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (ori)", () => {
		const samples = [
			"ଯିହିଜିକଲ ଭବିଷ୍ୟଦ୍ବକ୍ତାଙ୍କ ପୁସ୍ତକ 1:1",
			"ଯିହିଜିକଲ 1:1",
			"Ezek 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (ori)", () => {
		assert.equal(p.parse("ଦାନିୟେଲଙ୍କ ପୁସ୍ତକ 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("ଦାନିୟେଲଙ 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (ori)", () => {
		const samples = [
			"ଦାନିୟେଲଙ୍କ ପୁସ୍ତକ 1:1",
			"ଦାନିୟେଲଙ 1:1",
			"Dan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (ori)", () => {
		assert.equal(p.parse("ହୋଶେୟ ଭବିଷ୍ୟଦ୍ବକ୍ତାଙ୍କ ପୁସ୍ତକ 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("ହୋଶହେ 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("ହୋଶେୟ 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (ori)", () => {
		const samples = [
			"ହୋଶେୟ ଭବିଷ୍ୟଦ୍ବକ୍ତାଙ୍କ ପୁସ୍ତକ 1:1",
			"ହୋଶହେ 1:1",
			"ହୋଶେୟ 1:1",
			"Hos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (ori)", () => {
		assert.equal(p.parse("ଯୋୟେଲ ଭବିଷ୍ୟଦ୍ବକ୍ତାଙ୍କ ପୁସ୍ତକ 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("ଯୋୟେଲ 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Joel 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (ori)", () => {
		const samples = [
			"ଯୋୟେଲ ଭବିଷ୍ୟଦ୍ବକ୍ତାଙ୍କ ପୁସ୍ତକ 1:1",
			"ଯୋୟେଲ 1:1",
			"Joel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (ori)", () => {
		assert.equal(p.parse("ଆମୋଷ ଭବିଷ୍ୟଦ୍ବକ୍ତାଙ୍କ ପୁସ୍ତକ 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amos 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("ଆମୋଷ 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (ori)", () => {
		const samples = [
			"ଆମୋଷ ଭବିଷ୍ୟଦ୍ବକ୍ତାଙ୍କ ପୁସ୍ତକ 1:1",
			"Amos 1:1",
			"ଆମୋଷ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (ori)", () => {
		assert.equal(p.parse("ଓବଦିଅ ଭବିଷ୍ୟଦ୍ବକ୍ତାଙ୍କ ପୁସ୍ତକ 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("ଓବଦିଅ 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obad 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (ori)", () => {
		const samples = [
			"ଓବଦିଅ ଭବିଷ୍ୟଦ୍ବକ୍ତାଙ୍କ ପୁସ୍ତକ 1:1",
			"ଓବଦିଅ 1:1",
			"Obad 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (ori)", () => {
		assert.equal(p.parse("ଯୂନସ ଭବିଷ୍ୟଦ୍ବକ୍ତାଙ୍କ ପୁସ୍ତକ 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jonah 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("ଯୂନସ 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (ori)", () => {
		const samples = [
			"ଯୂନସ ଭବିଷ୍ୟଦ୍ବକ୍ତାଙ୍କ ପୁସ୍ତକ 1:1",
			"Jonah 1:1",
			"ଯୂନସ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (ori)", () => {
		assert.equal(p.parse("ମୀଖା ଭବିଷ୍ୟଦ୍ବକ୍ତାଙ୍କ ପୁସ୍ତକ 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("ମିଖା 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("ମୀଖା 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mic 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (ori)", () => {
		const samples = [
			"ମୀଖା ଭବିଷ୍ୟଦ୍ବକ୍ତାଙ୍କ ପୁସ୍ତକ 1:1",
			"ମିଖା 1:1",
			"ମୀଖା 1:1",
			"Mic 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (ori)", () => {
		assert.equal(p.parse("ନାହୂମ ଭବିଷ୍ୟଦ୍ବକ୍ତାଙ୍କ ପୁସ୍ତକ 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("ନାହୂମ 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (ori)", () => {
		const samples = [
			"ନାହୂମ ଭବିଷ୍ୟଦ୍ବକ୍ତାଙ୍କ ପୁସ୍ତକ 1:1",
			"ନାହୂମ 1:1",
			"Nah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (ori)", () => {
		assert.equal(p.parse("ହବକ୍କୂକ ଭବିଷ୍ୟଦ୍ବକ୍ତାଙ୍କ ପୁସ୍ତକ 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("ହବକ୍କୂକ 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("ହବକୁକ୍ 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("ହବକୂକ୍ 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (ori)", () => {
		const samples = [
			"ହବକ୍କୂକ ଭବିଷ୍ୟଦ୍ବକ୍ତାଙ୍କ ପୁସ୍ତକ 1:1",
			"ହବକ୍କୂକ 1:1",
			"ହବକୁକ୍ 1:1",
			"ହବକୂକ୍ 1:1",
			"Hab 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (ori)", () => {
		assert.equal(p.parse("ସିଫନିୟ ଭବିଷ୍ୟଦ୍ବକ୍ତାଙ୍କ ପୁସ୍ତକ 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("ସିଫନିୟ 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zeph 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (ori)", () => {
		const samples = [
			"ସିଫନିୟ ଭବିଷ୍ୟଦ୍ବକ୍ତାଙ୍କ ପୁସ୍ତକ 1:1",
			"ସିଫନିୟ 1:1",
			"Zeph 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (ori)", () => {
		assert.equal(p.parse("ହାଗୟ ଭବିଷ୍ୟଦ୍ବକ୍ତାଙ୍କ ପୁସ୍ତକ 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("ହାଗୟ 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (ori)", () => {
		const samples = [
			"ହାଗୟ ଭବିଷ୍ୟଦ୍ବକ୍ତାଙ୍କ ପୁସ୍ତକ 1:1",
			"ହାଗୟ 1:1",
			"Hag 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (ori)", () => {
		assert.equal(p.parse("ଯିଖରିୟ ଭବିଷ୍ୟଦ୍ବକ୍ତାଙ୍କ ପୁସ୍ତକ 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("ଯିଖରିୟ 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zech 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (ori)", () => {
		const samples = [
			"ଯିଖରିୟ ଭବିଷ୍ୟଦ୍ବକ୍ତାଙ୍କ ପୁସ୍ତକ 1:1",
			"ଯିଖରିୟ 1:1",
			"Zech 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (ori)", () => {
		assert.equal(p.parse("ମଲାଖି ଭବିଷ୍ୟଦ୍ବକ୍ତାଙ୍କ ପୁସ୍ତକ 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("ମଲାଖି 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (ori)", () => {
		const samples = [
			"ମଲାଖି ଭବିଷ୍ୟଦ୍ବକ୍ତାଙ୍କ ପୁସ୍ତକ 1:1",
			"ମଲାଖି 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (ori)", () => {
		assert.equal(p.parse("ମାଥିଉ ଲିଖିତ ସୁସମାଗ୍ଭର 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("ମାଥିଉ 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matt 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (ori)", () => {
		const samples = [
			"ମାଥିଉ ଲିଖିତ ସୁସମାଗ୍ଭର 1:1",
			"ମାଥିଉ 1:1",
			"Matt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (ori)", () => {
		assert.equal(p.parse("ମାର୍କ ଲିଖିତ ସୁସମାଗ୍ଭର 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("ମାର୍କ 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (ori)", () => {
		const samples = [
			"ମାର୍କ ଲିଖିତ ସୁସମାଗ୍ଭର 1:1",
			"ମାର୍କ 1:1",
			"Mark 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (ori)", () => {
		assert.equal(p.parse("ଲୂକ ଲିଖିତ ସୁସମାଗ୍ଭର 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luke 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("ଲୂକ 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (ori)", () => {
		const samples = [
			"ଲୂକ ଲିଖିତ ସୁସମାଗ୍ଭର 1:1",
			"Luke 1:1",
			"ଲୂକ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (ori)", () => {
		assert.equal(p.parse("ପ୍ରଥମ ଯୋହନଙ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("ପ୍ରଥମ. ଯୋହନଙ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 ଯୋହନଙ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. ଯୋହନଙ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("ଯୋହନଙ୍କ ପ୍ରଥମ ପତ୍ର 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1John 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (ori)", () => {
		const samples = [
			"ପ୍ରଥମ ଯୋହନଙ 1:1",
			"ପ୍ରଥମ. ଯୋହନଙ 1:1",
			"1 ଯୋହନଙ 1:1",
			"1. ଯୋହନଙ 1:1",
			"ଯୋହନଙ୍କ ପ୍ରଥମ ପତ୍ର 1:1",
			"1John 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (ori)", () => {
		assert.equal(p.parse("ଦ୍ୱିତୀୟ ଯୋହନଙ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("ଦ୍ୱିତୀୟ. ଯୋହନଙ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 ଯୋହନଙ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. ଯୋହନଙ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("ଯୋହନଙ୍କ ଦ୍ୱିତୀୟ ପତ୍ର 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2John 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (ori)", () => {
		const samples = [
			"ଦ୍ୱିତୀୟ ଯୋହନଙ 1:1",
			"ଦ୍ୱିତୀୟ. ଯୋହନଙ 1:1",
			"2 ଯୋହନଙ 1:1",
			"2. ଯୋହନଙ 1:1",
			"ଯୋହନଙ୍କ ଦ୍ୱିତୀୟ ପତ୍ର 1:1",
			"2John 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (ori)", () => {
		assert.equal(p.parse("ତୃତୀୟ ଯୋହନଙ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("ତୃତୀୟ. ଯୋହନଙ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 ଯୋହନଙ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. ଯୋହନଙ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("ଯୋହନଙ୍କ ତୃତୀୟ ପତ୍ର 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3John 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (ori)", () => {
		const samples = [
			"ତୃତୀୟ ଯୋହନଙ 1:1",
			"ତୃତୀୟ. ଯୋହନଙ 1:1",
			"3 ଯୋହନଙ 1:1",
			"3. ଯୋହନଙ 1:1",
			"ଯୋହନଙ୍କ ତୃତୀୟ ପତ୍ର 1:1",
			"3John 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (ori)", () => {
		assert.equal(p.parse("ଯୋହନ ଲିଖିତ ସୁସମାଗ୍ଭର 1:1").osis(), "John.1.1");
		assert.equal(p.parse("John 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ଯୋହନ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (ori)", () => {
		const samples = [
			"ଯୋହନ ଲିଖିତ ସୁସମାଗ୍ଭର 1:1",
			"John 1:1",
			"ଯୋହନ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (ori)", () => {
		assert.equal(p.parse("ପ୍ରେରିତମାନଙ୍କ କାର୍ଯ୍ୟର ବିବରଣ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("ପ୍ରେରିତ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Acts 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (ori)", () => {
		const samples = [
			"ପ୍ରେରିତମାନଙ୍କ କାର୍ଯ୍ୟର ବିବରଣ 1:1",
			"ପ୍ରେରିତ 1:1",
			"Acts 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (ori)", () => {
		assert.equal(p.parse("ରୋମୀୟଙ୍କ ପ୍ରତି ପତ୍ର 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("ରୋମୀୟଙ୍କ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (ori)", () => {
		const samples = [
			"ରୋମୀୟଙ୍କ ପ୍ରତି ପତ୍ର 1:1",
			"ରୋମୀୟଙ୍କ 1:1",
			"Rom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (ori)", () => {
		assert.equal(p.parse("ପ୍ରଥମ କରିନ୍ଥୀୟଙ୍କ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("ପ୍ରଥମ କରିନ୍ଥୀୟ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("ପ୍ରଥମ. କରିନ୍ଥୀୟଙ୍କ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("ପ୍ରଥମ. କରିନ୍ଥୀୟ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 କରିନ୍ଥୀୟଙ୍କ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 କରିନ୍ଥୀୟ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. କରିନ୍ଥୀୟଙ୍କ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. କରିନ୍ଥୀୟ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("କରିନ୍ଥୀୟଙ୍କ ପ୍ରତି ପ୍ରଥମ ପତ୍ର 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Cor 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (ori)", () => {
		const samples = [
			"ପ୍ରଥମ କରିନ୍ଥୀୟଙ୍କ 1:1",
			"ପ୍ରଥମ କରିନ୍ଥୀୟ 1:1",
			"ପ୍ରଥମ. କରିନ୍ଥୀୟଙ୍କ 1:1",
			"ପ୍ରଥମ. କରିନ୍ଥୀୟ 1:1",
			"1 କରିନ୍ଥୀୟଙ୍କ 1:1",
			"1 କରିନ୍ଥୀୟ 1:1",
			"1. କରିନ୍ଥୀୟଙ୍କ 1:1",
			"1. କରିନ୍ଥୀୟ 1:1",
			"କରିନ୍ଥୀୟଙ୍କ ପ୍ରତି ପ୍ରଥମ ପତ୍ର 1:1",
			"1Cor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (ori)", () => {
		assert.equal(p.parse("ଦ୍ୱିତୀୟ କରିନ୍ଥୀୟଙ୍କ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("ଦ୍ୱିତୀୟ କରିନ୍ଥୀୟ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("ଦ୍ୱିତୀୟ. କରିନ୍ଥୀୟଙ୍କ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("ଦ୍ୱିତୀୟ. କରିନ୍ଥୀୟ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 କରିନ୍ଥୀୟଙ୍କ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 କରିନ୍ଥୀୟ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. କରିନ୍ଥୀୟଙ୍କ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. କରିନ୍ଥୀୟ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("କରିନ୍ଥୀୟଙ୍କ ପ୍ରତି ଦ୍ୱିତୀୟ ପତ୍ର 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Cor 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (ori)", () => {
		const samples = [
			"ଦ୍ୱିତୀୟ କରିନ୍ଥୀୟଙ୍କ 1:1",
			"ଦ୍ୱିତୀୟ କରିନ୍ଥୀୟ 1:1",
			"ଦ୍ୱିତୀୟ. କରିନ୍ଥୀୟଙ୍କ 1:1",
			"ଦ୍ୱିତୀୟ. କରିନ୍ଥୀୟ 1:1",
			"2 କରିନ୍ଥୀୟଙ୍କ 1:1",
			"2 କରିନ୍ଥୀୟ 1:1",
			"2. କରିନ୍ଥୀୟଙ୍କ 1:1",
			"2. କରିନ୍ଥୀୟ 1:1",
			"କରିନ୍ଥୀୟଙ୍କ ପ୍ରତି ଦ୍ୱିତୀୟ ପତ୍ର 1:1",
			"2Cor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (ori)", () => {
		assert.equal(p.parse("ଗାଲାତୀୟଙ୍କ ପ୍ରତି ପତ୍ର 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("ଗାଲାତୀୟଙ୍କ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (ori)", () => {
		const samples = [
			"ଗାଲାତୀୟଙ୍କ ପ୍ରତି ପତ୍ର 1:1",
			"ଗାଲାତୀୟଙ୍କ 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (ori)", () => {
		assert.equal(p.parse("ଏଫିସୀୟଙ୍କ ପ୍ରତି ପତ୍ର 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ଏଫିସୀୟଙ୍କ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Eph 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (ori)", () => {
		const samples = [
			"ଏଫିସୀୟଙ୍କ ପ୍ରତି ପତ୍ର 1:1",
			"ଏଫିସୀୟଙ୍କ 1:1",
			"Eph 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (ori)", () => {
		assert.equal(p.parse("ଫିଲିପ୍ପୀୟଙ୍କ ପ୍ରତି ପତ୍ର 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ଫିଲିପ୍ପୀୟଙ୍କ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Phil 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (ori)", () => {
		const samples = [
			"ଫିଲିପ୍ପୀୟଙ୍କ ପ୍ରତି ପତ୍ର 1:1",
			"ଫିଲିପ୍ପୀୟଙ୍କ 1:1",
			"Phil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (ori)", () => {
		assert.equal(p.parse("କଲସୀୟଙ୍କ ପ୍ରତି ପତ୍ର 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("କଲସୀୟଙ୍କ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Col 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (ori)", () => {
		const samples = [
			"କଲସୀୟଙ୍କ ପ୍ରତି ପତ୍ର 1:1",
			"କଲସୀୟଙ୍କ 1:1",
			"Col 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (ori)", () => {
		assert.equal(p.parse("ପ୍ରଥମ ଥେସଲନୀକୀୟଙ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("ପ୍ରଥମ. ଥେସଲନୀକୀୟଙ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 ଥେସଲନୀକୀୟଙ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. ଥେସଲନୀକୀୟଙ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("ଥେସଲନୀକୀୟଙ୍କ ପ୍ରତି ପ୍ରଥମ ପତ୍ର 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Thess 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (ori)", () => {
		const samples = [
			"ପ୍ରଥମ ଥେସଲନୀକୀୟଙ 1:1",
			"ପ୍ରଥମ. ଥେସଲନୀକୀୟଙ 1:1",
			"1 ଥେସଲନୀକୀୟଙ 1:1",
			"1. ଥେସଲନୀକୀୟଙ 1:1",
			"ଥେସଲନୀକୀୟଙ୍କ ପ୍ରତି ପ୍ରଥମ ପତ୍ର 1:1",
			"1Thess 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (ori)", () => {
		assert.equal(p.parse("ଦ୍ୱିତୀୟ ଥେସଲନୀକୀୟଙ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("ଦ୍ୱିତୀୟ. ଥେସଲନୀକୀୟଙ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 ଥେସଲନୀକୀୟଙ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. ଥେସଲନୀକୀୟଙ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("ଥେସଲନୀକୀୟଙ୍କ ପ୍ରତି ଦ୍ୱିତୀୟ ପତ୍ର 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Thess 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (ori)", () => {
		const samples = [
			"ଦ୍ୱିତୀୟ ଥେସଲନୀକୀୟଙ 1:1",
			"ଦ୍ୱିତୀୟ. ଥେସଲନୀକୀୟଙ 1:1",
			"2 ଥେସଲନୀକୀୟଙ 1:1",
			"2. ଥେସଲନୀକୀୟଙ 1:1",
			"ଥେସଲନୀକୀୟଙ୍କ ପ୍ରତି ଦ୍ୱିତୀୟ ପତ୍ର 1:1",
			"2Thess 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (ori)", () => {
		assert.equal(p.parse("ପ୍ରଥମ ତୀମଥିଙ୍କ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("ପ୍ରଥମ. ତୀମଥିଙ୍କ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 ତୀମଥିଙ୍କ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. ତୀମଥିଙ୍କ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("ତୀମଥିଙ୍କ ପ୍ରତି ପ୍ରଥମ ପତ୍ର 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (ori)", () => {
		const samples = [
			"ପ୍ରଥମ ତୀମଥିଙ୍କ 1:1",
			"ପ୍ରଥମ. ତୀମଥିଙ୍କ 1:1",
			"1 ତୀମଥିଙ୍କ 1:1",
			"1. ତୀମଥିଙ୍କ 1:1",
			"ତୀମଥିଙ୍କ ପ୍ରତି ପ୍ରଥମ ପତ୍ର 1:1",
			"1Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (ori)", () => {
		assert.equal(p.parse("ଦ୍ୱିତୀୟ ତୀମଥିଙ୍କ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("ଦ୍ୱିତୀୟ. ତୀମଥିଙ୍କ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 ତୀମଥିଙ୍କ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. ତୀମଥିଙ୍କ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("ତୀମଥିଙ୍କ ପ୍ରତି ଦ୍ୱିତୀୟ ପତ୍ର 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (ori)", () => {
		const samples = [
			"ଦ୍ୱିତୀୟ ତୀମଥିଙ୍କ 1:1",
			"ଦ୍ୱିତୀୟ. ତୀମଥିଙ୍କ 1:1",
			"2 ତୀମଥିଙ୍କ 1:1",
			"2. ତୀମଥିଙ୍କ 1:1",
			"ତୀମଥିଙ୍କ ପ୍ରତି ଦ୍ୱିତୀୟ ପତ୍ର 1:1",
			"2Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (ori)", () => {
		assert.equal(p.parse("ତୀତସଙ୍କ ପ୍ରତି ପତ୍ର 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("ତୀତସଙ୍କ 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Titus 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (ori)", () => {
		const samples = [
			"ତୀତସଙ୍କ ପ୍ରତି ପତ୍ର 1:1",
			"ତୀତସଙ୍କ 1:1",
			"Titus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (ori)", () => {
		assert.equal(p.parse("ଫିଲୀମୋନଙ୍କ ପ୍ରତି ପତ୍ର 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ଫିଲୀମୋନଙ୍କ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Phlm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (ori)", () => {
		const samples = [
			"ଫିଲୀମୋନଙ୍କ ପ୍ରତି ପତ୍ର 1:1",
			"ଫିଲୀମୋନଙ୍କ 1:1",
			"Phlm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (ori)", () => {
		assert.equal(p.parse("ଏବ୍ରୀ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (ori)", () => {
		const samples = [
			"ଏବ୍ରୀ 1:1",
			"Heb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (ori)", () => {
		assert.equal(p.parse("ଯାକୁବଙ୍କ ପତ୍ର 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ଯାକୁବଙ୍କ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jas 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (ori)", () => {
		const samples = [
			"ଯାକୁବଙ୍କ ପତ୍ର 1:1",
			"ଯାକୁବଙ୍କ 1:1",
			"Jas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (ori)", () => {
		assert.equal(p.parse("ପ୍ରଥମ ପିତରଙ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("ପ୍ରଥମ. ପିତରଙ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 ପିତରଙ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. ପିତରଙ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("ପିତରଙ୍କ ପ୍ରଥମ ପତ୍ର 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pet 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (ori)", () => {
		const samples = [
			"ପ୍ରଥମ ପିତରଙ 1:1",
			"ପ୍ରଥମ. ପିତରଙ 1:1",
			"1 ପିତରଙ 1:1",
			"1. ପିତରଙ 1:1",
			"ପିତରଙ୍କ ପ୍ରଥମ ପତ୍ର 1:1",
			"1Pet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (ori)", () => {
		assert.equal(p.parse("ଦ୍ୱିତୀୟ ପିତରଙ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("ଦ୍ୱିତୀୟ. ପିତରଙ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 ପିତରଙ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. ପିତରଙ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("ପିତରଙ୍କ ଦ୍ୱିତୀୟ ପତ୍ର 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pet 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (ori)", () => {
		const samples = [
			"ଦ୍ୱିତୀୟ ପିତରଙ 1:1",
			"ଦ୍ୱିତୀୟ. ପିତରଙ 1:1",
			"2 ପିତରଙ 1:1",
			"2. ପିତରଙ 1:1",
			"ପିତରଙ୍କ ଦ୍ୱିତୀୟ ପତ୍ର 1:1",
			"2Pet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (ori)", () => {
		assert.equal(p.parse("ଯିହୂଦାଙ୍କ ପତ୍ର 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("ଯିହୂଦାଙ୍କ 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jude 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (ori)", () => {
		const samples = [
			"ଯିହୂଦାଙ୍କ ପତ୍ର 1:1",
			"ଯିହୂଦାଙ୍କ 1:1",
			"Jude 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (ori)", () => {
		assert.equal(p.parse("Tob 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (ori)", () => {
		const samples = [
			"Tob 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (ori)", () => {
		assert.equal(p.parse("Jdt 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (ori)", () => {
		const samples = [
			"Jdt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (ori)", () => {
		assert.equal(p.parse("Bar 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (ori)", () => {
		const samples = [
			"Bar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sus (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sus (ori)", () => {
		assert.equal(p.parse("Sus 1:1").osis(), "Sus.1.1");
	});
	it("should report the position of the whole reference: Sus (ori)", () => {
		const samples = [
			"Sus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (ori)", () => {
		assert.equal(p.parse("2Macc 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (ori)", () => {
		const samples = [
			"2Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3Macc (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3Macc (ori)", () => {
		assert.equal(p.parse("3Macc 1:1").osis(), "3Macc.1.1");
	});
	it("should report the position of the whole reference: 3Macc (ori)", () => {
		const samples = [
			"3Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 4Macc (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 4Macc (ori)", () => {
		assert.equal(p.parse("4Macc 1:1").osis(), "4Macc.1.1");
	});
	it("should report the position of the whole reference: 4Macc (ori)", () => {
		const samples = [
			"4Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (ori)", () => {
		assert.equal(p.parse("1Macc 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (ori)", () => {
		const samples = [
			"1Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (ori)", () => {
		assert.equal(p.parse("Titus 1:1 ଠାରୁ 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Matt 1ଠାରୁ2").osis(), "Matt.1-Matt.2");
		assert.equal(p.parse("Phlm 2 ଠାରୁ 3").osis(), "Phlm.1.2-Phlm.1.3");
	});
});
describe("Parser helper should handle chapters (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (ori)", () => {
		assert.equal(p.parse("Titus 1:1, chapter 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 chapter 6").osis(), "Matt.3.4,Matt.6");
	});
});
describe("Parser helper should handle verses (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle verses (ori)", () => {
		assert.equal(p.parse("Exod 1:1 verse 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm verse 6").osis(), "Phlm.1.6");
	});
});
describe("Parser helper should handle 'and' (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'and' (ori)", () => {
		assert.equal(p.parse("Exod 1:1 and 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 and 6").osis(), "Phlm.1.2,Phlm.1.6");
	});
});
describe("Parser helper should handle titles (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle titles (ori)", () => {
		assert.equal(p.parse("Ps 3 title, 4:2, 5:title").osis(), "Ps.3.1,Ps.4.2,Ps.5.1");
	});
});
describe("Parser helper should handle 'ff' (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'ff' (ori)", () => {
		assert.equal(p.parse("Rev 3ff, 4:2ff").osis(), "Rev.3-Rev.22,Rev.4.2-Rev.4.11");
	});
});
describe("Parser helper should handle translations (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle translations (ori)", () => {
		assert.deepEqual(p.parse("Lev 1 (ERV)").osis_and_translations(), [["Lev.1","ERV"]]);
	});
});
describe("Parser helper should handle book ranges (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (ori)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("ପ୍ରଥମ ଯୋହନଙ ଠାରୁ ତୃତୀୟ ଯୋହନଙ").osis(), "1John.1-3John.1");
	});
});
describe("Parser helper should handle boundaries (ori)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle boundaries (ori)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("—Matt—").osis(), "Matt.1-Matt.28");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("“Matt 1:1”").osis(), "Matt.1.1");
	});
});
