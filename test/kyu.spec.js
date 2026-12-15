import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/kyu.js";

describe("Localized book Gen (kyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (kyu)", () => {
		assert.equal(p.parse("ꤟꤢꤩ꤬ꤋꤢꤨ꤬ꤓꤝꤟꤥ꤭ꤜꤢꤨ 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (kyu)", () => {
		const samples = [
			"ꤟꤢꤩ꤬ꤋꤢꤨ꤬ꤓꤝꤟꤥ꤭ꤜꤢꤨ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (kyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (kyu)", () => {
		assert.equal(p.parse("ꤓꤢꤩ꤬ꤡꤛꤣꤏꤤ꤬ꤕꤜꤢꤧ 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (kyu)", () => {
		const samples = [
			"ꤓꤢꤩ꤬ꤡꤛꤣꤏꤤ꤬ꤕꤜꤢꤧ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (kyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (kyu)", () => {
		assert.equal(p.parse("ꤡꤢꤪꤙꤢꤨ꤬ꤡꤢꤪꤙꤢꤧ꤭ 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (kyu)", () => {
		const samples = [
			"ꤡꤢꤪꤙꤢꤨ꤬ꤡꤢꤪꤙꤢꤧ꤭ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (kyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (kyu)", () => {
		assert.equal(p.parse("ꤜꤢꤩ꤭ꤗꤟꤤ꤬ꤊꤜꤢꤧ꤭ 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (kyu)", () => {
		const samples = [
			"ꤜꤢꤩ꤭ꤗꤟꤤ꤬ꤊꤜꤢꤧ꤭ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (kyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (kyu)", () => {
		assert.equal(p.parse("ꤒꤟꤢꤧ꤬ꤘꤛꤢꤩꤜꤟꤌꤣ꤭ꤓꤛꤢ꤬ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Tè̤dyéluô̌htya 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Tè̤d 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (kyu)", () => {
		const samples = [
			"ꤒꤟꤢꤧ꤬ꤘꤛꤢꤩꤜꤟꤌꤣ꤭ꤓꤛꤢ꤬ 1:1",
			"Tè̤dyéluô̌htya 1:1",
			"Tè̤d 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (kyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (kyu)", () => {
		assert.equal(p.parse("ꤘꤣ꤬ꤑꤢ꤭ 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (kyu)", () => {
		const samples = [
			"ꤘꤣ꤬ꤑꤢ꤭ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (kyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (kyu)", () => {
		assert.equal(p.parse("ꤛꤥ꤬ꤏꤛꤢꤨ 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (kyu)", () => {
		const samples = [
			"ꤛꤥ꤬ꤏꤛꤢꤨ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (kyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (kyu)", () => {
		assert.equal(p.parse("ꤕꤚꤟꤢꤧ꤬ꤡꤤ꤬ꤚꤛꤢ꤬ꤒꤟꤢꤧ꤬ 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (kyu)", () => {
		const samples = [
			"ꤕꤚꤟꤢꤧ꤬ꤡꤤ꤬ꤚꤛꤢ꤬ꤒꤟꤢꤧ꤬ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (kyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (kyu)", () => {
		assert.equal(p.parse("ꤚꤢꤨꤒꤢ 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (kyu)", () => {
		const samples = [
			"ꤚꤢꤨꤒꤢ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (kyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (kyu)", () => {
		assert.equal(p.parse("ꤏꤛꤢ꤬ꤗꤢꤨ꤬ꤢꤩꤜꤢ꤬ ꤢ꤬ꤚꤟꤢꤩꤜꤣ ꤒꤣ꤬ꤙꤢ꤬ 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (kyu)", () => {
		const samples = [
			"ꤏꤛꤢ꤬ꤗꤢꤨ꤬ꤢꤩꤜꤢ꤬ ꤢ꤬ꤚꤟꤢꤩꤜꤣ ꤒꤣ꤬ꤙꤢ꤬ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (kyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (kyu)", () => {
		assert.equal(p.parse("ꤏꤛꤢ꤬ꤗꤢꤨ꤬ꤢꤩꤜꤢ꤬ ꤔꤛꤢꤩ꤭ꤙꤢ꤬ ꤒꤣ꤬ꤙꤢ꤬ 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (kyu)", () => {
		const samples = [
			"ꤏꤛꤢ꤬ꤗꤢꤨ꤬ꤢꤩꤜꤢ꤬ ꤔꤛꤢꤩ꤭ꤙꤢ꤬ ꤒꤣ꤬ꤙꤢ꤬ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (kyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (kyu)", () => {
		assert.equal(p.parse("ꤋꤝꤤ ꤢ꤬ꤚꤟꤢꤩꤜꤣ ꤒꤣ꤬ꤙꤢ꤬ 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (kyu)", () => {
		const samples = [
			"ꤋꤝꤤ ꤢ꤬ꤚꤟꤢꤩꤜꤣ ꤒꤣ꤬ꤙꤢ꤬ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (kyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (kyu)", () => {
		assert.equal(p.parse("ꤢꤧ꤬ꤞꤢ꤬ꤒꤢ꤬ 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (kyu)", () => {
		const samples = [
			"ꤢꤧ꤬ꤞꤢ꤬ꤒꤢ꤬ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (kyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (kyu)", () => {
		assert.equal(p.parse("ꤓꤢꤨ꤬ꤞꤢꤧꤓꤛꤢ꤬ 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (kyu)", () => {
		const samples = [
			"ꤓꤢꤨ꤬ꤞꤢꤧꤓꤛꤢ꤬ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (kyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (kyu)", () => {
		assert.equal(p.parse("ꤕꤚꤟꤢꤧ꤬ꤞꤤꤖꤢꤧꤍꤟꤥ 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (kyu)", () => {
		const samples = [
			"ꤕꤚꤟꤢꤧ꤬ꤞꤤꤖꤢꤧꤍꤟꤥ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (kyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (kyu)", () => {
		assert.equal(p.parse("ꤡꤛꤥ꤬ꤔꤢ 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (kyu)", () => {
		const samples = [
			"ꤡꤛꤥ꤬ꤔꤢ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (kyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (kyu)", () => {
		assert.equal(p.parse("Matteo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("ꤗꤢꤞꤢꤧ 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (kyu)", () => {
		const samples = [
			"Matteo 1:1",
			"ꤗꤢꤞꤢꤧ 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (kyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (kyu)", () => {
		assert.equal(p.parse("ꤗꤢ꤬ꤊꤢꤨ 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Marko 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mar 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (kyu)", () => {
		const samples = [
			"ꤗꤢ꤬ꤊꤢꤨ 1:1",
			"Marko 1:1",
			"Mar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (kyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (kyu)", () => {
		assert.equal(p.parse("ꤜꤢꤨꤊꤢ꤬ 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (kyu)", () => {
		const samples = [
			"ꤜꤢꤨꤊꤢ꤬ 1:1",
			"Luka 1:1",
			"Luk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (kyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (kyu)", () => {
		assert.equal(p.parse("ꤛꤥ꤭ꤟꤢ꤬ ꤢ꤬ꤚꤟꤢꤩꤜꤣ ꤒꤣ꤬ꤙꤢ꤬ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Giovanni aré̤lố tôba 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1Gi 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (kyu)", () => {
		const samples = [
			"ꤛꤥ꤭ꤟꤢ꤬ ꤢ꤬ꤚꤟꤢꤩꤜꤣ ꤒꤣ꤬ꤙꤢ꤬ 1:1",
			"Giovanni aré̤lố tôba 1:1",
			"1Gi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (kyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (kyu)", () => {
		assert.equal(p.parse("ꤛꤥ꤭ꤟꤢ꤬ ꤔꤛꤢꤩ꤭ꤙꤢ꤬ ꤒꤣ꤬ꤙꤢ꤬ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Giovanni nyě̤ba tôba 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2Gi 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (kyu)", () => {
		const samples = [
			"ꤛꤥ꤭ꤟꤢ꤬ ꤔꤛꤢꤩ꤭ꤙꤢ꤬ ꤒꤣ꤬ꤙꤢ꤬ 1:1",
			"Giovanni nyě̤ba tôba 1:1",
			"2Gi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (kyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (kyu)", () => {
		assert.equal(p.parse("Giovanni thuô̌ba tôba 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("ꤛꤥ꤭ꤟꤢ꤬ ꤞꤌꤣ꤭ꤙꤢ꤬ ꤒꤣ꤬ꤙꤢ꤬ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Gi 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (kyu)", () => {
		const samples = [
			"Giovanni thuô̌ba tôba 1:1",
			"ꤛꤥ꤭ꤟꤢ꤬ ꤞꤌꤣ꤭ꤙꤢ꤬ ꤒꤣ꤬ꤙꤢ꤬ 1:1",
			"3Gi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (kyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (kyu)", () => {
		assert.equal(p.parse("Giovanni 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ꤛꤥ꤭ꤟꤢ꤬ 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Gio 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (kyu)", () => {
		const samples = [
			"Giovanni 1:1",
			"ꤛꤥ꤭ꤟꤢ꤬ 1:1",
			"Gio 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (kyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (kyu)", () => {
		assert.equal(p.parse("ꤕꤚꤟꤢꤧ꤬ꤘꤣ꤬ꤑꤢ꤭ꤖꤢꤨ ꤒꤢ꤬ꤟꤢꤩ꤬ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Prè̤dônyǎphú tahe 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Tah 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (kyu)", () => {
		const samples = [
			"ꤕꤚꤟꤢꤧ꤬ꤘꤣ꤬ꤑꤢ꤭ꤖꤢꤨ ꤒꤢ꤬ꤟꤢꤩ꤬ 1:1",
			"Prè̤dônyǎphú tahe 1:1",
			"Tah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (kyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (kyu)", () => {
		assert.equal(p.parse("ꤚꤟꤥꤗꤢꤩ꤬ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Roma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (kyu)", () => {
		const samples = [
			"ꤚꤟꤥꤗꤢꤩ꤬ 1:1",
			"Roma 1:1",
			"Rom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (kyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (kyu)", () => {
		assert.equal(p.parse("ꤊꤢ꤬ꤚꤤ꤬ꤞꤢꤨ꤬ ꤢ꤬ꤚꤟꤢꤩꤜꤣ ꤒꤣ꤬ꤙꤢ꤬ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Corinthia aré̤lố tôba 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Co 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (kyu)", () => {
		const samples = [
			"ꤊꤢ꤬ꤚꤤ꤬ꤞꤢꤨ꤬ ꤢ꤬ꤚꤟꤢꤩꤜꤣ ꤒꤣ꤬ꤙꤢ꤬ 1:1",
			"Corinthia aré̤lố tôba 1:1",
			"1Co 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (kyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (kyu)", () => {
		assert.equal(p.parse("ꤊꤢ꤬ꤚꤤ꤬ꤞꤢꤨ꤬ ꤔꤛꤢꤩ꤭ꤙꤢ꤬ ꤒꤣ꤬ꤙꤢ꤬ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Corinthia nyě̤ba tôba 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Co 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (kyu)", () => {
		const samples = [
			"ꤊꤢ꤬ꤚꤤ꤬ꤞꤢꤨ꤬ ꤔꤛꤢꤩ꤭ꤙꤢ꤬ ꤒꤣ꤬ꤙꤢ꤬ 1:1",
			"Corinthia nyě̤ba tôba 1:1",
			"2Co 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (kyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (kyu)", () => {
		assert.equal(p.parse("ꤊꤢ꤬ꤜꤢꤪ꤬ꤎꤢꤧ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Colossae 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Col 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (kyu)", () => {
		const samples = [
			"ꤊꤢ꤬ꤜꤢꤪ꤬ꤎꤢꤧ 1:1",
			"Colossae 1:1",
			"Col 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (kyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (kyu)", () => {
		assert.equal(p.parse("ꤊꤢ꤬ꤜꤢ꤬ꤒꤤ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Galasia 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (kyu)", () => {
		const samples = [
			"ꤊꤢ꤬ꤜꤢ꤬ꤒꤤ 1:1",
			"Galasia 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (kyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (kyu)", () => {
		assert.equal(p.parse("ꤢꤩꤖꤢꤩꤎꤢꤨ꤬ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Epheso 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Eph 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (kyu)", () => {
		const samples = [
			"ꤢꤩꤖꤢꤩꤎꤢꤨ꤬ 1:1",
			"Epheso 1:1",
			"Eph 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (kyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (kyu)", () => {
		assert.equal(p.parse("Philippi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ꤖꤤꤜꤤ꤬ꤕꤤ꤬ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Php 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (kyu)", () => {
		const samples = [
			"Philippi 1:1",
			"ꤖꤤꤜꤤ꤬ꤕꤤ꤬ 1:1",
			"Php 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (kyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (kyu)", () => {
		assert.equal(p.parse("ꤞꤢꤩ꤬ꤎꤢ꤬ꤜꤢ꤬ꤔꤤ ꤢ꤬ꤚꤟꤢꤩꤜꤣ ꤒꤣ꤬ꤙꤢ꤬ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Thessalonia aré̤lố tôba 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Th 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (kyu)", () => {
		const samples = [
			"ꤞꤢꤩ꤬ꤎꤢ꤬ꤜꤢ꤬ꤔꤤ ꤢ꤬ꤚꤟꤢꤩꤜꤣ ꤒꤣ꤬ꤙꤢ꤬ 1:1",
			"Thessalonia aré̤lố tôba 1:1",
			"1Th 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (kyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (kyu)", () => {
		assert.equal(p.parse("ꤞꤢꤩ꤬ꤎꤢ꤬ꤜꤢ꤬ꤔꤤ ꤔꤛꤢꤩ꤭ꤙꤢ꤬ ꤒꤣ꤬ꤙꤢ꤬ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Thessalonia nyě̤ba tôba 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Th 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (kyu)", () => {
		const samples = [
			"ꤞꤢꤩ꤬ꤎꤢ꤬ꤜꤢ꤬ꤔꤤ ꤔꤛꤢꤩ꤭ꤙꤢ꤬ ꤒꤣ꤬ꤙꤢ꤬ 1:1",
			"Thessalonia nyě̤ba tôba 1:1",
			"2Th 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (kyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (kyu)", () => {
		assert.equal(p.parse("ꤒꤤ꤬ꤗꤢ꤬ꤞꤢꤩ꤬ ꤢ꤬ꤚꤟꤢꤩꤜꤣ ꤒꤣ꤬ꤙꤢ꤬ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Timothy aré̤lố tôba 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Ti 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (kyu)", () => {
		const samples = [
			"ꤒꤤ꤬ꤗꤢ꤬ꤞꤢꤩ꤬ ꤢ꤬ꤚꤟꤢꤩꤜꤣ ꤒꤣ꤬ꤙꤢ꤬ 1:1",
			"Timothy aré̤lố tôba 1:1",
			"1Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (kyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (kyu)", () => {
		assert.equal(p.parse("ꤒꤤ꤬ꤗꤢ꤬ꤞꤢꤩ꤬ ꤔꤛꤢꤩ꤭ꤙꤢ꤬ ꤒꤣ꤬ꤙꤢ꤬ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Timothy nyě̤ba tôba 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Ti 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (kyu)", () => {
		const samples = [
			"ꤒꤤ꤬ꤗꤢ꤬ꤞꤢꤩ꤬ ꤔꤛꤢꤩ꤭ꤙꤢ꤬ ꤒꤣ꤬ꤙꤢ꤬ 1:1",
			"Timothy nyě̤ba tôba 1:1",
			"2Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (kyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (kyu)", () => {
		assert.equal(p.parse("ꤒꤤꤒꤢꤨ 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tito 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (kyu)", () => {
		const samples = [
			"ꤒꤤꤒꤢꤨ 1:1",
			"Tito 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (kyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (kyu)", () => {
		assert.equal(p.parse("Philomena 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ꤖꤤꤜꤢ꤬ꤗꤥ꤬ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Phm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (kyu)", () => {
		const samples = [
			"Philomena 1:1",
			"ꤖꤤꤜꤢ꤬ꤗꤥ꤬ 1:1",
			"Phm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (kyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (kyu)", () => {
		assert.equal(p.parse("Hebreo 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ꤟꤤꤙꤚꤢꤨ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (kyu)", () => {
		const samples = [
			"Hebreo 1:1",
			"ꤟꤤꤙꤚꤢꤨ 1:1",
			"Heb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (kyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (kyu)", () => {
		assert.equal(p.parse("ꤡꤛꤢꤩ꤭ꤗꤢ꤬ꤎꤣ꤬ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jakomo 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jak 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (kyu)", () => {
		const samples = [
			"ꤡꤛꤢꤩ꤭ꤗꤢ꤬ꤎꤣ꤬ 1:1",
			"Jakomo 1:1",
			"Jak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (kyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (kyu)", () => {
		assert.equal(p.parse("ꤕꤢꤩ꤬ꤒꤢ꤬ꤚꤢꤨ ꤢ꤬ꤚꤟꤢꤩꤜꤣ ꤒꤣ꤬ꤙꤢ꤬ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Petru aré̤lố tôba 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pe 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (kyu)", () => {
		const samples = [
			"ꤕꤢꤩ꤬ꤒꤢ꤬ꤚꤢꤨ ꤢ꤬ꤚꤟꤢꤩꤜꤣ ꤒꤣ꤬ꤙꤢ꤬ 1:1",
			"Petru aré̤lố tôba 1:1",
			"1Pe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (kyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (kyu)", () => {
		assert.equal(p.parse("ꤕꤢꤩ꤬ꤒꤢ꤬ꤚꤢꤨ ꤔꤛꤢꤩ꤭ꤙꤢ꤬ ꤒꤣ꤬ꤙꤢ꤬ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Petru nyě̤ba tôba 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pe 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (kyu)", () => {
		const samples = [
			"ꤕꤢꤩ꤬ꤒꤢ꤬ꤚꤢꤨ ꤔꤛꤢꤩ꤭ꤙꤢ꤬ ꤒꤣ꤬ꤙꤢ꤬ 1:1",
			"Petru nyě̤ba tôba 1:1",
			"2Pe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (kyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (kyu)", () => {
		assert.equal(p.parse("ꤛꤢꤨꤘꤢ꤬ 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Juda 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jud 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (kyu)", () => {
		const samples = [
			"ꤛꤢꤨꤘꤢ꤬ 1:1",
			"Juda 1:1",
			"Jud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (kyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (kyu)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("ꤛꤥ꤭ꤟꤢ꤬ ꤢ꤬ꤚꤟꤢꤩꤜꤣ ꤒꤣ꤬ꤙꤢ꤬ - Giovanni thuô̌ba tôba").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("ꤛꤥ꤭ꤟꤢ꤬ ꤢ꤬ꤚꤟꤢꤩꤜꤣ ꤒꤣ꤬ꤙꤢ꤬ – Giovanni thuô̌ba tôba").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("ꤛꤥ꤭ꤟꤢ꤬ ꤢ꤬ꤚꤟꤢꤩꤜꤣ ꤒꤣ꤬ꤙꤢ꤬ — Giovanni thuô̌ba tôba").osis(), "1John.1-3John.1");
	});
});
