import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/kff.js";

describe("Localized book Rev (kff)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (kff)", () => {
		assert.equal(p.parse("ପ୍ରକାଶିତ୍‌ ବାକ୍ୟ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (kff)", () => {
		const samples = [
			"ପ୍ରକାଶିତ୍‌ ବାକ୍ୟ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (kff)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (kff)", () => {
		assert.equal(p.parse("ମାତିଉ 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (kff)", () => {
		const samples = [
			"ମାତିଉ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (kff)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (kff)", () => {
		assert.equal(p.parse("ମାର୍କ 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (kff)", () => {
		const samples = [
			"ମାର୍କ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (kff)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (kff)", () => {
		assert.equal(p.parse("ଲୁକ 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (kff)", () => {
		const samples = [
			"ଲୁକ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (kff)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (kff)", () => {
		assert.equal(p.parse("୧ ଯୋହନ୍‌‌ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("୧. ଯୋହନ୍‌‌ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (kff)", () => {
		const samples = [
			"୧ ଯୋହନ୍‌‌ 1:1",
			"୧. ଯୋହନ୍‌‌ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (kff)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (kff)", () => {
		assert.equal(p.parse("୨ ଯୋହନ୍‌‌ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("୨. ଯୋହନ୍‌‌ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (kff)", () => {
		const samples = [
			"୨ ଯୋହନ୍‌‌ 1:1",
			"୨. ଯୋହନ୍‌‌ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (kff)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (kff)", () => {
		assert.equal(p.parse("୩ ଯୋହନ୍‌‌ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("୩. ଯୋହନ୍‌‌ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (kff)", () => {
		const samples = [
			"୩ ଯୋହନ୍‌‌ 1:1",
			"୩. ଯୋହନ୍‌‌ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (kff)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (kff)", () => {
		assert.equal(p.parse("ଯୋହନ୍‌‌ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (kff)", () => {
		const samples = [
			"ଯୋହନ୍‌‌ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (kff)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (kff)", () => {
		assert.equal(p.parse("ପ୍ରେରିତ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (kff)", () => {
		const samples = [
			"ପ୍ରେରିତ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (kff)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (kff)", () => {
		assert.equal(p.parse("ରୋମୀୟ 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (kff)", () => {
		const samples = [
			"ରୋମୀୟ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (kff)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (kff)", () => {
		assert.equal(p.parse("୧ କରନ୍ତିୟ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("୧. କରନ୍ତିୟ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (kff)", () => {
		const samples = [
			"୧ କରନ୍ତିୟ 1:1",
			"୧. କରନ୍ତିୟ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (kff)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (kff)", () => {
		assert.equal(p.parse("୨ କରନ୍ତିୟ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("୨. କରନ୍ତିୟ 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (kff)", () => {
		const samples = [
			"୨ କରନ୍ତିୟ 1:1",
			"୨. କରନ୍ତିୟ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (kff)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (kff)", () => {
		assert.equal(p.parse("କଲସୀୟ 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (kff)", () => {
		const samples = [
			"କଲସୀୟ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (kff)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (kff)", () => {
		assert.equal(p.parse("ଗାଲାତୀୟ 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (kff)", () => {
		const samples = [
			"ଗାଲାତୀୟ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (kff)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (kff)", () => {
		assert.equal(p.parse("ଏଫିସିୟ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (kff)", () => {
		const samples = [
			"ଏଫିସିୟ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (kff)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (kff)", () => {
		assert.equal(p.parse("ଫିଲିପିୟ 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (kff)", () => {
		const samples = [
			"ଫିଲିପିୟ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (kff)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (kff)", () => {
		assert.equal(p.parse("୧ ଥେସଲନିୟ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("୧. ଥେସଲନିୟ 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (kff)", () => {
		const samples = [
			"୧ ଥେସଲନିୟ 1:1",
			"୧. ଥେସଲନିୟ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (kff)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (kff)", () => {
		assert.equal(p.parse("୨ ଥେସଲନିୟ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("୨. ଥେସଲନିୟ 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (kff)", () => {
		const samples = [
			"୨ ଥେସଲନିୟ 1:1",
			"୨. ଥେସଲନିୟ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (kff)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (kff)", () => {
		assert.equal(p.parse("୧ ତୀମତି 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("୧. ତୀମତି 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (kff)", () => {
		const samples = [
			"୧ ତୀମତି 1:1",
			"୧. ତୀମତି 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (kff)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (kff)", () => {
		assert.equal(p.parse("୨ ତୀମତି 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("୨. ତୀମତି 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (kff)", () => {
		const samples = [
			"୨ ତୀମତି 1:1",
			"୨. ତୀମତି 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (kff)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (kff)", () => {
		assert.equal(p.parse("ତୀତସ୍‌ 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (kff)", () => {
		const samples = [
			"ତୀତସ୍‌ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (kff)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (kff)", () => {
		assert.equal(p.parse("ଫିଲିମୋନ୍‌ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ଫିଲିମୋନ୍ 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (kff)", () => {
		const samples = [
			"ଫିଲିମୋନ୍‌ 1:1",
			"ଫିଲିମୋନ୍ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (kff)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (kff)", () => {
		assert.equal(p.parse("ଏବ୍ରୀ 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (kff)", () => {
		const samples = [
			"ଏବ୍ରୀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (kff)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (kff)", () => {
		assert.equal(p.parse("ଯାକୁବ 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (kff)", () => {
		const samples = [
			"ଯାକୁବ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (kff)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (kff)", () => {
		assert.equal(p.parse("୧ ପିତର୍ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("୧. ପିତର୍ 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (kff)", () => {
		const samples = [
			"୧ ପିତର୍ 1:1",
			"୧. ପିତର୍ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (kff)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (kff)", () => {
		assert.equal(p.parse("୨ ପିତର୍‌ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("୨. ପିତର୍‌ 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (kff)", () => {
		const samples = [
			"୨ ପିତର୍‌ 1:1",
			"୨. ପିତର୍‌ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (kff)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (kff)", () => {
		assert.equal(p.parse("ଯିହୁଦା 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (kff)", () => {
		const samples = [
			"ଯିହୁଦା 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (kff)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (kff)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("୧ ଯୋହନ୍‌‌ - ୩ ଯୋହନ୍‌‌").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("୧ ଯୋହନ୍‌‌ – ୩ ଯୋହନ୍‌‌").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("୧ ଯୋହନ୍‌‌ — ୩ ଯୋହନ୍‌‌").osis(), "1John.1-3John.1");
	});
});
