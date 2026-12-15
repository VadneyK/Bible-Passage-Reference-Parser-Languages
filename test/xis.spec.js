import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/xis.js";

describe("Localized book Rev (xis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (xis)", () => {
		assert.equal(p.parse("ପ୍ରକାଶିତ୍ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (xis)", () => {
		const samples = [
			"ପ୍ରକାଶିତ୍ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (xis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (xis)", () => {
		assert.equal(p.parse("ମାତିସ୍ 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (xis)", () => {
		const samples = [
			"ମାତିସ୍ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (xis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (xis)", () => {
		assert.equal(p.parse("ମାର୍‌କୁସ୍ 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (xis)", () => {
		const samples = [
			"ମାର୍‌କୁସ୍ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (xis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (xis)", () => {
		assert.equal(p.parse("ଲୁକାସ୍ 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (xis)", () => {
		const samples = [
			"ଲୁକାସ୍ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (xis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (xis)", () => {
		assert.equal(p.parse("୧ ଯୋହାନ୍‌ସ୍ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("୧. ଯୋହାନ୍‌ସ୍ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (xis)", () => {
		const samples = [
			"୧ ଯୋହାନ୍‌ସ୍ 1:1",
			"୧. ଯୋହାନ୍‌ସ୍ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (xis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (xis)", () => {
		assert.equal(p.parse("୨ ଯୋହାନ୍‌ସ୍ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("୨. ଯୋହାନ୍‌ସ୍ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (xis)", () => {
		const samples = [
			"୨ ଯୋହାନ୍‌ସ୍ 1:1",
			"୨. ଯୋହାନ୍‌ସ୍ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (xis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (xis)", () => {
		assert.equal(p.parse("୩ ଯୋହାନ୍‌ସ୍ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("୩. ଯୋହାନ୍‌ସ୍ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (xis)", () => {
		const samples = [
			"୩ ଯୋହାନ୍‌ସ୍ 1:1",
			"୩. ଯୋହାନ୍‌ସ୍ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (xis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (xis)", () => {
		assert.equal(p.parse("ଯୋହାନ୍ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (xis)", () => {
		const samples = [
			"ଯୋହାନ୍ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (xis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (xis)", () => {
		assert.equal(p.parse("ପ୍ରେରିତ୍ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (xis)", () => {
		const samples = [
			"ପ୍ରେରିତ୍ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (xis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (xis)", () => {
		assert.equal(p.parse("ରୋମୀ 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (xis)", () => {
		const samples = [
			"ରୋମୀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (xis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (xis)", () => {
		assert.equal(p.parse("୧ କୁରିନ୍ଥୀ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("୧. କୁରିନ୍ଥୀ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (xis)", () => {
		const samples = [
			"୧ କୁରିନ୍ଥୀ 1:1",
			"୧. କୁରିନ୍ଥୀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (xis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (xis)", () => {
		assert.equal(p.parse("୨ କୁରିନ୍ଥୀ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("୨. କୁରିନ୍ଥୀ 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (xis)", () => {
		const samples = [
			"୨ କୁରିନ୍ଥୀ 1:1",
			"୨. କୁରିନ୍ଥୀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (xis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (xis)", () => {
		assert.equal(p.parse("କୁଲୁସି 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (xis)", () => {
		const samples = [
			"କୁଲୁସି 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (xis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (xis)", () => {
		assert.equal(p.parse("ଗାଲାତୀ 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (xis)", () => {
		const samples = [
			"ଗାଲାତୀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (xis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (xis)", () => {
		assert.equal(p.parse("ଇଫିସି 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (xis)", () => {
		const samples = [
			"ଇଫିସି 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (xis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (xis)", () => {
		assert.equal(p.parse("ଫିଲିପ୍ପୀ 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (xis)", () => {
		const samples = [
			"ଫିଲିପ୍ପୀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (xis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (xis)", () => {
		assert.equal(p.parse("1 ଥେସଲନିକି 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (xis)", () => {
		const samples = [
			"1 ଥେସଲନିକି 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (xis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (xis)", () => {
		assert.equal(p.parse("2 ଥେସଲନିକି 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (xis)", () => {
		const samples = [
			"2 ଥେସଲନିକି 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (xis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (xis)", () => {
		assert.equal(p.parse("୧ ତିମଥିଉସ୍ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("୧. ତିମଥିଉସ୍ 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (xis)", () => {
		const samples = [
			"୧ ତିମଥିଉସ୍ 1:1",
			"୧. ତିମଥିଉସ୍ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (xis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (xis)", () => {
		assert.equal(p.parse("୨ ତିମଥିଉସ୍ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("୨. ତିମଥିଉସ୍ 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (xis)", () => {
		const samples = [
			"୨ ତିମଥିଉସ୍ 1:1",
			"୨. ତିମଥିଉସ୍ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (xis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (xis)", () => {
		assert.equal(p.parse("ତୀତୁସ୍ 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (xis)", () => {
		const samples = [
			"ତୀତୁସ୍ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (xis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (xis)", () => {
		assert.equal(p.parse("ଫିଲେମୋନ୍‌ସ୍ 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (xis)", () => {
		const samples = [
			"ଫିଲେମୋନ୍‌ସ୍ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (xis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (xis)", () => {
		assert.equal(p.parse("ଇବ୍ରାନୀ 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (xis)", () => {
		const samples = [
			"ଇବ୍ରାନୀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (xis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (xis)", () => {
		assert.equal(p.parse("ୟାକୁବ୍‌ସ୍ 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (xis)", () => {
		const samples = [
			"ୟାକୁବ୍‌ସ୍ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (xis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (xis)", () => {
		assert.equal(p.parse("୧ ପାତ୍ରାସ୍ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("୧. ପାତ୍ରାସ୍ 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (xis)", () => {
		const samples = [
			"୧ ପାତ୍ରାସ୍ 1:1",
			"୧. ପାତ୍ରାସ୍ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (xis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (xis)", () => {
		assert.equal(p.parse("୨ ପାତ୍ରାସ୍ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("୨. ପାତ୍ରାସ୍ 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (xis)", () => {
		const samples = [
			"୨ ପାତ୍ରାସ୍ 1:1",
			"୨. ପାତ୍ରାସ୍ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (xis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (xis)", () => {
		assert.equal(p.parse("ଯୁଦାସ୍ 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (xis)", () => {
		const samples = [
			"ଯୁଦାସ୍ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (xis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (xis)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("୧ ଯୋହାନ୍‌ସ୍ - ୩ ଯୋହାନ୍‌ସ୍").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("୧ ଯୋହାନ୍‌ସ୍ – ୩ ଯୋହାନ୍‌ସ୍").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("୧ ଯୋହାନ୍‌ସ୍ — ୩ ଯୋହାନ୍‌ସ୍").osis(), "1John.1-3John.1");
	});
});
