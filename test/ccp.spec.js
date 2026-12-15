import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/ccp.js";

describe("Localized book Gen (ccp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (ccp)", () => {
		assert.equal(p.parse("পত্থম 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("পত্ত 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (ccp)", () => {
		const samples = [
			"পত্থম 1:1",
			"পত্ত 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (ccp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (ccp)", () => {
		assert.equal(p.parse("যাত্রা 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (ccp)", () => {
		const samples = [
			"যাত্রা 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (ccp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (ccp)", () => {
		assert.equal(p.parse("লেবীয় 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("লেবী 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (ccp)", () => {
		const samples = [
			"লেবীয় 1:1",
			"লেবী 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (ccp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (ccp)", () => {
		assert.equal(p.parse("গণাণা 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("গণা 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (ccp)", () => {
		const samples = [
			"গণাণা 1:1",
			"গণা 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (ccp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (ccp)", () => {
		assert.equal(p.parse("আবিলেচ্ 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("আবি 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (ccp)", () => {
		const samples = [
			"আবিলেচ্ 1:1",
			"আবি 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (ccp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (ccp)", () => {
		assert.equal(p.parse("ফগদাং পেইয়্যে 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("ফগদাং 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (ccp)", () => {
		const samples = [
			"ফগদাং পেইয়্যে 1:1",
			"ফগদাং 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (ccp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (ccp)", () => {
		assert.equal(p.parse("দ্বি’লম্বর বিররণ 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("দ্বিবি 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (ccp)", () => {
		const samples = [
			"দ্বি’লম্বর বিররণ 1:1",
			"দ্বিবি 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (ccp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (ccp)", () => {
		assert.equal(p.parse("যিহোশূয় 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("যিহোশু 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (ccp)", () => {
		const samples = [
			"যিহোশূয় 1:1",
			"যিহোশু 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (ccp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (ccp)", () => {
		assert.equal(p.parse("বিচের গুরিয়্যেগুন 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("বিচেরগু 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (ccp)", () => {
		const samples = [
			"বিচের গুরিয়্যেগুন 1:1",
			"বিচেরগু 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (ccp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (ccp)", () => {
		assert.equal(p.parse("রূত 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (ccp)", () => {
		const samples = [
			"রূত 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (ccp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (ccp)", () => {
		assert.equal(p.parse("যিশাইয় 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("যিশা 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (ccp)", () => {
		const samples = [
			"যিশাইয় 1:1",
			"যিশা 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (ccp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (ccp)", () => {
		assert.equal(p.parse("১ শমূয়েল 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("১ শমূ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("১. শমূয়েল 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("১. শমূ 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (ccp)", () => {
		const samples = [
			"১ শমূয়েল 1:1",
			"১ শমূ 1:1",
			"১. শমূয়েল 1:1",
			"১. শমূ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (ccp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (ccp)", () => {
		assert.equal(p.parse("২ শমূয়েল 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("২ শমূ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("২. শমূয়েল 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("২. শমূ 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (ccp)", () => {
		const samples = [
			"২ শমূয়েল 1:1",
			"২ শমূ 1:1",
			"২. শমূয়েল 1:1",
			"২. শমূ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (ccp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (ccp)", () => {
		assert.equal(p.parse("১ রাজাবলী 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("১ রাজা 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("১. রাজাবলী 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("১. রাজা 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (ccp)", () => {
		const samples = [
			"১ রাজাবলী 1:1",
			"১ রাজা 1:1",
			"১. রাজাবলী 1:1",
			"১. রাজা 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (ccp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (ccp)", () => {
		assert.equal(p.parse("২ রাজাবলী 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("২ রাজা 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("২. রাজাবলী 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("২. রাজা 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (ccp)", () => {
		const samples = [
			"২ রাজাবলী 1:1",
			"২ রাজা 1:1",
			"২. রাজাবলী 1:1",
			"২. রাজা 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (ccp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (ccp)", () => {
		assert.equal(p.parse("১ বংশধর 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("১ বংশ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("১. বংশধর 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("১. বংশ 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (ccp)", () => {
		const samples = [
			"১ বংশধর 1:1",
			"১ বংশ 1:1",
			"১. বংশধর 1:1",
			"১. বংশ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (ccp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (ccp)", () => {
		assert.equal(p.parse("২ বংশধর 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("২ বংশ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("২. বংশধর 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("২. বংশ 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (ccp)", () => {
		const samples = [
			"২ বংশধর 1:1",
			"২ বংশ 1:1",
			"২. বংশধর 1:1",
			"২. বংশ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (ccp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (ccp)", () => {
		assert.equal(p.parse("ইষ্রা 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (ccp)", () => {
		const samples = [
			"ইষ্রা 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (ccp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (ccp)", () => {
		assert.equal(p.parse("নহিমিয় 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("নহি 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (ccp)", () => {
		const samples = [
			"নহিমিয় 1:1",
			"নহি 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (ccp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (ccp)", () => {
		assert.equal(p.parse("ইষ্টের 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (ccp)", () => {
		const samples = [
			"ইষ্টের 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (ccp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (ccp)", () => {
		assert.equal(p.parse("ইয়োব 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (ccp)", () => {
		const samples = [
			"ইয়োব 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (ccp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (ccp)", () => {
		assert.equal(p.parse("গীত 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (ccp)", () => {
		const samples = [
			"গীত 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (ccp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (ccp)", () => {
		assert.equal(p.parse("গম্ উপদেজ্ 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("গমউ 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (ccp)", () => {
		const samples = [
			"গম্ উপদেজ্ 1:1",
			"গমউ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (ccp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (ccp)", () => {
		assert.equal(p.parse("উপদেশক 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("উপদে 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (ccp)", () => {
		const samples = [
			"উপদেশক 1:1",
			"উপদে 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (ccp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (ccp)", () => {
		assert.equal(p.parse("পরমগীত 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("পরমগী 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (ccp)", () => {
		const samples = [
			"পরমগীত 1:1",
			"পরমগী 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (ccp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (ccp)", () => {
		assert.equal(p.parse("যিরমিয় 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("যির 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (ccp)", () => {
		const samples = [
			"যিরমিয় 1:1",
			"যির 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (ccp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (ccp)", () => {
		assert.equal(p.parse("যিহিষ্কেল 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("যিহি 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (ccp)", () => {
		const samples = [
			"যিহিষ্কেল 1:1",
			"যিহি 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (ccp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (ccp)", () => {
		assert.equal(p.parse("দানিয়েল 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("দানি 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (ccp)", () => {
		const samples = [
			"দানিয়েল 1:1",
			"দানি 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (ccp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (ccp)", () => {
		assert.equal(p.parse("হোশেয় 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("হোসে 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (ccp)", () => {
		const samples = [
			"হোশেয় 1:1",
			"হোসে 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (ccp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (ccp)", () => {
		assert.equal(p.parse("যোয়েল 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("যোয়ে 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (ccp)", () => {
		const samples = [
			"যোয়েল 1:1",
			"যোয়ে 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (ccp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (ccp)", () => {
		assert.equal(p.parse("আমোষ 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("আমো 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (ccp)", () => {
		const samples = [
			"আমোষ 1:1",
			"আমো 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (ccp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (ccp)", () => {
		assert.equal(p.parse("ওবদিয় 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("ওব 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (ccp)", () => {
		const samples = [
			"ওবদিয় 1:1",
			"ওব 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (ccp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (ccp)", () => {
		assert.equal(p.parse("যোনা 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (ccp)", () => {
		const samples = [
			"যোনা 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (ccp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (ccp)", () => {
		assert.equal(p.parse("মীখা 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (ccp)", () => {
		const samples = [
			"মীখা 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (ccp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (ccp)", () => {
		assert.equal(p.parse("নহূম 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("নহূ 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (ccp)", () => {
		const samples = [
			"নহূম 1:1",
			"নহূ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (ccp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (ccp)", () => {
		assert.equal(p.parse("হবক্‌‌‌‌কূক 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("হব 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (ccp)", () => {
		const samples = [
			"হবক্‌‌‌‌কূক 1:1",
			"হব 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (ccp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (ccp)", () => {
		assert.equal(p.parse("সফনিয় 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("সফ 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (ccp)", () => {
		const samples = [
			"সফনিয় 1:1",
			"সফ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (ccp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (ccp)", () => {
		assert.equal(p.parse("হগয় 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("হগ 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (ccp)", () => {
		const samples = [
			"হগয় 1:1",
			"হগ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (ccp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (ccp)", () => {
		assert.equal(p.parse("সখরিয় 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("সখ 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (ccp)", () => {
		const samples = [
			"সখরিয় 1:1",
			"সখ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (ccp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (ccp)", () => {
		assert.equal(p.parse("মালাখি 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("মালা 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (ccp)", () => {
		const samples = [
			"মালাখি 1:1",
			"মালা 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (ccp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (ccp)", () => {
		assert.equal(p.parse("মথি 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (ccp)", () => {
		const samples = [
			"মথি 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (ccp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (ccp)", () => {
		assert.equal(p.parse("মার্ক 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (ccp)", () => {
		const samples = [
			"মার্ক 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (ccp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (ccp)", () => {
		assert.equal(p.parse("লূক 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (ccp)", () => {
		const samples = [
			"লূক 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (ccp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (ccp)", () => {
		assert.equal(p.parse("১ যোহন 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("১ যোন 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("১. যোহন 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("১. যোন 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (ccp)", () => {
		const samples = [
			"১ যোহন 1:1",
			"১ যোন 1:1",
			"১. যোহন 1:1",
			"১. যোন 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (ccp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (ccp)", () => {
		assert.equal(p.parse("২ যোহন 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("২ যোন 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("২. যোহন 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("২. যোন 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (ccp)", () => {
		const samples = [
			"২ যোহন 1:1",
			"২ যোন 1:1",
			"২. যোহন 1:1",
			"২. যোন 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (ccp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (ccp)", () => {
		assert.equal(p.parse("৩ যোহন 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("৩ যোন 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("৩. যোহন 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("৩. যোন 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (ccp)", () => {
		const samples = [
			"৩ যোহন 1:1",
			"৩ যোন 1:1",
			"৩. যোহন 1:1",
			"৩. যোন 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (ccp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (ccp)", () => {
		assert.equal(p.parse("যোহন 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (ccp)", () => {
		const samples = [
			"যোহন 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (ccp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (ccp)", () => {
		assert.equal(p.parse("প্রেরিত্‌ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (ccp)", () => {
		const samples = [
			"প্রেরিত্‌ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (ccp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (ccp)", () => {
		assert.equal(p.parse("রোমীয় 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("রোমী 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (ccp)", () => {
		const samples = [
			"রোমীয় 1:1",
			"রোমী 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (ccp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (ccp)", () => {
		assert.equal(p.parse("১ করিন্হীয় 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("১ করিন্হ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("১. করিন্হীয় 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("১. করিন্হ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (ccp)", () => {
		const samples = [
			"১ করিন্হীয় 1:1",
			"১ করিন্হ 1:1",
			"১. করিন্হীয় 1:1",
			"১. করিন্হ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (ccp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (ccp)", () => {
		assert.equal(p.parse("২ করিন্হীয় 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("২ করিন্হ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("২. করিন্হীয় 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("২. করিন্হ 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (ccp)", () => {
		const samples = [
			"২ করিন্হীয় 1:1",
			"২ করিন্হ 1:1",
			"২. করিন্হীয় 1:1",
			"২. করিন্হ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (ccp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (ccp)", () => {
		assert.equal(p.parse("কলসীয় 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("কল 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (ccp)", () => {
		const samples = [
			"কলসীয় 1:1",
			"কল 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (ccp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (ccp)", () => {
		assert.equal(p.parse("গালাতীয় 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("গালা 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (ccp)", () => {
		const samples = [
			"গালাতীয় 1:1",
			"গালা 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (ccp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (ccp)", () => {
		assert.equal(p.parse("ইফিষীয় 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ইফি 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (ccp)", () => {
		const samples = [
			"ইফিষীয় 1:1",
			"ইফি 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (ccp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (ccp)", () => {
		assert.equal(p.parse("ফিলিপীয় 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ফিলি 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (ccp)", () => {
		const samples = [
			"ফিলিপীয় 1:1",
			"ফিলি 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (ccp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (ccp)", () => {
		assert.equal(p.parse("১ থিষলনীকীয় 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("১ থিষলনী 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("১. থিষলনীকীয় 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("১. থিষলনী 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (ccp)", () => {
		const samples = [
			"১ থিষলনীকীয় 1:1",
			"১ থিষলনী 1:1",
			"১. থিষলনীকীয় 1:1",
			"১. থিষলনী 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (ccp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (ccp)", () => {
		assert.equal(p.parse("২ থিষলনীকীয় 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("২ থিষলনী 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("২. থিষলনীকীয় 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("২. থিষলনী 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (ccp)", () => {
		const samples = [
			"২ থিষলনীকীয় 1:1",
			"২ থিষলনী 1:1",
			"২. থিষলনীকীয় 1:1",
			"২. থিষলনী 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (ccp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (ccp)", () => {
		assert.equal(p.parse("১ তীমথিয় 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("১ তীমথি 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("১. তীমথিয় 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("১. তীমথি 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (ccp)", () => {
		const samples = [
			"১ তীমথিয় 1:1",
			"১ তীমথি 1:1",
			"১. তীমথিয় 1:1",
			"১. তীমথি 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (ccp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (ccp)", () => {
		assert.equal(p.parse("২ তীমথিয় 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("২ তীমথি 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("২. তীমথিয় 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("২. তীমথি 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (ccp)", () => {
		const samples = [
			"২ তীমথিয় 1:1",
			"২ তীমথি 1:1",
			"২. তীমথিয় 1:1",
			"২. তীমথি 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (ccp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (ccp)", () => {
		assert.equal(p.parse("তীত 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (ccp)", () => {
		const samples = [
			"তীত 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (ccp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (ccp)", () => {
		assert.equal(p.parse("ফিলীমন 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ফিলী 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (ccp)", () => {
		const samples = [
			"ফিলীমন 1:1",
			"ফিলী 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (ccp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (ccp)", () => {
		assert.equal(p.parse("ইব্রীয় 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (ccp)", () => {
		const samples = [
			"ইব্রীয় 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (ccp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (ccp)", () => {
		assert.equal(p.parse("যাকোব 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (ccp)", () => {
		const samples = [
			"যাকোব 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (ccp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (ccp)", () => {
		assert.equal(p.parse("১ পিতর 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("১. পিতর 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (ccp)", () => {
		const samples = [
			"১ পিতর 1:1",
			"১. পিতর 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (ccp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (ccp)", () => {
		assert.equal(p.parse("২ পিতর 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("২. পিতর 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (ccp)", () => {
		const samples = [
			"২ পিতর 1:1",
			"২. পিতর 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (ccp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (ccp)", () => {
		assert.equal(p.parse("যিহূদা 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("যিহূা 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (ccp)", () => {
		const samples = [
			"যিহূদা 1:1",
			"যিহূা 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (ccp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (ccp)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("১ যোহন - ৩ যোহন").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("১ যোহন – ৩ যোহন").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("১ যোহন — ৩ যোহন").osis(), "1John.1-3John.1");
	});
});
