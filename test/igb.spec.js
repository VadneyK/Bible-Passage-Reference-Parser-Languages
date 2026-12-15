import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/igb.js";

describe("Localized book Gen (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (igb)", () => {
		assert.equal(p.parse("Oyinyima 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Oyn 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (igb)", () => {
		const samples = [
			"Oyinyima 1:1",
			"Oyn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (igb)", () => {
		assert.equal(p.parse("Ọyịkụra 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Kụra 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (igb)", () => {
		const samples = [
			"Ọyịkụra 1:1",
			"Kụra 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (igb)", () => {
		assert.equal(p.parse("Ireevi 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Ire 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (igb)", () => {
		const samples = [
			"Ireevi 1:1",
			"Ire 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (igb)", () => {
		assert.equal(p.parse("Ịrịka 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Ịrị 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (igb)", () => {
		const samples = [
			"Ịrịka 1:1",
			"Ịrị 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (igb)", () => {
		assert.equal(p.parse("Arụwẹ 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Arụ 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (igb)", () => {
		const samples = [
			"Arụwẹ 1:1",
			"Arụ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (igb)", () => {
		assert.equal(p.parse("Ẹtore 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ẹtẹ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (igb)", () => {
		const samples = [
			"Ẹtore 1:1",
			"Ẹtẹ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (igb)", () => {
		assert.equal(p.parse("Ọda 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (igb)", () => {
		const samples = [
			"Ọda 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (igb)", () => {
		assert.equal(p.parse("Ijosuwa 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Ijos 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (igb)", () => {
		const samples = [
			"Ijosuwa 1:1",
			"Ijos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (igb)", () => {
		assert.equal(p.parse("Ọdọvịdị 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Ọdọ 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (igb)", () => {
		const samples = [
			"Ọdọvịdị 1:1",
			"Ọdọ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (igb)", () => {
		assert.equal(p.parse("Iruutu 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Iru 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (igb)", () => {
		const samples = [
			"Iruutu 1:1",
			"Iru 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (igb)", () => {
		assert.equal(p.parse("Ayịsaya 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Ayị 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (igb)", () => {
		const samples = [
			"Ayịsaya 1:1",
			"Ayị 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (igb)", () => {
		assert.equal(p.parse("1 Ịsamụwẹrị 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Ịsa 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Ịsamụwẹrị 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Ịsa 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (igb)", () => {
		const samples = [
			"1 Ịsamụwẹrị 1:1",
			"1 Ịsa 1:1",
			"1. Ịsamụwẹrị 1:1",
			"1. Ịsa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (igb)", () => {
		assert.equal(p.parse("2 Ịsamụwẹrị 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Ịsa 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Ịsamụwẹrị 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Ịsa 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (igb)", () => {
		const samples = [
			"2 Ịsamụwẹrị 1:1",
			"2 Ịsa 1:1",
			"2. Ịsamụwẹrị 1:1",
			"2. Ịsa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (igb)", () => {
		assert.equal(p.parse("1 Ohinọyị 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Ohi 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Ohinọyị 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Ohi 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (igb)", () => {
		const samples = [
			"1 Ohinọyị 1:1",
			"1 Ohi 1:1",
			"1. Ohinọyị 1:1",
			"1. Ohi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (igb)", () => {
		assert.equal(p.parse("2 Ohinọyị 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Ohi 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Ohinọyị 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Ohi 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (igb)", () => {
		const samples = [
			"2 Ohinọyị 1:1",
			"2 Ohi 1:1",
			"2. Ohinọyị 1:1",
			"2. Ohi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (igb)", () => {
		assert.equal(p.parse("1 Ịtọpa 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Ịtọ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Ịtọpa 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Ịtọ 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (igb)", () => {
		const samples = [
			"1 Ịtọpa 1:1",
			"1 Ịtọ 1:1",
			"1. Ịtọpa 1:1",
			"1. Ịtọ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (igb)", () => {
		assert.equal(p.parse("2 Ịtọpa 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Ịtọ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Ịtọpa 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Ịtọ 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (igb)", () => {
		const samples = [
			"2 Ịtọpa 1:1",
			"2 Ịtọ 1:1",
			"2. Ịtọpa 1:1",
			"2. Ịtọ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (igb)", () => {
		assert.equal(p.parse("Ẹzịra 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ẹzị 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (igb)", () => {
		const samples = [
			"Ẹzịra 1:1",
			"Ẹzị 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (igb)", () => {
		assert.equal(p.parse("Inehemaya 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Ine 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (igb)", () => {
		const samples = [
			"Inehemaya 1:1",
			"Ine 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (igb)", () => {
		assert.equal(p.parse("Ẹsịta 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Ẹsị 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (igb)", () => {
		const samples = [
			"Ẹsịta 1:1",
			"Ẹsị 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (igb)", () => {
		assert.equal(p.parse("Ijoovu 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Ijov 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (igb)", () => {
		const samples = [
			"Ijoovu 1:1",
			"Ijov 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (igb)", () => {
		assert.equal(p.parse("Ụhịrẹyị 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Ụhị 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (igb)", () => {
		const samples = [
			"Ụhịrẹyị 1:1",
			"Ụhị 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (igb)", () => {
		assert.equal(p.parse("Ịrẹyị Ọzwọzịsa 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ọzw 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (igb)", () => {
		const samples = [
			"Ịrẹyị Ọzwọzịsa 1:1",
			"Ọzw 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (igb)", () => {
		assert.equal(p.parse("Ahẹ Isoromọnị 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Iso 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (igb)", () => {
		const samples = [
			"Ahẹ Isoromọnị 1:1",
			"Iso 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (igb)", () => {
		assert.equal(p.parse("Ahẹ Ụgama 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Ahẹ 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (igb)", () => {
		const samples = [
			"Ahẹ Ụgama 1:1",
			"Ahẹ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (igb)", () => {
		assert.equal(p.parse("Ijeremaya 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Ijer 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (igb)", () => {
		const samples = [
			"Ijeremaya 1:1",
			"Ijer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (igb)", () => {
		assert.equal(p.parse("Ezikẹẹrị 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezk 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (igb)", () => {
		const samples = [
			"Ezikẹẹrị 1:1",
			"Ezk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (igb)", () => {
		assert.equal(p.parse("Ịdanịyẹrị 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Ịda 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (igb)", () => {
		const samples = [
			"Ịdanịyẹrị 1:1",
			"Ịda 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (igb)", () => {
		assert.equal(p.parse("Ihoseya 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Iho 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (igb)", () => {
		const samples = [
			"Ihoseya 1:1",
			"Iho 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (igb)", () => {
		assert.equal(p.parse("Ijowẹrị 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Ijow 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (igb)", () => {
		const samples = [
			"Ijowẹrị 1:1",
			"Ijow 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (igb)", () => {
		assert.equal(p.parse("Emọsị 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Emọ 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (igb)", () => {
		const samples = [
			"Emọsị 1:1",
			"Emọ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (igb)", () => {
		assert.equal(p.parse("Ọbadaya 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Ọba 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (igb)", () => {
		const samples = [
			"Ọbadaya 1:1",
			"Ọba 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (igb)", () => {
		assert.equal(p.parse("Ijona 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Ijon 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (igb)", () => {
		const samples = [
			"Ijona 1:1",
			"Ijon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (igb)", () => {
		assert.equal(p.parse("Imika 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Imi 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (igb)", () => {
		const samples = [
			"Imika 1:1",
			"Imi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (igb)", () => {
		assert.equal(p.parse("Ịnahụmị 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Ịna 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (igb)", () => {
		const samples = [
			"Ịnahụmị 1:1",
			"Ịna 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (igb)", () => {
		assert.equal(p.parse("Ihabaku 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Iha 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (igb)", () => {
		const samples = [
			"Ihabaku 1:1",
			"Iha 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (igb)", () => {
		assert.equal(p.parse("Ịzẹhwanaya 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Ịzhw 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (igb)", () => {
		const samples = [
			"Ịzẹhwanaya 1:1",
			"Ịzhw 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (igb)", () => {
		assert.equal(p.parse("Ịhagayị 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Ihg 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (igb)", () => {
		const samples = [
			"Ịhagayị 1:1",
			"Ihg 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (igb)", () => {
		assert.equal(p.parse("Ịzakaraya 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Iza 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (igb)", () => {
		const samples = [
			"Ịzakaraya 1:1",
			"Iza 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (igb)", () => {
		assert.equal(p.parse("Ịmarakayị 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Ịma 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (igb)", () => {
		const samples = [
			"Ịmarakayị 1:1",
			"Ịma 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (igb)", () => {
		assert.equal(p.parse("Imatiwu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Imt 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (igb)", () => {
		const samples = [
			"Imatiwu 1:1",
			"Imt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (igb)", () => {
		assert.equal(p.parse("Ịmaakị 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Ịmk 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (igb)", () => {
		const samples = [
			"Ịmaakị 1:1",
			"Ịmk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (igb)", () => {
		assert.equal(p.parse("Iruuku 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Irk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (igb)", () => {
		const samples = [
			"Iruuku 1:1",
			"Irk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (igb)", () => {
		assert.equal(p.parse("1 Ịjọọnụ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Ịjọ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Ịjọọnụ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Ịjọ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (igb)", () => {
		const samples = [
			"1 Ịjọọnụ 1:1",
			"1 Ịjọ 1:1",
			"1. Ịjọọnụ 1:1",
			"1. Ịjọ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (igb)", () => {
		assert.equal(p.parse("2 Ịjọọnụ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Ịjọ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Ịjọọnụ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Ịjọ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (igb)", () => {
		const samples = [
			"2 Ịjọọnụ 1:1",
			"2 Ịjọ 1:1",
			"2. Ịjọọnụ 1:1",
			"2. Ịjọ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (igb)", () => {
		assert.equal(p.parse("3 Ịjọọnụ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Ịjọ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Ịjọọnụ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Ịjọ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (igb)", () => {
		const samples = [
			"3 Ịjọọnụ 1:1",
			"3 Ịjọ 1:1",
			"3. Ịjọọnụ 1:1",
			"3. Ịjọ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (igb)", () => {
		assert.equal(p.parse("Ịjọọnụ 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Ịjọ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (igb)", () => {
		const samples = [
			"Ịjọọnụ 1:1",
			"Ịjọ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (igb)", () => {
		assert.equal(p.parse("Odeyi 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Ụkọ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (igb)", () => {
		const samples = [
			"Odeyi 1:1",
			"Ụkọ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (igb)", () => {
		assert.equal(p.parse("Aniroomi 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Iro 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (igb)", () => {
		const samples = [
			"Aniroomi 1:1",
			"Iro 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (igb)", () => {
		assert.equal(p.parse("1 Anịkọrịntị 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Ịkọ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Anịkọrịntị 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Ịkọ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (igb)", () => {
		const samples = [
			"1 Anịkọrịntị 1:1",
			"1 Ịkọ 1:1",
			"1. Anịkọrịntị 1:1",
			"1. Ịkọ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (igb)", () => {
		assert.equal(p.parse("2 Anịkọrịntị 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Ịkọ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Anịkọrịntị 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Ịkọ 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (igb)", () => {
		const samples = [
			"2 Anịkọrịntị 1:1",
			"2 Ịkọ 1:1",
			"2. Anịkọrịntị 1:1",
			"2. Ịkọ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (igb)", () => {
		assert.equal(p.parse("Anikorasi 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Ikor 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (igb)", () => {
		const samples = [
			"Anikorasi 1:1",
			"Ikor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (igb)", () => {
		assert.equal(p.parse("Anigaratiya 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Iga 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (igb)", () => {
		const samples = [
			"Anigaratiya 1:1",
			"Iga 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (igb)", () => {
		assert.equal(p.parse("Anẹhwẹsọsị 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ẹhw 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (igb)", () => {
		const samples = [
			"Anẹhwẹsọsị 1:1",
			"Ẹhw 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (igb)", () => {
		assert.equal(p.parse("Anihwiripi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Ihwi 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (igb)", () => {
		const samples = [
			"Anihwiripi 1:1",
			"Ihwi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (igb)", () => {
		assert.equal(p.parse("1 Anịtẹsaronika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Ịtẹ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Anịtẹsaronika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Ịtẹ 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (igb)", () => {
		const samples = [
			"1 Anịtẹsaronika 1:1",
			"1 Ịtẹ 1:1",
			"1. Anịtẹsaronika 1:1",
			"1. Ịtẹ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (igb)", () => {
		assert.equal(p.parse("2 Anịtẹsaronika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Ịtẹ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Anịtẹsaronika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Ịtẹ 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (igb)", () => {
		const samples = [
			"2 Anịtẹsaronika 1:1",
			"2 Ịtẹ 1:1",
			"2. Anịtẹsaronika 1:1",
			"2. Ịtẹ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (igb)", () => {
		assert.equal(p.parse("1 Itimoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Itim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Itimoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Itim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (igb)", () => {
		const samples = [
			"1 Itimoti 1:1",
			"1 Itim 1:1",
			"1. Itimoti 1:1",
			"1. Itim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (igb)", () => {
		assert.equal(p.parse("2 Itimoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Itim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Itimoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Itim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (igb)", () => {
		const samples = [
			"2 Itimoti 1:1",
			"2 Itim 1:1",
			"2. Itimoti 1:1",
			"2. Itim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (igb)", () => {
		assert.equal(p.parse("Ịtayịtọsị 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Ịta 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (igb)", () => {
		const samples = [
			"Ịtayịtọsị 1:1",
			"Ịta 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (igb)", () => {
		assert.equal(p.parse("Ihwirimọnị 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Ihwm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (igb)", () => {
		const samples = [
			"Ihwirimọnị 1:1",
			"Ihwm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (igb)", () => {
		assert.equal(p.parse("Anihiburu 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ihib 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (igb)", () => {
		const samples = [
			"Anihiburu 1:1",
			"Ihib 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (igb)", () => {
		assert.equal(p.parse("Ijemiisi 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Ije 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (igb)", () => {
		const samples = [
			"Ijemiisi 1:1",
			"Ije 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (igb)", () => {
		assert.equal(p.parse("1 Ipi 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Ipi 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Ipita 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (igb)", () => {
		const samples = [
			"1 Ipi 1:1",
			"1. Ipi 1:1",
			"1Ipita 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (igb)", () => {
		assert.equal(p.parse("2 Ipi 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Ipi 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Ipita 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (igb)", () => {
		const samples = [
			"2 Ipi 1:1",
			"2. Ipi 1:1",
			"2Ipita 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (igb)", () => {
		assert.equal(p.parse("Ijudi 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (igb)", () => {
		const samples = [
			"Ijudi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (igb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (igb)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Ịjọọnụ - 3 Ịjọọnụ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Ịjọọnụ – 3 Ịjọọnụ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Ịjọọnụ — 3 Ịjọọnụ").osis(), "1John.1-3John.1");
	});
});
