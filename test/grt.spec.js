import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/grt.js";

describe("Localized book Rev (grt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (grt)", () => {
		assert.equal(p.parse("ফারাকগিবা খাৎথা 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("ফারাকা 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (grt)", () => {
		const samples = [
			"ফারাকগিবা খাৎথা 1:1",
			"ফারাকা 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (grt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (grt)", () => {
		assert.equal(p.parse("মথি 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (grt)", () => {
		const samples = [
			"মথি 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (grt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (grt)", () => {
		assert.equal(p.parse("মার্ক 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (grt)", () => {
		const samples = [
			"মার্ক 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (grt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (grt)", () => {
		assert.equal(p.parse("লূক 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (grt)", () => {
		const samples = [
			"লূক 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (grt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (grt)", () => {
		assert.equal(p.parse("1 যোহন 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 যোহ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. যোহন 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. যোহ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (grt)", () => {
		const samples = [
			"1 যোহন 1:1",
			"1 যোহ 1:1",
			"1. যোহন 1:1",
			"1. যোহ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (grt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (grt)", () => {
		assert.equal(p.parse("2 যোহন 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 যোহ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. যোহন 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. যোহ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (grt)", () => {
		const samples = [
			"2 যোহন 1:1",
			"2 যোহ 1:1",
			"2. যোহন 1:1",
			"2. যোহ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (grt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (grt)", () => {
		assert.equal(p.parse("3 যোহন 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 যোহ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. যোহন 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. যোহ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (grt)", () => {
		const samples = [
			"3 যোহন 1:1",
			"3 যোহ 1:1",
			"3. যোহন 1:1",
			"3. যোহ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (grt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (grt)", () => {
		assert.equal(p.parse("যোহননা 1:1").osis(), "John.1.1");
		assert.equal(p.parse("যোহন 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (grt)", () => {
		const samples = [
			"যোহননা 1:1",
			"যোহন 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (grt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (grt)", () => {
		assert.equal(p.parse("ওয়াত্তেতারাংনা 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("ওয়াত্তেতা 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (grt)", () => {
		const samples = [
			"ওয়াত্তেতারাংনা 1:1",
			"ওয়াত্তেতা 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (grt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (grt)", () => {
		assert.equal(p.parse("রোমানরাংনা 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("রোম 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (grt)", () => {
		const samples = [
			"রোমানরাংনা 1:1",
			"রোম 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (grt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (grt)", () => {
		assert.equal(p.parse("1 করিন্থী 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. করিন্থী 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1ম করিন্থীয়রাংনা 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (grt)", () => {
		const samples = [
			"1 করিন্থী 1:1",
			"1. করিন্থী 1:1",
			"1ম করিন্থীয়রাংনা 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (grt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (grt)", () => {
		assert.equal(p.parse("2 করিন্থী 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. করিন্থী 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2য় করিন্থীয়রাংনা 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (grt)", () => {
		const samples = [
			"2 করিন্থী 1:1",
			"2. করিন্থী 1:1",
			"2য় করিন্থীয়রাংনা 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (grt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (grt)", () => {
		assert.equal(p.parse("কলসীয়রাংনা 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("কলসী 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (grt)", () => {
		const samples = [
			"কলসীয়রাংনা 1:1",
			"কলসী 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (grt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (grt)", () => {
		assert.equal(p.parse("গালাতীয়রাংনা 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("গালা 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (grt)", () => {
		const samples = [
			"গালাতীয়রাংনা 1:1",
			"গালা 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (grt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (grt)", () => {
		assert.equal(p.parse("ইফিষীয়রাংনা 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ইফি 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (grt)", () => {
		const samples = [
			"ইফিষীয়রাংনা 1:1",
			"ইফি 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (grt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (grt)", () => {
		assert.equal(p.parse("ফিলিপীয়রাংনা 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ফিলি 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (grt)", () => {
		const samples = [
			"ফিলিপীয়রাংনা 1:1",
			"ফিলি 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (grt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (grt)", () => {
		assert.equal(p.parse("1 থিষলনীকী 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 থিষলনী 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. থিষলনীকী 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. থিষলনী 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (grt)", () => {
		const samples = [
			"1 থিষলনীকী 1:1",
			"1 থিষলনী 1:1",
			"1. থিষলনীকী 1:1",
			"1. থিষলনী 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (grt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (grt)", () => {
		assert.equal(p.parse("2 থিষলনীকীয়রাংনা 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 থিষলনী 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. থিষলনীকীয়রাংনা 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. থিষলনী 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (grt)", () => {
		const samples = [
			"2 থিষলনীকীয়রাংনা 1:1",
			"2 থিষলনী 1:1",
			"2. থিষলনীকীয়রাংনা 1:1",
			"2. থিষলনী 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (grt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (grt)", () => {
		assert.equal(p.parse("1 তীমথিয় 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 তীম 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. তীমথিয় 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. তীম 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (grt)", () => {
		const samples = [
			"1 তীমথিয় 1:1",
			"1 তীম 1:1",
			"1. তীমথিয় 1:1",
			"1. তীম 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (grt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (grt)", () => {
		assert.equal(p.parse("2 তীমথিয় 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 তীম 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. তীমথিয় 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. তীম 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (grt)", () => {
		const samples = [
			"2 তীমথিয় 1:1",
			"2 তীম 1:1",
			"2. তীমথিয় 1:1",
			"2. তীম 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (grt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (grt)", () => {
		assert.equal(p.parse("তীতনা 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("তীত 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (grt)", () => {
		const samples = [
			"তীতনা 1:1",
			"তীত 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (grt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (grt)", () => {
		assert.equal(p.parse("ফিলীমনা 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ফিলী 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (grt)", () => {
		const samples = [
			"ফিলীমনা 1:1",
			"ফিলী 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (grt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (grt)", () => {
		assert.equal(p.parse("ইব্রীয়রাংনা 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ইব্রী 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (grt)", () => {
		const samples = [
			"ইব্রীয়রাংনা 1:1",
			"ইব্রী 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (grt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (grt)", () => {
		assert.equal(p.parse("যাকোব 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (grt)", () => {
		const samples = [
			"যাকোব 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (grt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (grt)", () => {
		assert.equal(p.parse("২ পিতর 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 পিতর 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. পিতর 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (grt)", () => {
		const samples = [
			"২ পিতর 1:1",
			"2 পিতর 1:1",
			"2. পিতর 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (grt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (grt)", () => {
		assert.equal(p.parse("1 পিতর 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. পিতর 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("পিতর 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (grt)", () => {
		const samples = [
			"1 পিতর 1:1",
			"1. পিতর 1:1",
			"পিতর 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (grt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (grt)", () => {
		assert.equal(p.parse("যিহূদা 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("যিহূ 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (grt)", () => {
		const samples = [
			"যিহূদা 1:1",
			"যিহূ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (grt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (grt)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 যোহন - 3 যোহন").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 যোহন – 3 যোহন").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 যোহন — 3 যোহন").osis(), "1John.1-3John.1");
	});
});
