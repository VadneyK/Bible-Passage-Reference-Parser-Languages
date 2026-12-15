import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/aii.js";

describe("Localized book Rev (aii)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (aii)", () => {
		assert.equal(p.parse("ܓܠܝܢܐ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (aii)", () => {
		const samples = [
			"ܓܠܝܢܐ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (aii)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (aii)", () => {
		assert.equal(p.parse("ܡܙܡܘܪ̈ܐ 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("ܡܙܡܘܪܐ 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (aii)", () => {
		const samples = [
			"ܡܙܡܘܪ̈ܐ 1:1",
			"ܡܙܡܘܪܐ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (aii)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (aii)", () => {
		assert.equal(p.parse("ܡܬ‌ܝ 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (aii)", () => {
		const samples = [
			"ܡܬ‌ܝ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (aii)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (aii)", () => {
		assert.equal(p.parse("ܡܪܩܘܣ 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (aii)", () => {
		const samples = [
			"ܡܪܩܘܣ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (aii)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (aii)", () => {
		assert.equal(p.parse("ܠܘܩܐ 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (aii)", () => {
		const samples = [
			"ܠܘܩܐ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (aii)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (aii)", () => {
		assert.equal(p.parse("ܐ ܝܘܚܢܢ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("ܐ. ܝܘܚܢܢ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (aii)", () => {
		const samples = [
			"ܐ ܝܘܚܢܢ 1:1",
			"ܐ. ܝܘܚܢܢ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (aii)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (aii)", () => {
		assert.equal(p.parse("ܒ ܝܘܚܢܢ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("ܒ. ܝܘܚܢܢ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (aii)", () => {
		const samples = [
			"ܒ ܝܘܚܢܢ 1:1",
			"ܒ. ܝܘܚܢܢ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (aii)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (aii)", () => {
		assert.equal(p.parse("ܓ ܝܘܚܢܢ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("ܓ. ܝܘܚܢܢ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (aii)", () => {
		const samples = [
			"ܓ ܝܘܚܢܢ 1:1",
			"ܓ. ܝܘܚܢܢ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (aii)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (aii)", () => {
		assert.equal(p.parse("ܝܘܚܢܢ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (aii)", () => {
		const samples = [
			"ܝܘܚܢܢ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (aii)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (aii)", () => {
		assert.equal(p.parse("ܣܘܥܪ̈ܢܐ ܕܫܠܝܚ̈ܐ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (aii)", () => {
		const samples = [
			"ܣܘܥܪ̈ܢܐ ܕܫܠܝܚ̈ܐ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (aii)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (aii)", () => {
		assert.equal(p.parse("ܪ̈ܗܘܡܝܐ 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (aii)", () => {
		const samples = [
			"ܪ̈ܗܘܡܝܐ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (aii)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (aii)", () => {
		assert.equal(p.parse("ܐ ܩܘܪ̈ܢܬܝܐ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("ܐ. ܩܘܪ̈ܢܬܝܐ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (aii)", () => {
		const samples = [
			"ܐ ܩܘܪ̈ܢܬܝܐ 1:1",
			"ܐ. ܩܘܪ̈ܢܬܝܐ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (aii)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (aii)", () => {
		assert.equal(p.parse("ܒ ܩܘܪ̈ܢܬܝܐ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("ܒ. ܩܘܪ̈ܢܬܝܐ 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (aii)", () => {
		const samples = [
			"ܒ ܩܘܪ̈ܢܬܝܐ 1:1",
			"ܒ. ܩܘܪ̈ܢܬܝܐ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (aii)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (aii)", () => {
		assert.equal(p.parse("ܩܘܠܣܝ̈ܐ 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (aii)", () => {
		const samples = [
			"ܩܘܠܣܝ̈ܐ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (aii)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (aii)", () => {
		assert.equal(p.parse("ܓܠܛܝ̈ܐ 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (aii)", () => {
		const samples = [
			"ܓܠܛܝ̈ܐ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (aii)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (aii)", () => {
		assert.equal(p.parse("ܐܦܣܝ̈ܐ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (aii)", () => {
		const samples = [
			"ܐܦܣܝ̈ܐ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (aii)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (aii)", () => {
		assert.equal(p.parse("ܦܝܠܝܦܣܝ̈ܐ 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (aii)", () => {
		const samples = [
			"ܦܝܠܝܦܣܝ̈ܐ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (aii)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (aii)", () => {
		assert.equal(p.parse("ܐ ܬܣܠܘܢܝܩܝ̈ܐ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("ܐ. ܬܣܠܘܢܝܩܝ̈ܐ 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (aii)", () => {
		const samples = [
			"ܐ ܬܣܠܘܢܝܩܝ̈ܐ 1:1",
			"ܐ. ܬܣܠܘܢܝܩܝ̈ܐ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (aii)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (aii)", () => {
		assert.equal(p.parse("ܒ ܬܣܠܘܢܝܩܝ̈ܐ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("ܒ. ܬܣܠܘܢܝܩܝ̈ܐ 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (aii)", () => {
		const samples = [
			"ܒ ܬܣܠܘܢܝܩܝ̈ܐ 1:1",
			"ܒ. ܬܣܠܘܢܝܩܝ̈ܐ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (aii)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (aii)", () => {
		assert.equal(p.parse("ܐ ܛܝܡܬܐܘܣ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("ܐ. ܛܝܡܬܐܘܣ 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (aii)", () => {
		const samples = [
			"ܐ ܛܝܡܬܐܘܣ 1:1",
			"ܐ. ܛܝܡܬܐܘܣ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (aii)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (aii)", () => {
		assert.equal(p.parse("ܒ ܛܝܡܬܐܘܣ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("ܒ. ܛܝܡܬܐܘܣ 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (aii)", () => {
		const samples = [
			"ܒ ܛܝܡܬܐܘܣ 1:1",
			"ܒ. ܛܝܡܬܐܘܣ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (aii)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (aii)", () => {
		assert.equal(p.parse("ܛܛܘܣ 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (aii)", () => {
		const samples = [
			"ܛܛܘܣ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (aii)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (aii)", () => {
		assert.equal(p.parse("ܦܝܠܡܘܢ 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (aii)", () => {
		const samples = [
			"ܦܝܠܡܘܢ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (aii)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (aii)", () => {
		assert.equal(p.parse("ܥܒ݂ܪ̈ܝܐ 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (aii)", () => {
		const samples = [
			"ܥܒ݂ܪ̈ܝܐ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (aii)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (aii)", () => {
		assert.equal(p.parse("ܝܥܩܘܒ݂ 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (aii)", () => {
		const samples = [
			"ܝܥܩܘܒ݂ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (aii)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (aii)", () => {
		assert.equal(p.parse("ܐ ܦܛܪܘܣ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("ܐ. ܦܛܪܘܣ 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (aii)", () => {
		const samples = [
			"ܐ ܦܛܪܘܣ 1:1",
			"ܐ. ܦܛܪܘܣ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (aii)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (aii)", () => {
		assert.equal(p.parse("ܒ ܦܛܪܘܣ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("ܒ. ܦܛܪܘܣ 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (aii)", () => {
		const samples = [
			"ܒ ܦܛܪܘܣ 1:1",
			"ܒ. ܦܛܪܘܣ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (aii)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (aii)", () => {
		assert.equal(p.parse("ܝܗܘܕܐ 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (aii)", () => {
		const samples = [
			"ܝܗܘܕܐ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (aii)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (aii)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("ܐ ܝܘܚܢܢ - ܓ ܝܘܚܢܢ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("ܐ ܝܘܚܢܢ – ܓ ܝܘܚܢܢ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("ܐ ܝܘܚܢܢ — ܓ ܝܘܚܢܢ").osis(), "1John.1-3John.1");
	});
});
