import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/tsg.js";

describe("Localized book Rev (tsg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (tsg)", () => {
		assert.equal(p.parse("Pagpanyataꞌ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Pag. 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (tsg)", () => {
		const samples = [
			"Pagpanyataꞌ 1:1",
			"Pag. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (tsg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (tsg)", () => {
		assert.equal(p.parse("Matiyu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat. 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (tsg)", () => {
		const samples = [
			"Matiyu 1:1",
			"Mat. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (tsg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (tsg)", () => {
		assert.equal(p.parse("Markus 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mk. 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (tsg)", () => {
		const samples = [
			"Markus 1:1",
			"Mk. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (tsg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (tsg)", () => {
		assert.equal(p.parse("Lukas 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lk. 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (tsg)", () => {
		const samples = [
			"Lukas 1:1",
			"Lk. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (tsg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (tsg)", () => {
		assert.equal(p.parse("1 Yahiya 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yah. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yahiya 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yah. 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (tsg)", () => {
		const samples = [
			"1 Yahiya 1:1",
			"1 Yah. 1:1",
			"1. Yahiya 1:1",
			"1. Yah. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (tsg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (tsg)", () => {
		assert.equal(p.parse("2 Yahiya 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yah. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yahiya 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yah. 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (tsg)", () => {
		const samples = [
			"2 Yahiya 1:1",
			"2 Yah. 1:1",
			"2. Yahiya 1:1",
			"2. Yah. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (tsg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (tsg)", () => {
		assert.equal(p.parse("3 Yahiya 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yah. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yahiya 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yah. 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (tsg)", () => {
		const samples = [
			"3 Yahiya 1:1",
			"3 Yah. 1:1",
			"3. Yahiya 1:1",
			"3. Yah. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (tsg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (tsg)", () => {
		assert.equal(p.parse("Yahiya 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yh. 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (tsg)", () => {
		const samples = [
			"Yahiya 1:1",
			"Yh. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (tsg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (tsg)", () => {
		assert.equal(p.parse("Kiyawakilan 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Kiy. 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (tsg)", () => {
		const samples = [
			"Kiyawakilan 1:1",
			"Kiy. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (tsg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (tsg)", () => {
		assert.equal(p.parse("Rūm 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (tsg)", () => {
		const samples = [
			"Rūm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (tsg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (tsg)", () => {
		assert.equal(p.parse("1 Kurintu 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kur. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kurintu 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kur. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (tsg)", () => {
		const samples = [
			"1 Kurintu 1:1",
			"1 Kur. 1:1",
			"1. Kurintu 1:1",
			"1. Kur. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (tsg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (tsg)", () => {
		assert.equal(p.parse("2 Kurintu 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kur. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kurintu 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kur. 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (tsg)", () => {
		const samples = [
			"2 Kurintu 1:1",
			"2 Kur. 1:1",
			"2. Kurintu 1:1",
			"2. Kur. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (tsg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (tsg)", () => {
		assert.equal(p.parse("Kulussa 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kul. 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (tsg)", () => {
		const samples = [
			"Kulussa 1:1",
			"Kul. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (tsg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (tsg)", () => {
		assert.equal(p.parse("Galatiya 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal. 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (tsg)", () => {
		const samples = [
			"Galatiya 1:1",
			"Gal. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (tsg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (tsg)", () => {
		assert.equal(p.parse("Ipisus 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ipi. 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (tsg)", () => {
		const samples = [
			"Ipisus 1:1",
			"Ipi. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (tsg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (tsg)", () => {
		assert.equal(p.parse("Pilipi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Pil. 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (tsg)", () => {
		const samples = [
			"Pilipi 1:1",
			"Pil. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (tsg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (tsg)", () => {
		assert.equal(p.parse("1 Tisalunika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tis 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tisalunika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tis 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (tsg)", () => {
		const samples = [
			"1 Tisalunika 1:1",
			"1 Tis 1:1",
			"1. Tisalunika 1:1",
			"1. Tis 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (tsg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (tsg)", () => {
		assert.equal(p.parse("2 Tisalunika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tis. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tisalunika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tis. 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (tsg)", () => {
		const samples = [
			"2 Tisalunika 1:1",
			"2 Tis. 1:1",
			"2. Tisalunika 1:1",
			"2. Tis. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (tsg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (tsg)", () => {
		assert.equal(p.parse("1 Timuti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timuti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim. 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (tsg)", () => {
		const samples = [
			"1 Timuti 1:1",
			"1 Tim. 1:1",
			"1. Timuti 1:1",
			"1. Tim. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (tsg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (tsg)", () => {
		assert.equal(p.parse("2 Timuti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timuti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (tsg)", () => {
		const samples = [
			"2 Timuti 1:1",
			"2 Tim 1:1",
			"2. Timuti 1:1",
			"2. Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (tsg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (tsg)", () => {
		assert.equal(p.parse("Titus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit. 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (tsg)", () => {
		const samples = [
			"Titus 1:1",
			"Tit. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (tsg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (tsg)", () => {
		assert.equal(p.parse("Pilimun 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Plm. 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (tsg)", () => {
		const samples = [
			"Pilimun 1:1",
			"Plm. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (tsg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (tsg)", () => {
		assert.equal(p.parse("Hibrani 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hib. 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (tsg)", () => {
		const samples = [
			"Hibrani 1:1",
			"Hib. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (tsg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (tsg)", () => {
		assert.equal(p.parse("Yaꞌkub 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Ykb. 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (tsg)", () => {
		const samples = [
			"Yaꞌkub 1:1",
			"Ykb. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (tsg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (tsg)", () => {
		assert.equal(p.parse("1 Pitrus 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pit. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pitrus 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pit. 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (tsg)", () => {
		const samples = [
			"1 Pitrus 1:1",
			"1 Pit. 1:1",
			"1. Pitrus 1:1",
			"1. Pit. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (tsg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (tsg)", () => {
		assert.equal(p.parse("2 Pitrus 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pit. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pitrus 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pit. 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (tsg)", () => {
		const samples = [
			"2 Pitrus 1:1",
			"2 Pit. 1:1",
			"2. Pitrus 1:1",
			"2. Pit. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (tsg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (tsg)", () => {
		assert.equal(p.parse("Jahud 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jah. 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (tsg)", () => {
		const samples = [
			"Jahud 1:1",
			"Jah. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (tsg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (tsg)", () => {
		assert.equal(p.parse("Titus 1:1 - 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Titus 1:1 – 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Titus 1:1 — 2").osis(), "Titus.1.1-Titus.1.2");
	});
});
describe("Parser helper should handle chapters (tsg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (tsg)", () => {
		assert.equal(p.parse("Titus 1:1, chapter 2").osis(), "Titus.1.1,Titus.2");
	});
});
describe("Parser helper should handle book ranges (tsg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (tsg)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yahiya - 3 Yahiya").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yahiya – 3 Yahiya").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yahiya — 3 Yahiya").osis(), "1John.1-3John.1");
	});
});
