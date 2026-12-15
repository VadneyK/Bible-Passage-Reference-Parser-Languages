import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/rah.js";

describe("Localized book Gen (rah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (rah)", () => {
		assert.equal(p.parse("চঙি 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (rah)", () => {
		const samples = [
			"চঙি 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (rah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (rah)", () => {
		assert.equal(p.parse("চৗবৗতনি 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("চৗবৗ 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (rah)", () => {
		const samples = [
			"চৗবৗতনি 1:1",
			"চৗবৗ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (rah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (rah)", () => {
		assert.equal(p.parse("লেবী 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (rah)", () => {
		const samples = [
			"লেবী 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (rah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (rah)", () => {
		assert.equal(p.parse("লেকেনি 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("লেকে 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (rah)", () => {
		const samples = [
			"লেকেনি 1:1",
			"লেকে 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (rah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (rah)", () => {
		assert.equal(p.parse("হেপমি 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("হেপ 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (rah)", () => {
		const samples = [
			"হেপমি 1:1",
			"হেপ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (rah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (rah)", () => {
		assert.equal(p.parse("তৗনৗকতানি 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("তৗনৗ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (rah)", () => {
		const samples = [
			"তৗনৗকতানি 1:1",
			"তৗনৗ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (rah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (rah)", () => {
		assert.equal(p.parse("লাবনিং তাওৰায় 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("লাব 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (rah)", () => {
		const samples = [
			"লাবনিং তাওৰায় 1:1",
			"লাব 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (rah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (rah)", () => {
		assert.equal(p.parse("যিহোশূৱা 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("যিহো 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (rah)", () => {
		const samples = [
			"যিহোশূৱা 1:1",
			"যিহো 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (rah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (rah)", () => {
		assert.equal(p.parse("বিচাৰ গিৰদো 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("বিচা 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (rah)", () => {
		const samples = [
			"বিচাৰ গিৰদো 1:1",
			"বিচা 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (rah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (rah)", () => {
		assert.equal(p.parse("ৰূথ 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (rah)", () => {
		const samples = [
			"ৰূথ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (rah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (rah)", () => {
		assert.equal(p.parse("যিশয়া 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("যি 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (rah)", () => {
		const samples = [
			"যিশয়া 1:1",
			"যি 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (rah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (rah)", () => {
		assert.equal(p.parse("১ শমুৱেল 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("১ শমু 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("১. শমুৱেল 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("১. শমু 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (rah)", () => {
		const samples = [
			"১ শমুৱেল 1:1",
			"১ শমু 1:1",
			"১. শমুৱেল 1:1",
			"১. শমু 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (rah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (rah)", () => {
		assert.equal(p.parse("২ শমুৱেল 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("২ শমু 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("২. শমুৱেল 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("২. শমু 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (rah)", () => {
		const samples = [
			"২ শমুৱেল 1:1",
			"২ শমু 1:1",
			"২. শমুৱেল 1:1",
			"২. শমু 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (rah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (rah)", () => {
		assert.equal(p.parse("১ ৰাজা 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("১. ৰাজা 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (rah)", () => {
		const samples = [
			"১ ৰাজা 1:1",
			"১. ৰাজা 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (rah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (rah)", () => {
		assert.equal(p.parse("২ ৰাজা 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("২. ৰাজা 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (rah)", () => {
		const samples = [
			"২ ৰাজা 1:1",
			"২. ৰাজা 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (rah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (rah)", () => {
		assert.equal(p.parse("১ বংশদো 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("১ বংশ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("১. বংশদো 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("১. বংশ 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (rah)", () => {
		const samples = [
			"১ বংশদো 1:1",
			"১ বংশ 1:1",
			"১. বংশদো 1:1",
			"১. বংশ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (rah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (rah)", () => {
		assert.equal(p.parse("২ বংশদো 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("২ বংশ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("২. বংশদো 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("২. বংশ 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (rah)", () => {
		const samples = [
			"২ বংশদো 1:1",
			"২ বংশ 1:1",
			"২. বংশদো 1:1",
			"২. বংশ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (rah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (rah)", () => {
		assert.equal(p.parse("ইজ্রা 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (rah)", () => {
		const samples = [
			"ইজ্রা 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (rah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (rah)", () => {
		assert.equal(p.parse("নহিমিয়া 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("নহি 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (rah)", () => {
		const samples = [
			"নহিমিয়া 1:1",
			"নহি 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (rah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (rah)", () => {
		assert.equal(p.parse("ইষ্টেৰ 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("ইষ্টে 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (rah)", () => {
		const samples = [
			"ইষ্টেৰ 1:1",
			"ইষ্টে 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (rah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (rah)", () => {
		assert.equal(p.parse("ইয়োব 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("ইয়ো 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (rah)", () => {
		const samples = [
			"ইয়োব 1:1",
			"ইয়ো 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (rah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (rah)", () => {
		assert.equal(p.parse("চায়পৗৰি 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("চায় 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (rah)", () => {
		const samples = [
			"চায়পৗৰি 1:1",
			"চায় 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (rah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (rah)", () => {
		assert.equal(p.parse("আদত ক্রৌ 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("আদত 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (rah)", () => {
		const samples = [
			"আদত ক্রৌ 1:1",
			"আদত 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (rah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (rah)", () => {
		assert.equal(p.parse("দেপ্রেংগিৰ 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("দেপ্রেং 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (rah)", () => {
		const samples = [
			"দেপ্রেংগিৰ 1:1",
			"দেপ্রেং 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (rah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (rah)", () => {
		assert.equal(p.parse("শলোমননি 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("শলো 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (rah)", () => {
		const samples = [
			"শলোমননি 1:1",
			"শলো 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (rah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (rah)", () => {
		assert.equal(p.parse("যিৰিমিয়া 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("যিৰি 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (rah)", () => {
		const samples = [
			"যিৰিমিয়া 1:1",
			"যিৰি 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (rah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (rah)", () => {
		assert.equal(p.parse("যিহিষ্কেল 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("যিহি 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (rah)", () => {
		const samples = [
			"যিহিষ্কেল 1:1",
			"যিহি 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (rah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (rah)", () => {
		assert.equal(p.parse("দানিয়েল 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("দানি 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (rah)", () => {
		const samples = [
			"দানিয়েল 1:1",
			"দানি 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (rah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (rah)", () => {
		assert.equal(p.parse("হোচেয় 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("হোচে 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (rah)", () => {
		const samples = [
			"হোচেয় 1:1",
			"হোচে 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (rah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (rah)", () => {
		assert.equal(p.parse("যোৱেল 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("যোৱে 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (rah)", () => {
		const samples = [
			"যোৱেল 1:1",
			"যোৱে 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (rah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (rah)", () => {
		assert.equal(p.parse("আমোষ 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("আমো 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (rah)", () => {
		const samples = [
			"আমোষ 1:1",
			"আমো 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (rah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (rah)", () => {
		assert.equal(p.parse("ওবদিয় 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("ওব 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (rah)", () => {
		const samples = [
			"ওবদিয় 1:1",
			"ওব 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (rah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (rah)", () => {
		assert.equal(p.parse("যোনা 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (rah)", () => {
		const samples = [
			"যোনা 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (rah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (rah)", () => {
		assert.equal(p.parse("মীখা 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (rah)", () => {
		const samples = [
			"মীখা 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (rah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (rah)", () => {
		assert.equal(p.parse("নহুম 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (rah)", () => {
		const samples = [
			"নহুম 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (rah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (rah)", () => {
		assert.equal(p.parse("হবক্কুক 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("হব 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (rah)", () => {
		const samples = [
			"হবক্কুক 1:1",
			"হব 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (rah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (rah)", () => {
		assert.equal(p.parse("সফনিয় 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("সফ 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (rah)", () => {
		const samples = [
			"সফনিয় 1:1",
			"সফ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (rah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (rah)", () => {
		assert.equal(p.parse("হগয় 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (rah)", () => {
		const samples = [
			"হগয় 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (rah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (rah)", () => {
		assert.equal(p.parse("জখৰিয় 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("জখ 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (rah)", () => {
		const samples = [
			"জখৰিয় 1:1",
			"জখ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (rah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (rah)", () => {
		assert.equal(p.parse("মালাখী 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("মালা 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (rah)", () => {
		const samples = [
			"মালাখী 1:1",
			"মালা 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (rah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (rah)", () => {
		assert.equal(p.parse("মথি 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (rah)", () => {
		const samples = [
			"মথি 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (rah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (rah)", () => {
		assert.equal(p.parse("মার্ক 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (rah)", () => {
		const samples = [
			"মার্ক 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (rah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (rah)", () => {
		assert.equal(p.parse("লুক 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (rah)", () => {
		const samples = [
			"লুক 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (rah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (rah)", () => {
		assert.equal(p.parse("১ যোহন 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("১ যো 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("১. যোহন 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("১. যো 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (rah)", () => {
		const samples = [
			"১ যোহন 1:1",
			"১ যো 1:1",
			"১. যোহন 1:1",
			"১. যো 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (rah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (rah)", () => {
		assert.equal(p.parse("২ যোহন 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("২ যো 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("২. যোহন 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("২. যো 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (rah)", () => {
		const samples = [
			"২ যোহন 1:1",
			"২ যো 1:1",
			"২. যোহন 1:1",
			"২. যো 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (rah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (rah)", () => {
		assert.equal(p.parse("৩ যোহন 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("৩ যো 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("৩. যোহন 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("৩. যো 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (rah)", () => {
		const samples = [
			"৩ যোহন 1:1",
			"৩ যো 1:1",
			"৩. যোহন 1:1",
			"৩. যো 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (rah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (rah)", () => {
		assert.equal(p.parse("যোহন 1:1").osis(), "John.1.1");
		assert.equal(p.parse("যো 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (rah)", () => {
		const samples = [
			"যোহন 1:1",
			"যো 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (rah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (rah)", () => {
		assert.equal(p.parse("দিমসেত 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("দিম 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (rah)", () => {
		const samples = [
			"দিমসেত 1:1",
			"দিম 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (rah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (rah)", () => {
		assert.equal(p.parse("ৰোমীয় 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("ৰো 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (rah)", () => {
		const samples = [
			"ৰোমীয় 1:1",
			"ৰো 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (rah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (rah)", () => {
		assert.equal(p.parse("১ কৰি 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("১. কৰি 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (rah)", () => {
		const samples = [
			"১ কৰি 1:1",
			"১. কৰি 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (rah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (rah)", () => {
		assert.equal(p.parse("২ কৰি 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("২. কৰি 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (rah)", () => {
		const samples = [
			"২ কৰি 1:1",
			"২. কৰি 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (rah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (rah)", () => {
		assert.equal(p.parse("কলসীয়া 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("কল 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (rah)", () => {
		const samples = [
			"কলসীয়া 1:1",
			"কল 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (rah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (rah)", () => {
		assert.equal(p.parse("গালাতীয়া 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("গালা 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (rah)", () => {
		const samples = [
			"গালাতীয়া 1:1",
			"গালা 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (rah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (rah)", () => {
		assert.equal(p.parse("ইফিষীয়া 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ইফি 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (rah)", () => {
		const samples = [
			"ইফিষীয়া 1:1",
			"ইফি 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (rah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (rah)", () => {
		assert.equal(p.parse("ফিলিপীয়া 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ফিলি 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (rah)", () => {
		const samples = [
			"ফিলিপীয়া 1:1",
			"ফিলি 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (rah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (rah)", () => {
		assert.equal(p.parse("১ থিষলনীকীয়া 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("১ থিষ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("১. থিষলনীকীয়া 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("১. থিষ 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (rah)", () => {
		const samples = [
			"১ থিষলনীকীয়া 1:1",
			"১ থিষ 1:1",
			"১. থিষলনীকীয়া 1:1",
			"১. থিষ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (rah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (rah)", () => {
		assert.equal(p.parse("২ থিষলনীকীয়া 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("২ থিষ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("২. থিষলনীকীয়া 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("২. থিষ 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (rah)", () => {
		const samples = [
			"২ থিষলনীকীয়া 1:1",
			"২ থিষ 1:1",
			"২. থিষলনীকীয়া 1:1",
			"২. থিষ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (rah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (rah)", () => {
		assert.equal(p.parse("১ তীমথি 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("১ তীম 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("১. তীমথি 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("১. তীম 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (rah)", () => {
		const samples = [
			"১ তীমথি 1:1",
			"১ তীম 1:1",
			"১. তীমথি 1:1",
			"১. তীম 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (rah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (rah)", () => {
		assert.equal(p.parse("২ তীমথি 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("২ তীম 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("২. তীমথি 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("২. তীম 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (rah)", () => {
		const samples = [
			"২ তীমথি 1:1",
			"২ তীম 1:1",
			"২. তীমথি 1:1",
			"২. তীম 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (rah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (rah)", () => {
		assert.equal(p.parse("তীত 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (rah)", () => {
		const samples = [
			"তীত 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (rah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (rah)", () => {
		assert.equal(p.parse("ফিলীমন 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ফিলী 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (rah)", () => {
		const samples = [
			"ফিলীমন 1:1",
			"ফিলী 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (rah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (rah)", () => {
		assert.equal(p.parse("ইব্রী 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (rah)", () => {
		const samples = [
			"ইব্রী 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (rah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (rah)", () => {
		assert.equal(p.parse("যাকোব 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("যাকো 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (rah)", () => {
		const samples = [
			"যাকোব 1:1",
			"যাকো 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (rah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (rah)", () => {
		assert.equal(p.parse("১ পিতৰ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("১ পি 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("১. পিতৰ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("১. পি 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (rah)", () => {
		const samples = [
			"১ পিতৰ 1:1",
			"১ পি 1:1",
			"১. পিতৰ 1:1",
			"১. পি 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (rah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (rah)", () => {
		assert.equal(p.parse("২ পিতৰ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("২ পি 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("২. পিতৰ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("২. পি 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (rah)", () => {
		const samples = [
			"২ পিতৰ 1:1",
			"২ পি 1:1",
			"২. পিতৰ 1:1",
			"২. পি 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (rah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (rah)", () => {
		assert.equal(p.parse("যিহুদা 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("যিহু 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (rah)", () => {
		const samples = [
			"যিহুদা 1:1",
			"যিহু 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (rah)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (rah)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("১ যোহন - ৩ যোহন").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("১ যোহন – ৩ যোহন").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("১ যোহন — ৩ যোহন").osis(), "1John.1-3John.1");
	});
});
