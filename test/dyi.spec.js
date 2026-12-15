import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/dyi.js";

describe("Localized book Gen (dyi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (dyi)", () => {
		assert.equal(p.parse("Zhenɛsi 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Zhenɛ 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (dyi)", () => {
		const samples = [
			"Zhenɛsi 1:1",
			"Zhenɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (dyi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (dyi)", () => {
		assert.equal(p.parse("Ɛkizɔdi 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Ɛki 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (dyi)", () => {
		const samples = [
			"Ɛkizɔdi 1:1",
			"Ɛki 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (dyi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (dyi)", () => {
		assert.equal(p.parse("Levitiki 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Levi 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (dyi)", () => {
		const samples = [
			"Levitiki 1:1",
			"Levi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (dyi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (dyi)", () => {
		assert.equal(p.parse("Nɔmburu 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Nɔmbu 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (dyi)", () => {
		const samples = [
			"Nɔmburu 1:1",
			"Nɔmbu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (dyi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (dyi)", () => {
		assert.equal(p.parse("Yuŋgbɔgɔrɔ sɛnrɛ 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Yuŋgbɔ 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (dyi)", () => {
		const samples = [
			"Yuŋgbɔgɔrɔ sɛnrɛ 1:1",
			"Yuŋgbɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (dyi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (dyi)", () => {
		assert.equal(p.parse("Nagawa 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Naga 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (dyi)", () => {
		const samples = [
			"Nagawa 1:1",
			"Naga 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (dyi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (dyi)", () => {
		assert.equal(p.parse("Deteronɔmu 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Dete 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (dyi)", () => {
		const samples = [
			"Deteronɔmu 1:1",
			"Dete 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (dyi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (dyi)", () => {
		assert.equal(p.parse("Zhozuwe 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Zhozu 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (dyi)", () => {
		const samples = [
			"Zhozuwe 1:1",
			"Zhozu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (dyi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (dyi)", () => {
		assert.equal(p.parse("Kiti kɔfɛnnɛ 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Kiti 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (dyi)", () => {
		const samples = [
			"Kiti kɔfɛnnɛ 1:1",
			"Kiti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (dyi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (dyi)", () => {
		assert.equal(p.parse("Uruti 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (dyi)", () => {
		const samples = [
			"Uruti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (dyi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (dyi)", () => {
		assert.equal(p.parse("Ezayi 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Eza 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (dyi)", () => {
		const samples = [
			"Ezayi 1:1",
			"Eza 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (dyi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (dyi)", () => {
		assert.equal(p.parse("1 Samiyɛli 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sami 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samiyɛli 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sami 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (dyi)", () => {
		const samples = [
			"1 Samiyɛli 1:1",
			"1 Sami 1:1",
			"1. Samiyɛli 1:1",
			"1. Sami 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (dyi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (dyi)", () => {
		assert.equal(p.parse("2 Samiyɛli 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sami 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samiyɛli 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sami 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (dyi)", () => {
		const samples = [
			"2 Samiyɛli 1:1",
			"2 Sami 1:1",
			"2. Samiyɛli 1:1",
			"2. Sami 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (dyi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (dyi)", () => {
		assert.equal(p.parse("1 Wunlumbolo 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Wunlu 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Wunlumbolo 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Wunlu 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (dyi)", () => {
		const samples = [
			"1 Wunlumbolo 1:1",
			"1 Wunlu 1:1",
			"1. Wunlumbolo 1:1",
			"1. Wunlu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (dyi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (dyi)", () => {
		assert.equal(p.parse("2 Wunlumbolo 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Wunlu 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Wunlumbolo 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Wunlu 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (dyi)", () => {
		const samples = [
			"2 Wunlumbolo 1:1",
			"2 Wunlu 1:1",
			"2. Wunlumbolo 1:1",
			"2. Wunlu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (dyi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (dyi)", () => {
		assert.equal(p.parse("1 Kuroniki 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Kuro 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Kuroniki 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Kuro 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (dyi)", () => {
		const samples = [
			"1 Kuroniki 1:1",
			"1 Kuro 1:1",
			"1. Kuroniki 1:1",
			"1. Kuro 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (dyi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (dyi)", () => {
		assert.equal(p.parse("2 Kuroniki 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Kuro 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Kuroniki 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Kuro 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (dyi)", () => {
		const samples = [
			"2 Kuroniki 1:1",
			"2 Kuro 1:1",
			"2. Kuroniki 1:1",
			"2. Kuro 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (dyi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (dyi)", () => {
		assert.equal(p.parse("Ɛsidirasi 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ɛsidi 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (dyi)", () => {
		const samples = [
			"Ɛsidirasi 1:1",
			"Ɛsidi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (dyi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (dyi)", () => {
		assert.equal(p.parse("Nehemi 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nehe 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (dyi)", () => {
		const samples = [
			"Nehemi 1:1",
			"Nehe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (dyi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (dyi)", () => {
		assert.equal(p.parse("Ɛsitɛri 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Ɛsitɛ 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (dyi)", () => {
		const samples = [
			"Ɛsitɛri 1:1",
			"Ɛsitɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (dyi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (dyi)", () => {
		assert.equal(p.parse("Zhɔbu 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (dyi)", () => {
		const samples = [
			"Zhɔbu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (dyi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (dyi)", () => {
		assert.equal(p.parse("Yuuro 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (dyi)", () => {
		const samples = [
			"Yuuro 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (dyi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (dyi)", () => {
		assert.equal(p.parse("Yomiyɛgɛlɛ 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Yomi 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (dyi)", () => {
		const samples = [
			"Yomiyɛgɛlɛ 1:1",
			"Yomi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (dyi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (dyi)", () => {
		assert.equal(p.parse("Yɛnŋɛlɛ sɛnrɛ yofɔ 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Yofɔ 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (dyi)", () => {
		const samples = [
			"Yɛnŋɛlɛ sɛnrɛ yofɔ 1:1",
			"Yofɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (dyi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (dyi)", () => {
		assert.equal(p.parse("Yurutanga 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Yurutan 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (dyi)", () => {
		const samples = [
			"Yurutanga 1:1",
			"Yurutan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (dyi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (dyi)", () => {
		assert.equal(p.parse("Zheremi 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Zhere 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (dyi)", () => {
		const samples = [
			"Zheremi 1:1",
			"Zhere 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (dyi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (dyi)", () => {
		assert.equal(p.parse("Ezekiyɛli 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Eze 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (dyi)", () => {
		const samples = [
			"Ezekiyɛli 1:1",
			"Eze 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (dyi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (dyi)", () => {
		assert.equal(p.parse("Daniyɛli 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dani 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (dyi)", () => {
		const samples = [
			"Daniyɛli 1:1",
			"Dani 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (dyi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (dyi)", () => {
		assert.equal(p.parse("Oze 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (dyi)", () => {
		const samples = [
			"Oze 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (dyi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (dyi)", () => {
		assert.equal(p.parse("Zhowɛli 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Zhowɛ 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (dyi)", () => {
		const samples = [
			"Zhowɛli 1:1",
			"Zhowɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (dyi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (dyi)", () => {
		assert.equal(p.parse("Amɔsi 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amɔ 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (dyi)", () => {
		const samples = [
			"Amɔsi 1:1",
			"Amɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (dyi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (dyi)", () => {
		assert.equal(p.parse("Abidiyasi 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Abi 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (dyi)", () => {
		const samples = [
			"Abidiyasi 1:1",
			"Abi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (dyi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (dyi)", () => {
		assert.equal(p.parse("Zhonasi 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Zhona 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (dyi)", () => {
		const samples = [
			"Zhonasi 1:1",
			"Zhona 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (dyi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (dyi)", () => {
		assert.equal(p.parse("Mishe 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (dyi)", () => {
		const samples = [
			"Mishe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (dyi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (dyi)", () => {
		assert.equal(p.parse("Nawumu 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nawu 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (dyi)", () => {
		const samples = [
			"Nawumu 1:1",
			"Nawu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (dyi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (dyi)", () => {
		assert.equal(p.parse("Abakuki 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Aba 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (dyi)", () => {
		const samples = [
			"Abakuki 1:1",
			"Aba 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (dyi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (dyi)", () => {
		assert.equal(p.parse("Sofoni 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sofo 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (dyi)", () => {
		const samples = [
			"Sofoni 1:1",
			"Sofo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (dyi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (dyi)", () => {
		assert.equal(p.parse("Azhe 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (dyi)", () => {
		const samples = [
			"Azhe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (dyi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (dyi)", () => {
		assert.equal(p.parse("Zakari 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zaka 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (dyi)", () => {
		const samples = [
			"Zakari 1:1",
			"Zaka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (dyi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (dyi)", () => {
		assert.equal(p.parse("Malaki 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mala 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (dyi)", () => {
		const samples = [
			"Malaki 1:1",
			"Mala 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (dyi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (dyi)", () => {
		assert.equal(p.parse("Matiye 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mati 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (dyi)", () => {
		const samples = [
			"Matiye 1:1",
			"Mati 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (dyi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (dyi)", () => {
		assert.equal(p.parse("Mariki 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Maki 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (dyi)", () => {
		const samples = [
			"Mariki 1:1",
			"Maki 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (dyi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (dyi)", () => {
		assert.equal(p.parse("Luki 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (dyi)", () => {
		const samples = [
			"Luki 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (dyi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (dyi)", () => {
		assert.equal(p.parse("1 Zhan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Zhan 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (dyi)", () => {
		const samples = [
			"1 Zhan 1:1",
			"1. Zhan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (dyi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (dyi)", () => {
		assert.equal(p.parse("2 Zhan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Zhan 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (dyi)", () => {
		const samples = [
			"2 Zhan 1:1",
			"2. Zhan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (dyi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (dyi)", () => {
		assert.equal(p.parse("3 Zhan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Zhan 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (dyi)", () => {
		const samples = [
			"3 Zhan 1:1",
			"3. Zhan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (dyi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (dyi)", () => {
		assert.equal(p.parse("Zhan 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (dyi)", () => {
		const samples = [
			"Zhan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (dyi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (dyi)", () => {
		assert.equal(p.parse("Kapyegele 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Kapye 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (dyi)", () => {
		const samples = [
			"Kapyegele 1:1",
			"Kapye 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (dyi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (dyi)", () => {
		assert.equal(p.parse("Ɔrɔmu 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (dyi)", () => {
		const samples = [
			"Ɔrɔmu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (dyi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (dyi)", () => {
		assert.equal(p.parse("1 Korɛnti 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Korɛn 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korɛnti 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korɛn 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (dyi)", () => {
		const samples = [
			"1 Korɛnti 1:1",
			"1 Korɛn 1:1",
			"1. Korɛnti 1:1",
			"1. Korɛn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (dyi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (dyi)", () => {
		assert.equal(p.parse("2 Korɛnti 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Korɛn 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korɛnti 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korɛn 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (dyi)", () => {
		const samples = [
			"2 Korɛnti 1:1",
			"2 Korɛn 1:1",
			"2. Korɛnti 1:1",
			"2. Korɛn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (dyi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (dyi)", () => {
		assert.equal(p.parse("Kolɔsi 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kolɔ 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (dyi)", () => {
		const samples = [
			"Kolɔsi 1:1",
			"Kolɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (dyi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (dyi)", () => {
		assert.equal(p.parse("Galasi 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gala 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (dyi)", () => {
		const samples = [
			"Galasi 1:1",
			"Gala 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (dyi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (dyi)", () => {
		assert.equal(p.parse("Efɛzi 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efɛ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (dyi)", () => {
		const samples = [
			"Efɛzi 1:1",
			"Efɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (dyi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (dyi)", () => {
		assert.equal(p.parse("Filipi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fili 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (dyi)", () => {
		const samples = [
			"Filipi 1:1",
			"Fili 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (dyi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (dyi)", () => {
		assert.equal(p.parse("1 Tesaloniki 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tesa 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesaloniki 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesa 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (dyi)", () => {
		const samples = [
			"1 Tesaloniki 1:1",
			"1 Tesa 1:1",
			"1. Tesaloniki 1:1",
			"1. Tesa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (dyi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (dyi)", () => {
		assert.equal(p.parse("2 Tesaloniki 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tesa 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesaloniki 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesa 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (dyi)", () => {
		const samples = [
			"2 Tesaloniki 1:1",
			"2 Tesa 1:1",
			"2. Tesaloniki 1:1",
			"2. Tesa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (dyi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (dyi)", () => {
		assert.equal(p.parse("1 Timote 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timote 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timo 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (dyi)", () => {
		const samples = [
			"1 Timote 1:1",
			"1 Timo 1:1",
			"1. Timote 1:1",
			"1. Timo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (dyi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (dyi)", () => {
		assert.equal(p.parse("2 Timote 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timote 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timo 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (dyi)", () => {
		const samples = [
			"2 Timote 1:1",
			"2 Timo 1:1",
			"2. Timote 1:1",
			"2. Timo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (dyi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (dyi)", () => {
		assert.equal(p.parse("Tite 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (dyi)", () => {
		const samples = [
			"Tite 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (dyi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (dyi)", () => {
		assert.equal(p.parse("Filemɔ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("File 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (dyi)", () => {
		const samples = [
			"Filemɔ 1:1",
			"File 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (dyi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (dyi)", () => {
		assert.equal(p.parse("Eburuye 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ebu 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (dyi)", () => {
		const samples = [
			"Eburuye 1:1",
			"Ebu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (dyi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (dyi)", () => {
		assert.equal(p.parse("Zhaki 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (dyi)", () => {
		const samples = [
			"Zhaki 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (dyi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (dyi)", () => {
		assert.equal(p.parse("1 Pyɛri 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pyɛ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pyɛri 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pyɛ 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (dyi)", () => {
		const samples = [
			"1 Pyɛri 1:1",
			"1 Pyɛ 1:1",
			"1. Pyɛri 1:1",
			"1. Pyɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (dyi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (dyi)", () => {
		assert.equal(p.parse("2 Pyɛri 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pyɛ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pyɛri 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pyɛ 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (dyi)", () => {
		const samples = [
			"2 Pyɛri 1:1",
			"2 Pyɛ 1:1",
			"2. Pyɛri 1:1",
			"2. Pyɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (dyi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (dyi)", () => {
		assert.equal(p.parse("Zhude 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (dyi)", () => {
		const samples = [
			"Zhude 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (dyi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (dyi)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Zhan - 3 Zhan").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Zhan – 3 Zhan").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Zhan — 3 Zhan").osis(), "1John.1-3John.1");
	});
});
