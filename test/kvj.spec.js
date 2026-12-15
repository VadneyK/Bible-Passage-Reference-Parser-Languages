import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/kvj.js";

describe("Localized book Gen (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (kvj)", () => {
		assert.equal(p.parse("Gha ta Wəshi 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Ghw 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (kvj)", () => {
		const samples = [
			"Gha ta Wəshi 1:1",
			"Ghw 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (kvj)", () => {
		assert.equal(p.parse("Shave 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Shv 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (kvj)", () => {
		const samples = [
			"Shave 1:1",
			"Shv 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bel (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bel (kvj)", () => {
		assert.equal(p.parse("Bɛl ba'a Shishi nya wəba 1:1").osis(), "Bel.1.1");
		assert.equal(p.parse("Bɛl 1:1").osis(), "Bel.1.1");
	});
	it("should report the position of the whole reference: Bel (kvj)", () => {
		const samples = [
			"Bɛl ba'a Shishi nya wəba 1:1",
			"Bɛl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (kvj)", () => {
		assert.equal(p.parse("Ka Lɛvi 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Klv 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (kvj)", () => {
		const samples = [
			"Ka Lɛvi 1:1",
			"Klv 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (kvj)", () => {
		assert.equal(p.parse("Ɓela 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Ɓla 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (kvj)", () => {
		const samples = [
			"Ɓela 1:1",
			"Ɓla 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (kvj)", () => {
		assert.equal(p.parse("Bɛn Sirak 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Bns 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (kvj)", () => {
		const samples = [
			"Bɛn Sirak 1:1",
			"Bns 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (kvj)", () => {
		assert.equal(p.parse("Ntsehwele 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Ntsh 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (kvj)", () => {
		const samples = [
			"Ntsehwele 1:1",
			"Ntsh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (kvj)", () => {
		assert.equal(p.parse("Yɛ Ŋgaɗe ghə 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Yŋg 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (kvj)", () => {
		const samples = [
			"Yɛ Ŋgaɗe ghə 1:1",
			"Yŋg 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book EpJer (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: EpJer (kvj)", () => {
		assert.equal(p.parse("Palepa ta Zhɛrɛmi 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("Pzh 1:1").osis(), "EpJer.1.1");
	});
	it("should report the position of the whole reference: EpJer (kvj)", () => {
		const samples = [
			"Palepa ta Zhɛrɛmi 1:1",
			"Pzh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (kvj)", () => {
		assert.equal(p.parse("Ghena Kelɛŋə 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ghk 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (kvj)", () => {
		const samples = [
			"Ghena Kelɛŋə 1:1",
			"Ghk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (kvj)", () => {
		assert.equal(p.parse("Zhɛne Ghwelə yitea Wəshi Mahalegə 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Zgwm 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (kvj)", () => {
		const samples = [
			"Zhɛne Ghwelə yitea Wəshi Mahalegə 1:1",
			"Zgwm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (kvj)", () => {
		assert.equal(p.parse("Zhozəwɛ 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Zhoz 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (kvj)", () => {
		const samples = [
			"Zhozəwɛ 1:1",
			"Zhoz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (kvj)", () => {
		assert.equal(p.parse("Ka Meha ghwə 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Kmg 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (kvj)", () => {
		const samples = [
			"Ka Meha ghwə 1:1",
			"Kmg 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (kvj)", () => {
		assert.equal(p.parse("Rət 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (kvj)", () => {
		const samples = [
			"Rət 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (kvj)", () => {
		assert.equal(p.parse("Ɛzayi 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Ɛza 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (kvj)", () => {
		const samples = [
			"Ɛzayi 1:1",
			"Ɛza 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (kvj)", () => {
		assert.equal(p.parse("1 Saməyɛl 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sa 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Saməyɛl 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sa 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (kvj)", () => {
		const samples = [
			"1 Saməyɛl 1:1",
			"1 Sa 1:1",
			"1. Saməyɛl 1:1",
			"1. Sa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (kvj)", () => {
		assert.equal(p.parse("2 Saməyɛl 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sa 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Saməyɛl 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sa 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (kvj)", () => {
		const samples = [
			"2 Saməyɛl 1:1",
			"2 Sa 1:1",
			"2. Saməyɛl 1:1",
			"2. Sa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (kvj)", () => {
		assert.equal(p.parse("1 Ka Meghea Kɛfi 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Kmk 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Ka Meghea Kɛfi 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Kmk 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (kvj)", () => {
		const samples = [
			"1 Ka Meghea Kɛfi 1:1",
			"1 Kmk 1:1",
			"1. Ka Meghea Kɛfi 1:1",
			"1. Kmk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (kvj)", () => {
		assert.equal(p.parse("2 Ka Meghea Kɛfi 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Kmk 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Ka Meghea Kɛfi 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Kmk 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (kvj)", () => {
		const samples = [
			"2 Ka Meghea Kɛfi 1:1",
			"2 Kmk 1:1",
			"2. Ka Meghea Kɛfi 1:1",
			"2. Kmk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (kvj)", () => {
		assert.equal(p.parse("1 Wəshi nyi Mene Ka Meghe 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Wmkm 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Wəshi nyi Mene Ka Meghe 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Wmkm 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (kvj)", () => {
		const samples = [
			"1 Wəshi nyi Mene Ka Meghe 1:1",
			"1 Wmkm 1:1",
			"1. Wəshi nyi Mene Ka Meghe 1:1",
			"1. Wmkm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (kvj)", () => {
		assert.equal(p.parse("2 Wəshi nyi Mene Ka Meghe 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Wmkm 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Wəshi nyi Mene Ka Meghe 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Wmkm 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (kvj)", () => {
		const samples = [
			"2 Wəshi nyi Mene Ka Meghe 1:1",
			"2 Wmkm 1:1",
			"2. Wəshi nyi Mene Ka Meghe 1:1",
			"2. Wmkm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (kvj)", () => {
		assert.equal(p.parse("Ɛsdras 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ɛsd 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (kvj)", () => {
		const samples = [
			"Ɛsdras 1:1",
			"Ɛsd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (kvj)", () => {
		assert.equal(p.parse("Nɛhɛmi 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nɛh 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (kvj)", () => {
		const samples = [
			"Nɛhɛmi 1:1",
			"Nɛh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (kvj)", () => {
		assert.equal(p.parse("Job 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (kvj)", () => {
		const samples = [
			"Job 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (kvj)", () => {
		assert.equal(p.parse("Yɛ Ghena Ŋela 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Ghŋ 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (kvj)", () => {
		const samples = [
			"Yɛ Ghena Ŋela 1:1",
			"Ghŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (kvj)", () => {
		assert.equal(p.parse("Nde zlape ghena 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Nzlg 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (kvj)", () => {
		const samples = [
			"Nde zlape ghena 1:1",
			"Nzlg 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (kvj)", () => {
		assert.equal(p.parse("Cimə nya zeɗe ma 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Czm 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (kvj)", () => {
		const samples = [
			"Cimə nya zeɗe ma 1:1",
			"Czm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (kvj)", () => {
		assert.equal(p.parse("Cimə 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Cim 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (kvj)", () => {
		const samples = [
			"Cimə 1:1",
			"Cim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (kvj)", () => {
		assert.equal(p.parse("Zhɛrɛmi 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Zhr 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (kvj)", () => {
		const samples = [
			"Zhɛrɛmi 1:1",
			"Zhr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (kvj)", () => {
		assert.equal(p.parse("Ɛzɛkiyɛl 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ɛzk 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (kvj)", () => {
		const samples = [
			"Ɛzɛkiyɛl 1:1",
			"Ɛzk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (kvj)", () => {
		assert.equal(p.parse("Ozɛ 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (kvj)", () => {
		const samples = [
			"Ozɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (kvj)", () => {
		assert.equal(p.parse("Zhowɛl 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Zhw 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (kvj)", () => {
		const samples = [
			"Zhowɛl 1:1",
			"Zhw 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (kvj)", () => {
		assert.equal(p.parse("Amos 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amo 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (kvj)", () => {
		const samples = [
			"Amos 1:1",
			"Amo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (kvj)", () => {
		assert.equal(p.parse("Abdiyas 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Abd 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (kvj)", () => {
		const samples = [
			"Abdiyas 1:1",
			"Abd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (kvj)", () => {
		assert.equal(p.parse("Zhonas 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Zhn 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (kvj)", () => {
		const samples = [
			"Zhonas 1:1",
			"Zhn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (kvj)", () => {
		assert.equal(p.parse("Mishɛ 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Msh 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (kvj)", () => {
		const samples = [
			"Mishɛ 1:1",
			"Msh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (kvj)", () => {
		assert.equal(p.parse("Nahəwm 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (kvj)", () => {
		const samples = [
			"Nahəwm 1:1",
			"Nah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (kvj)", () => {
		assert.equal(p.parse("Habakək 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (kvj)", () => {
		const samples = [
			"Habakək 1:1",
			"Hab 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (kvj)", () => {
		assert.equal(p.parse("Sofoni 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sof 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (kvj)", () => {
		const samples = [
			"Sofoni 1:1",
			"Sof 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (kvj)", () => {
		assert.equal(p.parse("Azhɛ 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Azh 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (kvj)", () => {
		const samples = [
			"Azhɛ 1:1",
			"Azh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (kvj)", () => {
		assert.equal(p.parse("Zakari 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zak 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (kvj)", () => {
		const samples = [
			"Zakari 1:1",
			"Zak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (kvj)", () => {
		assert.equal(p.parse("Malashi 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (kvj)", () => {
		const samples = [
			"Malashi 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (kvj)", () => {
		assert.equal(p.parse("Matiye 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (kvj)", () => {
		const samples = [
			"Matiye 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (kvj)", () => {
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mrk 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (kvj)", () => {
		const samples = [
			"Mark 1:1",
			"Mrk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (kvj)", () => {
		assert.equal(p.parse("Ləwke 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lwk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (kvj)", () => {
		const samples = [
			"Ləwke 1:1",
			"Lwk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (kvj)", () => {
		assert.equal(p.parse("1 Zhaŋe 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Zhŋ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Zhaŋe 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Zhŋ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (kvj)", () => {
		const samples = [
			"1 Zhaŋe 1:1",
			"1 Zhŋ 1:1",
			"1. Zhaŋe 1:1",
			"1. Zhŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (kvj)", () => {
		assert.equal(p.parse("2 Zhaŋe 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Zhŋ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Zhaŋe 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Zhŋ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (kvj)", () => {
		const samples = [
			"2 Zhaŋe 1:1",
			"2 Zhŋ 1:1",
			"2. Zhaŋe 1:1",
			"2. Zhŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (kvj)", () => {
		assert.equal(p.parse("3 Zhaŋe 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Zhŋ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Zhaŋe 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Zhŋ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (kvj)", () => {
		const samples = [
			"3 Zhaŋe 1:1",
			"3 Zhŋ 1:1",
			"3. Zhaŋe 1:1",
			"3. Zhŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (kvj)", () => {
		assert.equal(p.parse("Zhaŋe 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Zhŋ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (kvj)", () => {
		const samples = [
			"Zhaŋe 1:1",
			"Zhŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (kvj)", () => {
		assert.equal(p.parse("Slene 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Sln 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (kvj)", () => {
		const samples = [
			"Slene 1:1",
			"Sln 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (kvj)", () => {
		assert.equal(p.parse("Ka Rome 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (kvj)", () => {
		const samples = [
			"Ka Rome 1:1",
			"Rom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (kvj)", () => {
		assert.equal(p.parse("1 Ka Korɛnte 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Ka Korɛnte 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kor 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (kvj)", () => {
		const samples = [
			"1 Ka Korɛnte 1:1",
			"1 Kor 1:1",
			"1. Ka Korɛnte 1:1",
			"1. Kor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (kvj)", () => {
		assert.equal(p.parse("2 Ka Korɛnte 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Ka Korɛnte 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kor 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (kvj)", () => {
		const samples = [
			"2 Ka Korɛnte 1:1",
			"2 Kor 1:1",
			"2. Ka Korɛnte 1:1",
			"2. Kor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (kvj)", () => {
		assert.equal(p.parse("Ka Kolose 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (kvj)", () => {
		const samples = [
			"Ka Kolose 1:1",
			"Kol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (kvj)", () => {
		assert.equal(p.parse("Ka Galate 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (kvj)", () => {
		const samples = [
			"Ka Galate 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (kvj)", () => {
		assert.equal(p.parse("Ka Ɛfɛze 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ɛfɛ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (kvj)", () => {
		const samples = [
			"Ka Ɛfɛze 1:1",
			"Ɛfɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (kvj)", () => {
		assert.equal(p.parse("Ka Filipe 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Flp 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (kvj)", () => {
		const samples = [
			"Ka Filipe 1:1",
			"Flp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (kvj)", () => {
		assert.equal(p.parse("1 Ka Tɛsalonike 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tɛs 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Ka Tɛsalonike 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tɛs 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (kvj)", () => {
		const samples = [
			"1 Ka Tɛsalonike 1:1",
			"1 Tɛs 1:1",
			"1. Ka Tɛsalonike 1:1",
			"1. Tɛs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (kvj)", () => {
		assert.equal(p.parse("2 Tɛsalonike 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tɛs 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tɛsalonike 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tɛs 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (kvj)", () => {
		const samples = [
			"2 Tɛsalonike 1:1",
			"2 Tɛs 1:1",
			"2. Tɛsalonike 1:1",
			"2. Tɛs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (kvj)", () => {
		assert.equal(p.parse("1 Timotɛ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timotɛ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (kvj)", () => {
		const samples = [
			"1 Timotɛ 1:1",
			"1 Tim 1:1",
			"1. Timotɛ 1:1",
			"1. Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (kvj)", () => {
		assert.equal(p.parse("2 Timotɛ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timotɛ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (kvj)", () => {
		const samples = [
			"2 Timotɛ 1:1",
			"2 Tim 1:1",
			"2. Timotɛ 1:1",
			"2. Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (kvj)", () => {
		assert.equal(p.parse("Tite 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (kvj)", () => {
		const samples = [
			"Tite 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (kvj)", () => {
		assert.equal(p.parse("Filɛmon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Fil 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (kvj)", () => {
		const samples = [
			"Filɛmon 1:1",
			"Fil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (kvj)", () => {
		assert.equal(p.parse("Ka Ɛbrə 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ɛbr 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (kvj)", () => {
		const samples = [
			"Ka Ɛbrə 1:1",
			"Ɛbr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (kvj)", () => {
		assert.equal(p.parse("Zhake 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Zhk 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (kvj)", () => {
		const samples = [
			"Zhake 1:1",
			"Zhk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (kvj)", () => {
		assert.equal(p.parse("1 Piyɛre 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Piyɛre 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pi 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (kvj)", () => {
		const samples = [
			"1 Piyɛre 1:1",
			"1. Piyɛre 1:1",
			"1Pi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (kvj)", () => {
		assert.equal(p.parse("2 Piyɛre 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pi 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Piyɛre 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pi 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (kvj)", () => {
		const samples = [
			"2 Piyɛre 1:1",
			"2 Pi 1:1",
			"2. Piyɛre 1:1",
			"2. Pi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (kvj)", () => {
		assert.equal(p.parse("Zhəwde 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Zhd 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (kvj)", () => {
		const samples = [
			"Zhəwde 1:1",
			"Zhd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (kvj)", () => {
		assert.equal(p.parse("Tobit 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tob 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (kvj)", () => {
		const samples = [
			"Tobit 1:1",
			"Tob 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (kvj)", () => {
		assert.equal(p.parse("Zhədit 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Zhdt 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (kvj)", () => {
		const samples = [
			"Zhədit 1:1",
			"Zhdt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (kvj)", () => {
		assert.equal(p.parse("Barək 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Bar 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (kvj)", () => {
		const samples = [
			"Barək 1:1",
			"Bar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sus (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sus (kvj)", () => {
		assert.equal(p.parse("Səzane 1:1").osis(), "Sus.1.1");
		assert.equal(p.parse("Szn 1:1").osis(), "Sus.1.1");
	});
	it("should report the position of the whole reference: Sus (kvj)", () => {
		const samples = [
			"Səzane 1:1",
			"Szn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (kvj)", () => {
		assert.equal(p.parse("1 Makabɛ 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Ma 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Makabɛ 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Ma 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (kvj)", () => {
		const samples = [
			"1 Makabɛ 1:1",
			"1 Ma 1:1",
			"1. Makabɛ 1:1",
			"1. Ma 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (kvj)", () => {
		assert.equal(p.parse("2 Makabɛ 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Ma 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Makabɛ 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Ma 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (kvj)", () => {
		const samples = [
			"2 Makabɛ 1:1",
			"2 Ma 1:1",
			"2. Makabɛ 1:1",
			"2. Ma 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (kvj)", () => {
		assert.equal(p.parse("Daniyɛl 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (kvj)", () => {
		const samples = [
			"Daniyɛl 1:1",
			"Dan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book GkEsth (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (kvj)", () => {
		assert.equal(p.parse("Ɛstɛr Grɛk 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("Ɛsg 1:1").osis(), "GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (kvj)", () => {
		const samples = [
			"Ɛstɛr Grɛk 1:1",
			"Ɛsg 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (kvj)", () => {
		assert.equal(p.parse("Ɛstɛr 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Ɛst 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (kvj)", () => {
		const samples = [
			"Ɛstɛr 1:1",
			"Ɛst 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrAzar (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrAzar (kvj)", () => {
		assert.equal(p.parse("Daniyɛl Grɛk (PrAzar) 1:1").osis(), "PrAzar.1.1");
	});
	it("should report the position of the whole reference: PrAzar (kvj)", () => {
		const samples = [
			"Daniyɛl Grɛk (PrAzar) 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book SgThree (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: SgThree (kvj)", () => {
		assert.equal(p.parse("Daniyɛl Grɛk (SgThree) 1:1").osis(), "SgThree.1.1");
	});
	it("should report the position of the whole reference: SgThree (kvj)", () => {
		const samples = [
			"Daniyɛl Grɛk (SgThree) 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (kvj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (kvj)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Zhaŋe - 3 Zhaŋe").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Zhaŋe – 3 Zhaŋe").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Zhaŋe — 3 Zhaŋe").osis(), "1John.1-3John.1");
	});
});
