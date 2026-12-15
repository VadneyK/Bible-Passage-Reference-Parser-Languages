import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/peg.js";

describe("Localized book Rev (peg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (peg)", () => {
		assert.equal(p.parse("ୱେଚ୍‍ଚି ବେଣ୍ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("ହତ୍‌ତି 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("ୱେଚ୍. 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (peg)", () => {
		const samples = [
			"ୱେଚ୍‍ଚି ବେଣ୍ 1:1",
			"ହତ୍‌ତି 1:1",
			"ୱେଚ୍. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (peg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (peg)", () => {
		assert.equal(p.parse("ମାତିଉ 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("ମାଥି. 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("ମାଥିଉ 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (peg)", () => {
		const samples = [
			"ମାତିଉ 1:1",
			"ମାଥି. 1:1",
			"ମାଥିଉ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (peg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (peg)", () => {
		assert.equal(p.parse("ମାର୍କ. 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("ମାର୍କ 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (peg)", () => {
		const samples = [
			"ମାର୍କ. 1:1",
			"ମାର୍କ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (peg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (peg)", () => {
		assert.equal(p.parse("ଲୁକ. 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("ଲୁକ 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (peg)", () => {
		const samples = [
			"ଲୁକ. 1:1",
			"ଲୁକ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (peg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (peg)", () => {
		assert.equal(p.parse("୧ ଜହନ୍‌ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("୧ ଯୋହନ. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("୧ ଯୋହନ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("୧. ଜହନ୍‌ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("୧. ଯୋହନ. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("୧. ଯୋହନ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (peg)", () => {
		const samples = [
			"୧ ଜହନ୍‌ 1:1",
			"୧ ଯୋହନ. 1:1",
			"୧ ଯୋହନ 1:1",
			"୧. ଜହନ୍‌ 1:1",
			"୧. ଯୋହନ. 1:1",
			"୧. ଯୋହନ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (peg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (peg)", () => {
		assert.equal(p.parse("୨ ଜହନ୍‌ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("୨ ଯୋହନ. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("୨ ଯୋହନ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("୨. ଜହନ୍‌ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("୨. ଯୋହନ. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("୨. ଯୋହନ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (peg)", () => {
		const samples = [
			"୨ ଜହନ୍‌ 1:1",
			"୨ ଯୋହନ. 1:1",
			"୨ ଯୋହନ 1:1",
			"୨. ଜହନ୍‌ 1:1",
			"୨. ଯୋହନ. 1:1",
			"୨. ଯୋହନ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (peg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (peg)", () => {
		assert.equal(p.parse("୩ ଜହନ୍‌ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("୩ ଯୋହନ. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("୩ ଯୋହନ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("୩. ଜହନ୍‌ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("୩. ଯୋହନ. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("୩. ଯୋହନ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (peg)", () => {
		const samples = [
			"୩ ଜହନ୍‌ 1:1",
			"୩ ଯୋହନ. 1:1",
			"୩ ଯୋହନ 1:1",
			"୩. ଜହନ୍‌ 1:1",
			"୩. ଯୋହନ. 1:1",
			"୩. ଯୋହନ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (peg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (peg)", () => {
		assert.equal(p.parse("ଜହନ୍‌ 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ଯୋହନ. 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ଯୋହନ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (peg)", () => {
		const samples = [
			"ଜହନ୍‌ 1:1",
			"ଯୋହନ. 1:1",
			"ଯୋହନ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (peg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (peg)", () => {
		assert.equal(p.parse("ବାଚିକିତି ଚେଲାହିର୍ କାତା 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("ପକ୍ୟାତାକା 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("କାମାୟ୍. 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (peg)", () => {
		const samples = [
			"ବାଚିକିତି ଚେଲାହିର୍ କାତା 1:1",
			"ପକ୍ୟାତାକା 1:1",
			"କାମାୟ୍. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (peg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (peg)", () => {
		assert.equal(p.parse("ରୋମି. 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("ରୋମିୟ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("ରମିୟ 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (peg)", () => {
		const samples = [
			"ରୋମି. 1:1",
			"ରୋମିୟ 1:1",
			"ରମିୟ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (peg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (peg)", () => {
		assert.equal(p.parse("୧ କରିନ୍ଥିୟ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("୧ କରନ୍ତିୟ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("୧ କରି. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("୧. କରିନ୍ଥିୟ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("୧. କରନ୍ତିୟ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("୧. କରି. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (peg)", () => {
		const samples = [
			"୧ କରିନ୍ଥିୟ 1:1",
			"୧ କରନ୍ତିୟ 1:1",
			"୧ କରି. 1:1",
			"୧. କରିନ୍ଥିୟ 1:1",
			"୧. କରନ୍ତିୟ 1:1",
			"୧. କରି. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (peg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (peg)", () => {
		assert.equal(p.parse("୨ କରନ୍ତିୟ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("୨ କରି. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("୨. କରନ୍ତିୟ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("୨. କରି. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("୨କରନ୍ତିୟ 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (peg)", () => {
		const samples = [
			"୨ କରନ୍ତିୟ 1:1",
			"୨ କରି. 1:1",
			"୨. କରନ୍ତିୟ 1:1",
			"୨. କରି. 1:1",
			"୨କରନ୍ତିୟ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (peg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (peg)", () => {
		assert.equal(p.parse("କଲସିୟ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("କଲସୀୟ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("କଲ. 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (peg)", () => {
		const samples = [
			"କଲସିୟ 1:1",
			"କଲସୀୟ 1:1",
			"କଲ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (peg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (peg)", () => {
		assert.equal(p.parse("ଗାଲାତିୟ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("ଗାଲା. 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (peg)", () => {
		const samples = [
			"ଗାଲାତିୟ 1:1",
			"ଗାଲା. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (peg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (peg)", () => {
		assert.equal(p.parse("ଏପିସିୟ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ଏଫିସୀୟ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ଏଫି. 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (peg)", () => {
		const samples = [
			"ଏପିସିୟ 1:1",
			"ଏଫିସୀୟ 1:1",
			"ଏଫି. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (peg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (peg)", () => {
		assert.equal(p.parse("ପିଲିପିୟ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ଫିଲୀପିୟ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ଫିଲୀ. 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (peg)", () => {
		const samples = [
			"ପିଲିପିୟ 1:1",
			"ଫିଲୀପିୟ 1:1",
			"ଫିଲୀ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (peg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (peg)", () => {
		assert.equal(p.parse("୧ ତେସ୍‌ଲନିକି 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("୧ ଥେସଲନୀକିୟ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("୧ ଥେସ. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("୧. ତେସ୍‌ଲନିକି 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("୧. ଥେସଲନୀକିୟ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("୧. ଥେସ. 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (peg)", () => {
		const samples = [
			"୧ ତେସ୍‌ଲନିକି 1:1",
			"୧ ଥେସଲନୀକିୟ 1:1",
			"୧ ଥେସ. 1:1",
			"୧. ତେସ୍‌ଲନିକି 1:1",
			"୧. ଥେସଲନୀକିୟ 1:1",
			"୧. ଥେସ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (peg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (peg)", () => {
		assert.equal(p.parse("୨ ତେସ୍‌ଲନିକି 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("୨ ଥେସଲନୀକିୟ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("୨ ଥେସ. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("୨. ତେସ୍‌ଲନିକି 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("୨. ଥେସଲନୀକିୟ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("୨. ଥେସ. 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (peg)", () => {
		const samples = [
			"୨ ତେସ୍‌ଲନିକି 1:1",
			"୨ ଥେସଲନୀକିୟ 1:1",
			"୨ ଥେସ. 1:1",
			"୨. ତେସ୍‌ଲନିକି 1:1",
			"୨. ଥେସଲନୀକିୟ 1:1",
			"୨. ଥେସ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (peg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (peg)", () => {
		assert.equal(p.parse("୧ ତିମତି 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("୧ ତିମଥି 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("୧ ତିମ. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("୧. ତିମତି 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("୧. ତିମଥି 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("୧. ତିମ. 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (peg)", () => {
		const samples = [
			"୧ ତିମତି 1:1",
			"୧ ତିମଥି 1:1",
			"୧ ତିମ. 1:1",
			"୧. ତିମତି 1:1",
			"୧. ତିମଥି 1:1",
			"୧. ତିମ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (peg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (peg)", () => {
		assert.equal(p.parse("୨ ତିମଥି 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("୨ ତିମ. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("୨. ତିମଥି 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("୨. ତିମ. 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (peg)", () => {
		const samples = [
			"୨ ତିମଥି 1:1",
			"୨ ତିମ. 1:1",
			"୨. ତିମଥି 1:1",
			"୨. ତିମ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (peg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (peg)", () => {
		assert.equal(p.parse("ତୀତ. 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("ତୀତସ 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (peg)", () => {
		const samples = [
			"ତୀତ. 1:1",
			"ତୀତସ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (peg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (peg)", () => {
		assert.equal(p.parse("ପିଲିମନ୍‌ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ଫିଲୀମୋ. 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ଫିଲୀମୋନ 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (peg)", () => {
		const samples = [
			"ପିଲିମନ୍‌ 1:1",
			"ଫିଲୀମୋ. 1:1",
			"ଫିଲୀମୋନ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (peg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (peg)", () => {
		assert.equal(p.parse("ଏବ୍ରୀ. 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ଏବ୍ରି 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ଏବ୍ରୀ 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (peg)", () => {
		const samples = [
			"ଏବ୍ରୀ. 1:1",
			"ଏବ୍ରି 1:1",
			"ଏବ୍ରୀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (peg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (peg)", () => {
		assert.equal(p.parse("ଜାକ୍‌ବ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ଯାକୁ. 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ଯାକୁବ 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (peg)", () => {
		const samples = [
			"ଜାକ୍‌ବ 1:1",
			"ଯାକୁ. 1:1",
			"ଯାକୁବ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (peg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (peg)", () => {
		assert.equal(p.parse("୧ ପିତର୍‌ତି 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("୧ ପିତର୍‌ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("୧ ପିତ. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("୧ ପିତର 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("୧. ପିତର୍‌ତି 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("୧. ପିତର୍‌ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("୧. ପିତ. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("୧. ପିତର 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (peg)", () => {
		const samples = [
			"୧ ପିତର୍‌ତି 1:1",
			"୧ ପିତର୍‌ 1:1",
			"୧ ପିତ. 1:1",
			"୧ ପିତର 1:1",
			"୧. ପିତର୍‌ତି 1:1",
			"୧. ପିତର୍‌ 1:1",
			"୧. ପିତ. 1:1",
			"୧. ପିତର 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (peg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (peg)", () => {
		assert.equal(p.parse("୨ ପିତର୍‌ତି 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("୨ ପିତର୍‌ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("୨ ପିତ. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("୨ ପିତର 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("୨. ପିତର୍‌ତି 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("୨. ପିତର୍‌ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("୨. ପିତ. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("୨. ପିତର 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (peg)", () => {
		const samples = [
			"୨ ପିତର୍‌ତି 1:1",
			"୨ ପିତର୍‌ 1:1",
			"୨ ପିତ. 1:1",
			"୨ ପିତର 1:1",
			"୨. ପିତର୍‌ତି 1:1",
			"୨. ପିତର୍‌ 1:1",
			"୨. ପିତ. 1:1",
			"୨. ପିତର 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (peg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (peg)", () => {
		assert.equal(p.parse("ଜିହୁଦା 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("ଯିହୁଦା 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("ଯିହୁ. 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (peg)", () => {
		const samples = [
			"ଜିହୁଦା 1:1",
			"ଯିହୁଦା 1:1",
			"ଯିହୁ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (peg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (peg)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("୧ ଜହନ୍‌ - ୩ ଜହନ୍‌").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("୧ ଜହନ୍‌ – ୩ ଜହନ୍‌").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("୧ ଜହନ୍‌ — ୩ ଜହନ୍‌").osis(), "1John.1-3John.1");
	});
});
