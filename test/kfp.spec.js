import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/kfp.js";

describe("Localized book Rev (kfp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (kfp)", () => {
		assert.equal(p.parse("उदुःतो कताकून 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("उदुःतो कता 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (kfp)", () => {
		const samples = [
			"उदुःतो कताकून 1:1",
			"उदुःतो कता 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (kfp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (kfp)", () => {
		assert.equal(p.parse("मती 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (kfp)", () => {
		const samples = [
			"मती 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (kfp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (kfp)", () => {
		assert.equal(p.parse("मरकूस 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("मर 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (kfp)", () => {
		const samples = [
			"मरकूस 1:1",
			"मर 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (kfp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (kfp)", () => {
		assert.equal(p.parse("लूका 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (kfp)", () => {
		const samples = [
			"लूका 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (kfp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (kfp)", () => {
		assert.equal(p.parse("1 एहुना 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 एहु 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. एहुना 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. एहु 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (kfp)", () => {
		const samples = [
			"1 एहुना 1:1",
			"1 एहु 1:1",
			"1. एहुना 1:1",
			"1. एहु 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (kfp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (kfp)", () => {
		assert.equal(p.parse("2 एहुना 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 एहु 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. एहुना 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. एहु 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (kfp)", () => {
		const samples = [
			"2 एहुना 1:1",
			"2 एहु 1:1",
			"2. एहुना 1:1",
			"2. एहु 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (kfp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (kfp)", () => {
		assert.equal(p.parse("3 एहुना 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 एहु 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. एहुना 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. एहु 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (kfp)", () => {
		const samples = [
			"3 एहुना 1:1",
			"3 एहु 1:1",
			"3. एहुना 1:1",
			"3. एहु 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (kfp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (kfp)", () => {
		assert.equal(p.parse("एहुना 1:1").osis(), "John.1.1");
		assert.equal(p.parse("एहु 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (kfp)", () => {
		const samples = [
			"एहुना 1:1",
			"एहु 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (kfp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (kfp)", () => {
		assert.equal(p.parse("मूक चेलाकू 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("मूक चेला 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (kfp)", () => {
		const samples = [
			"मूक चेलाकू 1:1",
			"मूक चेला 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (kfp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (kfp)", () => {
		assert.equal(p.parse("रूमी 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (kfp)", () => {
		const samples = [
			"रूमी 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (kfp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (kfp)", () => {
		assert.equal(p.parse("1 कुरिंती 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 कुरि 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. कुरिंती 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. कुरि 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (kfp)", () => {
		const samples = [
			"1 कुरिंती 1:1",
			"1 कुरि 1:1",
			"1. कुरिंती 1:1",
			"1. कुरि 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (kfp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (kfp)", () => {
		assert.equal(p.parse("2 कुरिंती 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 कुरि 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. कुरिंती 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. कुरि 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (kfp)", () => {
		const samples = [
			"2 कुरिंती 1:1",
			"2 कुरि 1:1",
			"2. कुरिंती 1:1",
			"2. कुरि 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (kfp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (kfp)", () => {
		assert.equal(p.parse("कुलूसी 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("कुलू 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (kfp)", () => {
		const samples = [
			"कुलूसी 1:1",
			"कुलू 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (kfp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (kfp)", () => {
		assert.equal(p.parse("गलातिया 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("गला 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (kfp)", () => {
		const samples = [
			"गलातिया 1:1",
			"गला 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (kfp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (kfp)", () => {
		assert.equal(p.parse("इपीसी 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("इपी 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (kfp)", () => {
		const samples = [
			"इपीसी 1:1",
			"इपी 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (kfp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (kfp)", () => {
		assert.equal(p.parse("पिलिपी 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("पिलि 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (kfp)", () => {
		const samples = [
			"पिलिपी 1:1",
			"पिलि 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (kfp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (kfp)", () => {
		assert.equal(p.parse("1 तिसलूनिका 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 तिस 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. तिसलूनिका 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. तिस 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (kfp)", () => {
		const samples = [
			"1 तिसलूनिका 1:1",
			"1 तिस 1:1",
			"1. तिसलूनिका 1:1",
			"1. तिस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (kfp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (kfp)", () => {
		assert.equal(p.parse("2 तिसलूनिका 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 तिस 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. तिसलूनिका 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. तिस 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (kfp)", () => {
		const samples = [
			"2 तिसलूनिका 1:1",
			"2 तिस 1:1",
			"2. तिसलूनिका 1:1",
			"2. तिस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (kfp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (kfp)", () => {
		assert.equal(p.parse("1 तिमुतियूस 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 तिमु 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. तिमुतियूस 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. तिमु 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (kfp)", () => {
		const samples = [
			"1 तिमुतियूस 1:1",
			"1 तिमु 1:1",
			"1. तिमुतियूस 1:1",
			"1. तिमु 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (kfp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (kfp)", () => {
		assert.equal(p.parse("2 तिमुतियूस 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 तिमु 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. तिमुतियूस 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. तिमु 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (kfp)", () => {
		const samples = [
			"2 तिमुतियूस 1:1",
			"2 तिमु 1:1",
			"2. तिमुतियूस 1:1",
			"2. तिमु 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (kfp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (kfp)", () => {
		assert.equal(p.parse("तितूस 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("तितू 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (kfp)", () => {
		const samples = [
			"तितूस 1:1",
			"तितू 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (kfp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (kfp)", () => {
		assert.equal(p.parse("पिलेमोन 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("पिले 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (kfp)", () => {
		const samples = [
			"पिलेमोन 1:1",
			"पिले 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (kfp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (kfp)", () => {
		assert.equal(p.parse("इबरानी 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("इब 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (kfp)", () => {
		const samples = [
			"इबरानी 1:1",
			"इब 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (kfp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (kfp)", () => {
		assert.equal(p.parse("एकूब 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("एकू 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (kfp)", () => {
		const samples = [
			"एकूब 1:1",
			"एकू 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (kfp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (kfp)", () => {
		assert.equal(p.parse("1 पतरस 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 पत 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. पतरस 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. पत 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (kfp)", () => {
		const samples = [
			"1 पतरस 1:1",
			"1 पत 1:1",
			"1. पतरस 1:1",
			"1. पत 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (kfp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (kfp)", () => {
		assert.equal(p.parse("2 पतरस 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 पत 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. पतरस 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. पत 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (kfp)", () => {
		const samples = [
			"2 पतरस 1:1",
			"2 पत 1:1",
			"2. पतरस 1:1",
			"2. पत 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (kfp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (kfp)", () => {
		assert.equal(p.parse("जूदा 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (kfp)", () => {
		const samples = [
			"जूदा 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (kfp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (kfp)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 एहुना - 3 एहुना").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 एहुना – 3 एहुना").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 एहुना — 3 एहुना").osis(), "1John.1-3John.1");
	});
});
