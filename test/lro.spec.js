import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/lro.js";

describe("Localized book Rev (lro)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (lro)", () => {
		assert.equal(p.parse("ꞌTäälü 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (lro)", () => {
		const samples = [
			"ꞌTäälü 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (lro)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (lro)", () => {
		assert.equal(p.parse("1 Yuwana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yuwana 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (lro)", () => {
		const samples = [
			"1 Yuwana 1:1",
			"1. Yuwana 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (lro)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (lro)", () => {
		assert.equal(p.parse("Yuwana 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (lro)", () => {
		const samples = [
			"Yuwana 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (lro)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (lro)", () => {
		assert.equal(p.parse("Yiiru 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (lro)", () => {
		const samples = [
			"Yiiru 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (lro)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (lro)", () => {
		assert.equal(p.parse("2 Küründüj 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (lro)", () => {
		const samples = [
			"2 Küründüj 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (lro)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (lro)", () => {
		assert.equal(p.parse("Külüjï 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (lro)", () => {
		const samples = [
			"Külüjï 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (lro)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (lro)", () => {
		assert.equal(p.parse("Galatiya 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (lro)", () => {
		const samples = [
			"Galatiya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (lro)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (lro)", () => {
		assert.equal(p.parse("Abijuj 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (lro)", () => {
		const samples = [
			"Abijuj 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (lro)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (lro)", () => {
		assert.equal(p.parse("Bïlïpï 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (lro)", () => {
		const samples = [
			"Bïlïpï 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (lro)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (lro)", () => {
		assert.equal(p.parse("1 Täjlänükï 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Täjlänükï 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (lro)", () => {
		const samples = [
			"1 Täjlänükï 1:1",
			"1. Täjlänükï 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (lro)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (lro)", () => {
		assert.equal(p.parse("Bïlïmün 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (lro)", () => {
		const samples = [
			"Bïlïmün 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (lro)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (lro)", () => {
		assert.equal(p.parse("Ngwïbrü 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (lro)", () => {
		const samples = [
			"Ngwïbrü 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (lro)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (lro)", () => {
		assert.equal(p.parse("Yagub 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (lro)", () => {
		const samples = [
			"Yagub 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (lro)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (lro)", () => {
		assert.equal(p.parse("1 Butruj 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Butruj 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (lro)", () => {
		const samples = [
			"1 Butruj 1:1",
			"1. Butruj 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (lro)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (lro)", () => {
		assert.equal(p.parse("Yäwüdä 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (lro)", () => {
		const samples = [
			"Yäwüdä 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
