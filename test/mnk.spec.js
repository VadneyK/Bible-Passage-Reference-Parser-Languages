import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/mnk.js";

describe("Localized book Gen (mnk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (mnk)", () => {
		assert.equal(p.parse("1 Musa 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("1Musa 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (mnk)", () => {
		const samples = [
			"1 Musa 1:1",
			"1Musa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (mnk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (mnk)", () => {
		assert.equal(p.parse("2 Musa 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("2Musa 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (mnk)", () => {
		const samples = [
			"2 Musa 1:1",
			"2Musa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (mnk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (mnk)", () => {
		assert.equal(p.parse("3 Musa 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("3Musa 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (mnk)", () => {
		const samples = [
			"3 Musa 1:1",
			"3Musa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (mnk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (mnk)", () => {
		assert.equal(p.parse("4 Musa 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("4Musa 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (mnk)", () => {
		const samples = [
			"4 Musa 1:1",
			"4Musa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (mnk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (mnk)", () => {
		assert.equal(p.parse("Niikuyaa Suukuwolu 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Niiku 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (mnk)", () => {
		const samples = [
			"Niikuyaa Suukuwolu 1:1",
			"Niiku 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (mnk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (mnk)", () => {
		assert.equal(p.parse("Lankenemoo 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Lanke 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (mnk)", () => {
		const samples = [
			"Lankenemoo 1:1",
			"Lanke 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (mnk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (mnk)", () => {
		assert.equal(p.parse("5 Musa 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("5Musa 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (mnk)", () => {
		const samples = [
			"5 Musa 1:1",
			"5Musa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (mnk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (mnk)", () => {
		assert.equal(p.parse("Yosuwa 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Yosu 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (mnk)", () => {
		const samples = [
			"Yosuwa 1:1",
			"Yosu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (mnk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (mnk)", () => {
		assert.equal(p.parse("Kiitindirilaalu 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Kiiti 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (mnk)", () => {
		const samples = [
			"Kiitindirilaalu 1:1",
			"Kiiti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (mnk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (mnk)", () => {
		assert.equal(p.parse("Ruti 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (mnk)", () => {
		const samples = [
			"Ruti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (mnk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (mnk)", () => {
		assert.equal(p.parse("Yesaya 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (mnk)", () => {
		const samples = [
			"Yesaya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (mnk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (mnk)", () => {
		assert.equal(p.parse("1 Samuweli 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuweli 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sam 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (mnk)", () => {
		const samples = [
			"1 Samuweli 1:1",
			"1. Samuweli 1:1",
			"1Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (mnk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (mnk)", () => {
		assert.equal(p.parse("2 Samuweli 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuweli 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sam 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (mnk)", () => {
		const samples = [
			"2 Samuweli 1:1",
			"2. Samuweli 1:1",
			"2Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (mnk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (mnk)", () => {
		assert.equal(p.parse("1 Mansoolu 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Mansoolu 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Man 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (mnk)", () => {
		const samples = [
			"1 Mansoolu 1:1",
			"1. Mansoolu 1:1",
			"1Man 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (mnk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (mnk)", () => {
		assert.equal(p.parse("2 Mansoolu 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Mansoolu 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Man 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (mnk)", () => {
		const samples = [
			"2 Mansoolu 1:1",
			"2. Mansoolu 1:1",
			"2Man 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (mnk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (mnk)", () => {
		assert.equal(p.parse("1 Taarika 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Taarika 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Taari 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (mnk)", () => {
		const samples = [
			"1 Taarika 1:1",
			"1. Taarika 1:1",
			"1Taari 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (mnk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (mnk)", () => {
		assert.equal(p.parse("2 Taarika 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Taarika 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Taari 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (mnk)", () => {
		const samples = [
			"2 Taarika 1:1",
			"2. Taarika 1:1",
			"2Taari 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (mnk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (mnk)", () => {
		assert.equal(p.parse("Esira 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (mnk)", () => {
		const samples = [
			"Esira 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (mnk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (mnk)", () => {
		assert.equal(p.parse("Nehemiya 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nehe 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (mnk)", () => {
		const samples = [
			"Nehemiya 1:1",
			"Nehe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (mnk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (mnk)", () => {
		assert.equal(p.parse("Esita 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (mnk)", () => {
		const samples = [
			"Esita 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (mnk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (mnk)", () => {
		assert.equal(p.parse("Yuuba 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Yuub 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (mnk)", () => {
		const samples = [
			"Yuuba 1:1",
			"Yuub 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (mnk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (mnk)", () => {
		assert.equal(p.parse("Jabuuroolu 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Jabuur 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (mnk)", () => {
		const samples = [
			"Jabuuroolu 1:1",
			"Jabuur 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (mnk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (mnk)", () => {
		assert.equal(p.parse("Kuma Kotoomaalu 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Kuma K 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (mnk)", () => {
		const samples = [
			"Kuma Kotoomaalu 1:1",
			"Kuma K 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (mnk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (mnk)", () => {
		assert.equal(p.parse("Kawandilaa 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Kawan 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (mnk)", () => {
		const samples = [
			"Kawandilaa 1:1",
			"Kawan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (mnk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (mnk)", () => {
		assert.equal(p.parse("Suuku S 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Suukuwo 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (mnk)", () => {
		const samples = [
			"Suuku S 1:1",
			"Suukuwo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (mnk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (mnk)", () => {
		assert.equal(p.parse("Yeremiya 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Yerem 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (mnk)", () => {
		const samples = [
			"Yeremiya 1:1",
			"Yerem 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (mnk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (mnk)", () => {
		assert.equal(p.parse("Esekiyeli 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Eseki 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (mnk)", () => {
		const samples = [
			"Esekiyeli 1:1",
			"Eseki 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (mnk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (mnk)", () => {
		assert.equal(p.parse("Daniyeli 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dani 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (mnk)", () => {
		const samples = [
			"Daniyeli 1:1",
			"Dani 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (mnk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (mnk)", () => {
		assert.equal(p.parse("Hoseya 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hose 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (mnk)", () => {
		const samples = [
			"Hoseya 1:1",
			"Hose 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (mnk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (mnk)", () => {
		assert.equal(p.parse("Yoweli 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Yowe 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (mnk)", () => {
		const samples = [
			"Yoweli 1:1",
			"Yowe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (mnk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (mnk)", () => {
		assert.equal(p.parse("Amosi 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (mnk)", () => {
		const samples = [
			"Amosi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (mnk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (mnk)", () => {
		assert.equal(p.parse("Obadiya 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obadi 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (mnk)", () => {
		const samples = [
			"Obadiya 1:1",
			"Obadi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (mnk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (mnk)", () => {
		assert.equal(p.parse("Yunusa 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Yunus 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (mnk)", () => {
		const samples = [
			"Yunusa 1:1",
			"Yunus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (mnk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (mnk)", () => {
		assert.equal(p.parse("Mika 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (mnk)", () => {
		const samples = [
			"Mika 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (mnk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (mnk)", () => {
		assert.equal(p.parse("Nahumu 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nahu 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (mnk)", () => {
		const samples = [
			"Nahumu 1:1",
			"Nahu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (mnk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (mnk)", () => {
		assert.equal(p.parse("Habakuki 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Haba 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (mnk)", () => {
		const samples = [
			"Habakuki 1:1",
			"Haba 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (mnk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (mnk)", () => {
		assert.equal(p.parse("Sefaniya 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sefa 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (mnk)", () => {
		const samples = [
			"Sefaniya 1:1",
			"Sefa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (mnk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (mnk)", () => {
		assert.equal(p.parse("Hakayi 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Haka 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (mnk)", () => {
		const samples = [
			"Hakayi 1:1",
			"Haka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (mnk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (mnk)", () => {
		assert.equal(p.parse("Jakariya 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Jaka 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (mnk)", () => {
		const samples = [
			"Jakariya 1:1",
			"Jaka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (mnk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (mnk)", () => {
		assert.equal(p.parse("Malaki 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mala 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (mnk)", () => {
		const samples = [
			"Malaki 1:1",
			"Mala 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (mnk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (mnk)", () => {
		assert.equal(p.parse("Matiyu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mati 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (mnk)", () => {
		const samples = [
			"Matiyu 1:1",
			"Mati 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (mnk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (mnk)", () => {
		assert.equal(p.parse("Maaka 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Maak 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (mnk)", () => {
		const samples = [
			"Maaka 1:1",
			"Maak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (mnk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (mnk)", () => {
		assert.equal(p.parse("Luka 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (mnk)", () => {
		const samples = [
			"Luka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (mnk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (mnk)", () => {
		assert.equal(p.parse("1Yoha 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yohana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yohana 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (mnk)", () => {
		const samples = [
			"1Yoha 1:1",
			"1 Yohana 1:1",
			"1. Yohana 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (mnk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (mnk)", () => {
		assert.equal(p.parse("2Yoha 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yohana 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yohana 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (mnk)", () => {
		const samples = [
			"2Yoha 1:1",
			"2 Yohana 1:1",
			"2. Yohana 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (mnk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (mnk)", () => {
		assert.equal(p.parse("3 Yohana 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Yoha 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (mnk)", () => {
		const samples = [
			"3 Yohana 1:1",
			"3Yoha 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (mnk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (mnk)", () => {
		assert.equal(p.parse("Yohana 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yoha 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (mnk)", () => {
		const samples = [
			"Yohana 1:1",
			"Yoha 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (mnk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (mnk)", () => {
		assert.equal(p.parse("Kiilaalu 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Kiilaa 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (mnk)", () => {
		const samples = [
			"Kiilaalu 1:1",
			"Kiilaa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (mnk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (mnk)", () => {
		assert.equal(p.parse("Roomankoolu 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Room 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (mnk)", () => {
		const samples = [
			"Roomankoolu 1:1",
			"Room 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (mnk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (mnk)", () => {
		assert.equal(p.parse("1 Korintinkoolu 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korintinkoolu 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Korin 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (mnk)", () => {
		const samples = [
			"1 Korintinkoolu 1:1",
			"1. Korintinkoolu 1:1",
			"1Korin 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (mnk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (mnk)", () => {
		assert.equal(p.parse("2 Korintinkoolu 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korintinkoolu 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Korin 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (mnk)", () => {
		const samples = [
			"2 Korintinkoolu 1:1",
			"2. Korintinkoolu 1:1",
			"2Korin 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (mnk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (mnk)", () => {
		assert.equal(p.parse("Kolosankoolu 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kolos 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (mnk)", () => {
		const samples = [
			"Kolosankoolu 1:1",
			"Kolos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (mnk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (mnk)", () => {
		assert.equal(p.parse("Kalatiyankoolu 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Kala 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (mnk)", () => {
		const samples = [
			"Kalatiyankoolu 1:1",
			"Kala 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (mnk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (mnk)", () => {
		assert.equal(p.parse("Efesusinkoolu 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efesu 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (mnk)", () => {
		const samples = [
			"Efesusinkoolu 1:1",
			"Efesu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (mnk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (mnk)", () => {
		assert.equal(p.parse("Filipinkoolu 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filip 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (mnk)", () => {
		const samples = [
			"Filipinkoolu 1:1",
			"Filip 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (mnk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (mnk)", () => {
		assert.equal(p.parse("1 Tesalonikankoolu 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesalonikankoolu 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Tesa 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (mnk)", () => {
		const samples = [
			"1 Tesalonikankoolu 1:1",
			"1. Tesalonikankoolu 1:1",
			"1Tesa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (mnk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (mnk)", () => {
		assert.equal(p.parse("2 Tesalonikankoolu 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesalonikankoolu 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Tesa 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (mnk)", () => {
		const samples = [
			"2 Tesalonikankoolu 1:1",
			"2. Tesalonikankoolu 1:1",
			"2Tesa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (mnk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (mnk)", () => {
		assert.equal(p.parse("1 Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Timo 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (mnk)", () => {
		const samples = [
			"1 Timoti 1:1",
			"1. Timoti 1:1",
			"1Timo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (mnk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (mnk)", () => {
		assert.equal(p.parse("2 Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Timo 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (mnk)", () => {
		const samples = [
			"2 Timoti 1:1",
			"2. Timoti 1:1",
			"2Timo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (mnk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (mnk)", () => {
		assert.equal(p.parse("Titus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Titu 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (mnk)", () => {
		const samples = [
			"Titus 1:1",
			"Titu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (mnk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (mnk)", () => {
		assert.equal(p.parse("Filemoni 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("File 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (mnk)", () => {
		const samples = [
			"Filemoni 1:1",
			"File 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (mnk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (mnk)", () => {
		assert.equal(p.parse("Hiburunkoolu 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hibu 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (mnk)", () => {
		const samples = [
			"Hiburunkoolu 1:1",
			"Hibu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (mnk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (mnk)", () => {
		assert.equal(p.parse("Yankuba 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yank 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (mnk)", () => {
		const samples = [
			"Yankuba 1:1",
			"Yank 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (mnk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (mnk)", () => {
		assert.equal(p.parse("1 Pita 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pita 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pita 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (mnk)", () => {
		const samples = [
			"1 Pita 1:1",
			"1. Pita 1:1",
			"1Pita 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (mnk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (mnk)", () => {
		assert.equal(p.parse("2 Pita 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pita 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pita 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (mnk)", () => {
		const samples = [
			"2 Pita 1:1",
			"2. Pita 1:1",
			"2Pita 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (mnk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (mnk)", () => {
		assert.equal(p.parse("Yuuda 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yuud 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (mnk)", () => {
		const samples = [
			"Yuuda 1:1",
			"Yuud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (mnk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (mnk)", () => {
		assert.equal(p.parse("Titus 1:1 - 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Titus 1:1 – 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Titus 1:1 — 2").osis(), "Titus.1.1-Titus.1.2");
	});
});
describe("Parser helper should handle chapters (mnk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (mnk)", () => {
		assert.equal(p.parse("Titus 1:1, chapter 2").osis(), "Titus.1.1,Titus.2");
	});
});
describe("Parser helper should handle book ranges (mnk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (mnk)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yoha - 3 Yohana").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yoha – 3 Yohana").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yoha — 3 Yohana").osis(), "1John.1-3John.1");
	});
});
