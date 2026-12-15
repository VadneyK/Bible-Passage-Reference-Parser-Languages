import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/xpe.js";

describe("Localized book Gen (xpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (xpe)", () => {
		assert.equal(p.parse("Zɛnɛse 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Zɛn 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (xpe)", () => {
		const samples = [
			"Zɛnɛse 1:1",
			"Zɛn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (xpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (xpe)", () => {
		assert.equal(p.parse("Ɛsedɔ 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Ɛse 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (xpe)", () => {
		const samples = [
			"Ɛsedɔ 1:1",
			"Ɛse 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (xpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (xpe)", () => {
		assert.equal(p.parse("Levetekɔ 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lev 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (xpe)", () => {
		const samples = [
			"Levetekɔ 1:1",
			"Lev 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (xpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (xpe)", () => {
		assert.equal(p.parse("Nɔŋba 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (xpe)", () => {
		const samples = [
			"Nɔŋba 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (xpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (xpe)", () => {
		assert.equal(p.parse("Zerusâlɛŋ Karáa Maa Wɔ̂lɔ-wooi 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Wɔ̂lɔ-wooi 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (xpe)", () => {
		const samples = [
			"Zerusâlɛŋ Karáa Maa Wɔ̂lɔ-wooi 1:1",
			"Wɔ̂lɔ-wooi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (xpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (xpe)", () => {
		assert.equal(p.parse("M̀ɛni-lɛɛi 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("M̀ɛni 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (xpe)", () => {
		const samples = [
			"M̀ɛni-lɛɛi 1:1",
			"M̀ɛni 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (xpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (xpe)", () => {
		assert.equal(p.parse("Dutɛrɔnome 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Dut 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (xpe)", () => {
		const samples = [
			"Dutɛrɔnome 1:1",
			"Dut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (xpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (xpe)", () => {
		assert.equal(p.parse("Zasua 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Zas 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (xpe)", () => {
		const samples = [
			"Zasua 1:1",
			"Zas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (xpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (xpe)", () => {
		assert.equal(p.parse("M̀ɛni-sâa Ƃó-ƃelai 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Ƃó-ƃelai 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (xpe)", () => {
		const samples = [
			"M̀ɛni-sâa Ƃó-ƃelai 1:1",
			"Ƃó-ƃelai 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (xpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (xpe)", () => {
		assert.equal(p.parse("Lûfi 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (xpe)", () => {
		const samples = [
			"Lûfi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (xpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (xpe)", () => {
		assert.equal(p.parse("Azaya 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (xpe)", () => {
		const samples = [
			"Azaya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (xpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (xpe)", () => {
		assert.equal(p.parse("1 Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Samia Maa-ŋuŋ 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (xpe)", () => {
		const samples = [
			"1 Sam 1:1",
			"1. Sam 1:1",
			"Samia Maa-ŋuŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (xpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (xpe)", () => {
		assert.equal(p.parse("2 Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Samia Veerɛi 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (xpe)", () => {
		const samples = [
			"2 Sam 1:1",
			"2. Sam 1:1",
			"Samia Veerɛi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (xpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (xpe)", () => {
		assert.equal(p.parse("Kâloŋ Maa-ŋuŋ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Kâloŋ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Kâloŋ 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (xpe)", () => {
		const samples = [
			"Kâloŋ Maa-ŋuŋ 1:1",
			"1 Kâloŋ 1:1",
			"1. Kâloŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (xpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (xpe)", () => {
		assert.equal(p.parse("Kâloŋ Veerɛi 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Kâloŋ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Kâloŋ 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (xpe)", () => {
		const samples = [
			"Kâloŋ Veerɛi 1:1",
			"2 Kâloŋ 1:1",
			"2. Kâloŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (xpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (xpe)", () => {
		assert.equal(p.parse("1 Kɔlɔ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Kɔlɔ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Kɔlɔnikɔ Maa-ŋuŋ 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (xpe)", () => {
		const samples = [
			"1 Kɔlɔ 1:1",
			"1. Kɔlɔ 1:1",
			"Kɔlɔnikɔ Maa-ŋuŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (xpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (xpe)", () => {
		assert.equal(p.parse("2 Kɔlɔ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Kɔlɔ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Kɔlɔnikɔ Veerɛi 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (xpe)", () => {
		const samples = [
			"2 Kɔlɔ 1:1",
			"2. Kɔlɔ 1:1",
			"Kɔlɔnikɔ Veerɛi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (xpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (xpe)", () => {
		assert.equal(p.parse("Ɛzura 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (xpe)", () => {
		const samples = [
			"Ɛzura 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (xpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (xpe)", () => {
		assert.equal(p.parse("Niɛmaya 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Niɛ 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (xpe)", () => {
		const samples = [
			"Niɛmaya 1:1",
			"Niɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (xpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (xpe)", () => {
		assert.equal(p.parse("Ɛtɛ 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (xpe)", () => {
		const samples = [
			"Ɛtɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (xpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (xpe)", () => {
		assert.equal(p.parse("Zôo 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (xpe)", () => {
		const samples = [
			"Zôo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (xpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (xpe)", () => {
		assert.equal(p.parse("Wule-woo-ŋa 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Wule 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (xpe)", () => {
		const samples = [
			"Wule-woo-ŋa 1:1",
			"Wule 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (xpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (xpe)", () => {
		assert.equal(p.parse("Táre-woo-ŋa 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Táre 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (xpe)", () => {
		const samples = [
			"Táre-woo-ŋa 1:1",
			"Táre 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (xpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (xpe)", () => {
		assert.equal(p.parse("Ikilisiati 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ikili 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (xpe)", () => {
		const samples = [
			"Ikilisiati 1:1",
			"Ikili 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (xpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (xpe)", () => {
		assert.equal(p.parse("Wule-ŋa Kélee Mɛi Wûle 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Wule-ŋa 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (xpe)", () => {
		const samples = [
			"Wule-ŋa Kélee Mɛi Wûle 1:1",
			"Wule-ŋa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (xpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (xpe)", () => {
		assert.equal(p.parse("Zɛlemaya 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Zɛl 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (xpe)", () => {
		const samples = [
			"Zɛlemaya 1:1",
			"Zɛl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (xpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (xpe)", () => {
		assert.equal(p.parse("Izikiɛ 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Izi 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (xpe)", () => {
		const samples = [
			"Izikiɛ 1:1",
			"Izi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (xpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (xpe)", () => {
		assert.equal(p.parse("Danîa 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (xpe)", () => {
		const samples = [
			"Danîa 1:1",
			"Dan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (xpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (xpe)", () => {
		assert.equal(p.parse("Osia 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (xpe)", () => {
		const samples = [
			"Osia 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (xpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (xpe)", () => {
		assert.equal(p.parse("Zooɛ 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (xpe)", () => {
		const samples = [
			"Zooɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (xpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (xpe)", () => {
		assert.equal(p.parse("Emɔ 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (xpe)", () => {
		const samples = [
			"Emɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (xpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (xpe)", () => {
		assert.equal(p.parse("Obadaya 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Oba 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (xpe)", () => {
		const samples = [
			"Obadaya 1:1",
			"Oba 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (xpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (xpe)", () => {
		assert.equal(p.parse("Zôna 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (xpe)", () => {
		const samples = [
			"Zôna 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (xpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (xpe)", () => {
		assert.equal(p.parse("Maka 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (xpe)", () => {
		const samples = [
			"Maka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (xpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (xpe)", () => {
		assert.equal(p.parse("Neeuŋ 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (xpe)", () => {
		const samples = [
			"Neeuŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (xpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (xpe)", () => {
		assert.equal(p.parse("Abaku 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Aba 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (xpe)", () => {
		const samples = [
			"Abaku 1:1",
			"Aba 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (xpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (xpe)", () => {
		assert.equal(p.parse("Zɛfɛnâya 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zɛf 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (xpe)", () => {
		const samples = [
			"Zɛfɛnâya 1:1",
			"Zɛf 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (xpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (xpe)", () => {
		assert.equal(p.parse("Egaa 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (xpe)", () => {
		const samples = [
			"Egaa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (xpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (xpe)", () => {
		assert.equal(p.parse("Zɛkɛrâya 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zɛk 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (xpe)", () => {
		const samples = [
			"Zɛkɛrâya 1:1",
			"Zɛk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (xpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (xpe)", () => {
		assert.equal(p.parse("Malakai 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (xpe)", () => {
		const samples = [
			"Malakai 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (xpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (xpe)", () => {
		assert.equal(p.parse("Maafîu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Maaf 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (xpe)", () => {
		const samples = [
			"Maafîu 1:1",
			"Maaf 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (xpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (xpe)", () => {
		assert.equal(p.parse("Mâki 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (xpe)", () => {
		const samples = [
			"Mâki 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (xpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (xpe)", () => {
		assert.equal(p.parse("Lûu 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (xpe)", () => {
		const samples = [
			"Lûu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (xpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (xpe)", () => {
		assert.equal(p.parse("Zɔ̂ŋ Maa-ŋuŋ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Zɔ̂ŋ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Zɔ̂ŋ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (xpe)", () => {
		const samples = [
			"Zɔ̂ŋ Maa-ŋuŋ 1:1",
			"1 Zɔ̂ŋ 1:1",
			"1. Zɔ̂ŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (xpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (xpe)", () => {
		assert.equal(p.parse("Zɔ̂ŋ Veerɛi 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Zɔ̂ŋ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Zɔ̂ŋ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (xpe)", () => {
		const samples = [
			"Zɔ̂ŋ Veerɛi 1:1",
			"2 Zɔ̂ŋ 1:1",
			"2. Zɔ̂ŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (xpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (xpe)", () => {
		assert.equal(p.parse("Zɔ̂ŋ Zaaƃai 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Zɔ̂ŋ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (xpe)", () => {
		const samples = [
			"Zɔ̂ŋ Zaaƃai 1:1",
			"3 Zɔ̂ŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (xpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (xpe)", () => {
		assert.equal(p.parse("Zɔ̂ŋ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (xpe)", () => {
		const samples = [
			"Zɔ̂ŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (xpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (xpe)", () => {
		assert.equal(p.parse("Zia-ƃelai Kɛ́-mɛni-ŋai 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Díkɛ-mɛni-ŋai 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (xpe)", () => {
		const samples = [
			"Zia-ƃelai Kɛ́-mɛni-ŋai 1:1",
			"Díkɛ-mɛni-ŋai 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (xpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (xpe)", () => {
		assert.equal(p.parse("Lomaŋ 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (xpe)", () => {
		const samples = [
			"Lomaŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (xpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (xpe)", () => {
		assert.equal(p.parse("1 Kɔle 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kɔle 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Kɔleŋtiɛŋ Maa-ŋuŋ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (xpe)", () => {
		const samples = [
			"1 Kɔle 1:1",
			"1. Kɔle 1:1",
			"Kɔleŋtiɛŋ Maa-ŋuŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (xpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (xpe)", () => {
		assert.equal(p.parse("2 Kɔle 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kɔle 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Kɔleŋtiɛŋ Veerɛi 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (xpe)", () => {
		const samples = [
			"2 Kɔle 1:1",
			"2. Kɔle 1:1",
			"Kɔleŋtiɛŋ Veerɛi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (xpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (xpe)", () => {
		assert.equal(p.parse("Kolasiɛŋ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (xpe)", () => {
		const samples = [
			"Kolasiɛŋ 1:1",
			"Kol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (xpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (xpe)", () => {
		assert.equal(p.parse("Galesiɛŋ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (xpe)", () => {
		const samples = [
			"Galesiɛŋ 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (xpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (xpe)", () => {
		assert.equal(p.parse("Ifisiɛŋ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ifi 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (xpe)", () => {
		const samples = [
			"Ifisiɛŋ 1:1",
			"Ifi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (xpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (xpe)", () => {
		assert.equal(p.parse("Felepiɛŋ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fel 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (xpe)", () => {
		const samples = [
			"Felepiɛŋ 1:1",
			"Fel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (xpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (xpe)", () => {
		assert.equal(p.parse("1 Tɛsɛ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tɛsɛ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Tɛsɛlôniɛŋ Maa-ŋuŋ 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (xpe)", () => {
		const samples = [
			"1 Tɛsɛ 1:1",
			"1. Tɛsɛ 1:1",
			"Tɛsɛlôniɛŋ Maa-ŋuŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (xpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (xpe)", () => {
		assert.equal(p.parse("2 Tɛsɛ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tɛsɛ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Tɛsɛlôniɛŋ Veerɛi 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (xpe)", () => {
		const samples = [
			"2 Tɛsɛ 1:1",
			"2. Tɛsɛ 1:1",
			"Tɛsɛlôniɛŋ Veerɛi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (xpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (xpe)", () => {
		assert.equal(p.parse("1 Tem 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tem 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Temete Maa-ŋuŋ 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (xpe)", () => {
		const samples = [
			"1 Tem 1:1",
			"1. Tem 1:1",
			"Temete Maa-ŋuŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (xpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (xpe)", () => {
		assert.equal(p.parse("2 Tem 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tem 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Temete Veerɛi 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (xpe)", () => {
		const samples = [
			"2 Tem 1:1",
			"2. Tem 1:1",
			"Temete Veerɛi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (xpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (xpe)", () => {
		assert.equal(p.parse("Taitɔ 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (xpe)", () => {
		const samples = [
			"Taitɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (xpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (xpe)", () => {
		assert.equal(p.parse("Falemɔŋ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Fal 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (xpe)", () => {
		const samples = [
			"Falemɔŋ 1:1",
			"Fal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (xpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (xpe)", () => {
		assert.equal(p.parse("Ibulu 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ibu 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (xpe)", () => {
		const samples = [
			"Ibulu 1:1",
			"Ibu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (xpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (xpe)", () => {
		assert.equal(p.parse("Zĩi 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (xpe)", () => {
		const samples = [
			"Zĩi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (xpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (xpe)", () => {
		assert.equal(p.parse("Pitɛ Maa-ŋuŋ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pitɛ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pitɛ 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (xpe)", () => {
		const samples = [
			"Pitɛ Maa-ŋuŋ 1:1",
			"1 Pitɛ 1:1",
			"1. Pitɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (xpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (xpe)", () => {
		assert.equal(p.parse("Pitɛ Veerɛi 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pitɛ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pitɛ 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (xpe)", () => {
		const samples = [
			"Pitɛ Veerɛi 1:1",
			"2 Pitɛ 1:1",
			"2. Pitɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (xpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (xpe)", () => {
		assert.equal(p.parse("Zûu 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (xpe)", () => {
		const samples = [
			"Zûu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle translations (xpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle translations (xpe)", () => {
		assert.deepEqual(p.parse("Lev 1 (KWB)").osis_and_translations(), [["Lev.1","KWB"]]);
	});
});
describe("Parser helper should handle book ranges (xpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (xpe)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Zɔ̂ŋ Maa-ŋuŋ - Zɔ̂ŋ Zaaƃai").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Zɔ̂ŋ Maa-ŋuŋ – Zɔ̂ŋ Zaaƃai").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Zɔ̂ŋ Maa-ŋuŋ — Zɔ̂ŋ Zaaƃai").osis(), "1John.1-3John.1");
	});
});
