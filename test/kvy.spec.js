import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/kvy.js";

describe("Localized book Gen (kvy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (kvy)", () => {
		assert.equal(p.parse("ꤟꤢ꤭ꤔ-ꤋꤢꤨ꤭ꤋꤢ꤬ꤜꤢꤨ 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (kvy)", () => {
		const samples = [
			"ꤟꤢ꤭ꤔ-ꤋꤢꤨ꤭ꤋꤢ꤬ꤜꤢꤨ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (kvy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (kvy)", () => {
		assert.equal(p.parse("ꤜꤢ꤬ꤘꤣꤧꤜꤟꤢꤦ꤬ꤓꤢ꤭ꤔ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (kvy)", () => {
		const samples = [
			"ꤜꤢ꤬ꤘꤣꤧꤜꤟꤢꤦ꤬ꤓꤢ꤭ꤔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (kvy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (kvy)", () => {
		assert.equal(p.parse("ꤓꤣꤪ꤭ꤏꤢꤓꤢ꤭ꤔ 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (kvy)", () => {
		const samples = [
			"ꤓꤣꤪ꤭ꤏꤢꤓꤢ꤭ꤔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (kvy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (kvy)", () => {
		assert.equal(p.parse("ꤗꤢꤒꤢꤧ꤭ 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (kvy)", () => {
		const samples = [
			"ꤗꤢꤒꤢꤧ꤭ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (kvy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (kvy)", () => {
		assert.equal(p.parse("ꤗꤢ꤬ꤊꤢꤨ 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (kvy)", () => {
		const samples = [
			"ꤗꤢ꤬ꤊꤢꤨ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (kvy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (kvy)", () => {
		assert.equal(p.parse("ꤜꤢꤨꤊꤢ꤬ 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (kvy)", () => {
		const samples = [
			"ꤜꤢꤨꤊꤢ꤬ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (kvy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (kvy)", () => {
		assert.equal(p.parse("ꤛꤥ꤭ꤟꤢ꤬ ꤢ꤬ꤚꤣꤧ꤬ꤜꤢꤦ ꤒꤢ꤬ꤢꤨ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (kvy)", () => {
		const samples = [
			"ꤛꤥ꤭ꤟꤢ꤬ ꤢ꤬ꤚꤣꤧ꤬ꤜꤢꤦ ꤒꤢ꤬ꤢꤨ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (kvy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (kvy)", () => {
		assert.equal(p.parse("ꤛꤥ꤭ꤟꤢ꤬ ꤔꤤ꤬ꤢꤨꤙꤝꤣꤩ ꤔꤢꤦ꤬ ꤒꤢ꤬ꤢꤨ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (kvy)", () => {
		const samples = [
			"ꤛꤥ꤭ꤟꤢ꤬ ꤔꤤ꤬ꤢꤨꤙꤝꤣꤩ ꤔꤢꤦ꤬ ꤒꤢ꤬ꤢꤨ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (kvy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (kvy)", () => {
		assert.equal(p.parse("ꤛꤥ꤭ꤟꤢ꤬ ꤞꤢꤨꤢꤨꤙꤝꤣꤩ ꤔꤢꤦ꤬ ꤒꤢ꤬ꤢꤨ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (kvy)", () => {
		const samples = [
			"ꤛꤥ꤭ꤟꤢ꤬ ꤞꤢꤨꤢꤨꤙꤝꤣꤩ ꤔꤢꤦ꤬ ꤒꤢ꤬ꤢꤨ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (kvy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (kvy)", () => {
		assert.equal(p.parse("ꤛꤥ꤭ꤟꤢ꤬ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (kvy)", () => {
		const samples = [
			"ꤛꤥ꤭ꤟꤢ꤬ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (kvy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (kvy)", () => {
		assert.equal(p.parse("ꤖꤟꤚꤢ꤬ꤘꤣꤨꤒꤢ꤬ꤔꤣꤧꤖꤢꤨ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (kvy)", () => {
		const samples = [
			"ꤖꤟꤚꤢ꤬ꤘꤣꤨꤒꤢ꤬ꤔꤣꤧꤖꤢꤨ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (kvy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (kvy)", () => {
		assert.equal(p.parse("ꤚꤟꤥꤗꤢꤩ꤬ 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (kvy)", () => {
		const samples = [
			"ꤚꤟꤥꤗꤢꤩ꤬ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (kvy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (kvy)", () => {
		assert.equal(p.parse("ꤊꤢ꤬ꤚꤤ꤬ꤒꤢꤨ꤬ ꤢ꤬ꤚꤣꤧ꤬ꤜꤢꤦ ꤒꤢ꤬ꤢꤨ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (kvy)", () => {
		const samples = [
			"ꤊꤢ꤬ꤚꤤ꤬ꤒꤢꤨ꤬ ꤢ꤬ꤚꤣꤧ꤬ꤜꤢꤦ ꤒꤢ꤬ꤢꤨ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (kvy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (kvy)", () => {
		assert.equal(p.parse("ꤊꤢ꤬ꤚꤤ꤬ꤒꤢꤨ꤬ ꤔꤤ꤬ꤢꤨꤙꤝꤣꤩ ꤔꤢꤦ꤬ ꤒꤢ꤬ꤢꤨ 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (kvy)", () => {
		const samples = [
			"ꤊꤢ꤬ꤚꤤ꤬ꤒꤢꤨ꤬ ꤔꤤ꤬ꤢꤨꤙꤝꤣꤩ ꤔꤢꤦ꤬ ꤒꤢ꤬ꤢꤨ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (kvy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (kvy)", () => {
		assert.equal(p.parse("ꤊꤢ꤬ꤜꤢꤪ꤬ꤐꤢꤧ 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (kvy)", () => {
		const samples = [
			"ꤊꤢ꤬ꤜꤢꤪ꤬ꤐꤢꤧ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (kvy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (kvy)", () => {
		assert.equal(p.parse("ꤊꤢ꤬ꤜꤢ꤬ꤒꤤ 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (kvy)", () => {
		const samples = [
			"ꤊꤢ꤬ꤜꤢ꤬ꤒꤤ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (kvy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (kvy)", () => {
		assert.equal(p.parse("ꤢꤩꤖꤢꤩꤐꤢꤨ꤬ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (kvy)", () => {
		const samples = [
			"ꤢꤩꤖꤢꤩꤐꤢꤨ꤬ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (kvy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (kvy)", () => {
		assert.equal(p.parse("ꤖꤤꤜꤤ꤬ꤕꤤ꤬ 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (kvy)", () => {
		const samples = [
			"ꤖꤤꤜꤤ꤬ꤕꤤ꤬ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (kvy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (kvy)", () => {
		assert.equal(p.parse("ꤞꤢꤩ꤬ꤐꤢ꤬ꤜꤢ꤬ꤔꤤ ꤢ꤬ꤚꤣꤧ꤬ꤜꤢꤦ ꤒꤢ꤬ꤢꤨ 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (kvy)", () => {
		const samples = [
			"ꤞꤢꤩ꤬ꤐꤢ꤬ꤜꤢ꤬ꤔꤤ ꤢ꤬ꤚꤣꤧ꤬ꤜꤢꤦ ꤒꤢ꤬ꤢꤨ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (kvy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (kvy)", () => {
		assert.equal(p.parse("ꤞꤢꤩ꤬ꤐꤢ꤬ꤜꤢ꤬ꤔꤤ ꤔꤤ꤬ꤢꤨꤙꤝꤣꤩ ꤔꤢꤦ꤬ ꤒꤢ꤬ꤢꤨ 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (kvy)", () => {
		const samples = [
			"ꤞꤢꤩ꤬ꤐꤢ꤬ꤜꤢ꤬ꤔꤤ ꤔꤤ꤬ꤢꤨꤙꤝꤣꤩ ꤔꤢꤦ꤬ ꤒꤢ꤬ꤢꤨ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (kvy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (kvy)", () => {
		assert.equal(p.parse("ꤒꤤ꤬ꤗꤢ꤬ꤒꤢꤩ꤬ ꤢ꤬ꤚꤣꤧ꤬ꤜꤢꤦ ꤒꤢ꤬ꤢꤨ 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (kvy)", () => {
		const samples = [
			"ꤒꤤ꤬ꤗꤢ꤬ꤒꤢꤩ꤬ ꤢ꤬ꤚꤣꤧ꤬ꤜꤢꤦ ꤒꤢ꤬ꤢꤨ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (kvy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (kvy)", () => {
		assert.equal(p.parse("ꤒꤤ꤬ꤗꤢ꤬ꤒꤢꤩ꤬ ꤔꤤ꤬ꤢꤨꤙꤝꤣꤩ ꤔꤢꤦ꤬ ꤒꤢ꤬ꤢꤨ 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (kvy)", () => {
		const samples = [
			"ꤒꤤ꤬ꤗꤢ꤬ꤒꤢꤩ꤬ ꤔꤤ꤬ꤢꤨꤙꤝꤣꤩ ꤔꤢꤦ꤬ ꤒꤢ꤬ꤢꤨ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (kvy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (kvy)", () => {
		assert.equal(p.parse("ꤒꤤꤒꤢꤨ 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (kvy)", () => {
		const samples = [
			"ꤒꤤꤒꤢꤨ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (kvy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (kvy)", () => {
		assert.equal(p.parse("ꤖꤤꤜꤢ꤬ꤗꤥ꤬ 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (kvy)", () => {
		const samples = [
			"ꤖꤤꤜꤢ꤬ꤗꤥ꤬ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (kvy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (kvy)", () => {
		assert.equal(p.parse("ꤟꤤꤙꤚꤢꤨ 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (kvy)", () => {
		const samples = [
			"ꤟꤤꤙꤚꤢꤨ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (kvy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (kvy)", () => {
		assert.equal(p.parse("ꤡꤛꤢꤩ꤭ꤗꤢ꤬ꤐꤣ꤬ 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (kvy)", () => {
		const samples = [
			"ꤡꤛꤢꤩ꤭ꤗꤢ꤬ꤐꤣ꤬ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (kvy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (kvy)", () => {
		assert.equal(p.parse("ꤕꤢꤩ꤬ꤒꤢ꤬ꤚꤢꤨ ꤢ꤬ꤚꤣꤧ꤬ꤜꤢꤦ ꤒꤢ꤬ꤢꤨ 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (kvy)", () => {
		const samples = [
			"ꤕꤢꤩ꤬ꤒꤢ꤬ꤚꤢꤨ ꤢ꤬ꤚꤣꤧ꤬ꤜꤢꤦ ꤒꤢ꤬ꤢꤨ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (kvy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (kvy)", () => {
		assert.equal(p.parse("ꤕꤢꤩ꤬ꤒꤢ꤬ꤚꤢꤨ ꤔꤤ꤬ꤢꤨꤙꤝꤣꤩ ꤔꤢꤦ꤬ ꤒꤢ꤬ꤢꤨ 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (kvy)", () => {
		const samples = [
			"ꤕꤢꤩ꤬ꤒꤢ꤬ꤚꤢꤨ ꤔꤤ꤬ꤢꤨꤙꤝꤣꤩ ꤔꤢꤦ꤬ ꤒꤢ꤬ꤢꤨ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (kvy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (kvy)", () => {
		assert.equal(p.parse("ꤛꤢꤨꤘꤢ꤬ 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (kvy)", () => {
		const samples = [
			"ꤛꤢꤨꤘꤢ꤬ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (kvy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (kvy)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("ꤛꤥ꤭ꤟꤢ꤬ ꤢ꤬ꤚꤣꤧ꤬ꤜꤢꤦ ꤒꤢ꤬ꤢꤨ - ꤛꤥ꤭ꤟꤢ꤬ ꤞꤢꤨꤢꤨꤙꤝꤣꤩ ꤔꤢꤦ꤬ ꤒꤢ꤬ꤢꤨ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("ꤛꤥ꤭ꤟꤢ꤬ ꤢ꤬ꤚꤣꤧ꤬ꤜꤢꤦ ꤒꤢ꤬ꤢꤨ – ꤛꤥ꤭ꤟꤢ꤬ ꤞꤢꤨꤢꤨꤙꤝꤣꤩ ꤔꤢꤦ꤬ ꤒꤢ꤬ꤢꤨ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("ꤛꤥ꤭ꤟꤢ꤬ ꤢ꤬ꤚꤣꤧ꤬ꤜꤢꤦ ꤒꤢ꤬ꤢꤨ — ꤛꤥ꤭ꤟꤢ꤬ ꤞꤢꤨꤢꤨꤙꤝꤣꤩ ꤔꤢꤦ꤬ ꤒꤢ꤬ꤢꤨ").osis(), "1John.1-3John.1");
	});
});
