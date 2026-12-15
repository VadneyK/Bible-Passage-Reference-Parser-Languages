import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/bdv.js";

describe("Localized book Rev (bdv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (bdv)", () => {
		assert.equal(p.parse("ପ୍ରକାଶିତ୍ ବାକ୍ୟ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("ପ୍ରକାସିତ୍‌ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("ପ୍ରକା. 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("ପ୍ରକା 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (bdv)", () => {
		const samples = [
			"ପ୍ରକାଶିତ୍ ବାକ୍ୟ 1:1",
			"ପ୍ରକାସିତ୍‌ 1:1",
			"ପ୍ରକା. 1:1",
			"ପ୍ରକା 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (bdv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (bdv)", () => {
		assert.equal(p.parse("ମାତିଉ 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("ମାଥି. 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("ମାଥିଉ 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("ମାତି 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (bdv)", () => {
		const samples = [
			"ମାତିଉ 1:1",
			"ମାଥି. 1:1",
			"ମାଥିଉ 1:1",
			"ମାତି 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (bdv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (bdv)", () => {
		assert.equal(p.parse("ମାର୍କ 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (bdv)", () => {
		const samples = [
			"ମାର୍କ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (bdv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (bdv)", () => {
		assert.equal(p.parse("ଲୁକ 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (bdv)", () => {
		const samples = [
			"ଲୁକ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (bdv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (bdv)", () => {
		assert.equal(p.parse("୩ ଜହନ୍‌ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 ଯୋହନ୍ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("୩ ଯୋହ. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("୩ ଜହ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (bdv)", () => {
		const samples = [
			"୩ ଜହନ୍‌ 1:1",
			"3 ଯୋହନ୍ 1:1",
			"୩ ଯୋହ. 1:1",
			"୩ ଜହ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (bdv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (bdv)", () => {
		assert.equal(p.parse("1 ଜହନ୍‌ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 ଯୋହନ୍ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 ଯୋହ. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 ଜହ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. ଜହନ୍‌ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. ଯୋହନ୍ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. ଯୋହ. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. ଜହ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("୧ ଜହନ୍‌ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("୧ ଯୋହନ୍ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("୧ ଯୋହ. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("୧ ଜହ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("୧. ଜହନ୍‌ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("୧. ଯୋହନ୍ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("୧. ଯୋହ. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("୧. ଜହ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (bdv)", () => {
		const samples = [
			"1 ଜହନ୍‌ 1:1",
			"1 ଯୋହନ୍ 1:1",
			"1 ଯୋହ. 1:1",
			"1 ଜହ 1:1",
			"1. ଜହନ୍‌ 1:1",
			"1. ଯୋହନ୍ 1:1",
			"1. ଯୋହ. 1:1",
			"1. ଜହ 1:1",
			"୧ ଜହନ୍‌ 1:1",
			"୧ ଯୋହନ୍ 1:1",
			"୧ ଯୋହ. 1:1",
			"୧ ଜହ 1:1",
			"୧. ଜହନ୍‌ 1:1",
			"୧. ଯୋହନ୍ 1:1",
			"୧. ଯୋହ. 1:1",
			"୧. ଜହ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (bdv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (bdv)", () => {
		assert.equal(p.parse("2 ଜହନ୍‌ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 ଯୋହନ୍ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 ଯୋହ. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 ଜହ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. ଜହନ୍‌ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. ଯୋହନ୍ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. ଯୋହ. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. ଜହ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("୨ ଜହନ୍‌ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("୨ ଯୋହନ୍ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("୨ ଯୋହ. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("୨ ଜହ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("୨. ଜହନ୍‌ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("୨. ଯୋହନ୍ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("୨. ଯୋହ. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("୨. ଜହ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (bdv)", () => {
		const samples = [
			"2 ଜହନ୍‌ 1:1",
			"2 ଯୋହନ୍ 1:1",
			"2 ଯୋହ. 1:1",
			"2 ଜହ 1:1",
			"2. ଜହନ୍‌ 1:1",
			"2. ଯୋହନ୍ 1:1",
			"2. ଯୋହ. 1:1",
			"2. ଜହ 1:1",
			"୨ ଜହନ୍‌ 1:1",
			"୨ ଯୋହନ୍ 1:1",
			"୨ ଯୋହ. 1:1",
			"୨ ଜହ 1:1",
			"୨. ଜହନ୍‌ 1:1",
			"୨. ଯୋହନ୍ 1:1",
			"୨. ଯୋହ. 1:1",
			"୨. ଜହ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (bdv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (bdv)", () => {
		assert.equal(p.parse("ଜହନ୍‌ 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ଯୋହନ୍ 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ଯୋହ. 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ଜହ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (bdv)", () => {
		const samples = [
			"ଜହନ୍‌ 1:1",
			"ଯୋହନ୍ 1:1",
			"ଯୋହ. 1:1",
			"ଜହ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (bdv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (bdv)", () => {
		assert.equal(p.parse("ପେରିତ୍‌ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("ପ୍ରେରି. 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("ପ୍ରେରିତ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("ପେରି 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (bdv)", () => {
		const samples = [
			"ପେରିତ୍‌ 1:1",
			"ପ୍ରେରି. 1:1",
			"ପ୍ରେରିତ 1:1",
			"ପେରି 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (bdv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (bdv)", () => {
		assert.equal(p.parse("ରୋମୀ. 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("ରୋମୀୟ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("ରମିୟ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("ରମି 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (bdv)", () => {
		const samples = [
			"ରୋମୀ. 1:1",
			"ରୋମୀୟ 1:1",
			"ରମିୟ 1:1",
			"ରମି 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (bdv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (bdv)", () => {
		assert.equal(p.parse("1 କରିନ୍ଥୀୟ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 କରନ୍ତି 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 କରି. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 କର 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. କରିନ୍ଥୀୟ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. କରନ୍ତି 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. କରି. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. କର 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("୧ କରିନ୍ଥୀୟ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("୧ କରନ୍ତି 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("୧ କରି. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("୧ କର 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("୧. କରିନ୍ଥୀୟ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("୧. କରନ୍ତି 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("୧. କରି. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("୧. କର 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (bdv)", () => {
		const samples = [
			"1 କରିନ୍ଥୀୟ 1:1",
			"1 କରନ୍ତି 1:1",
			"1 କରି. 1:1",
			"1 କର 1:1",
			"1. କରିନ୍ଥୀୟ 1:1",
			"1. କରନ୍ତି 1:1",
			"1. କରି. 1:1",
			"1. କର 1:1",
			"୧ କରିନ୍ଥୀୟ 1:1",
			"୧ କରନ୍ତି 1:1",
			"୧ କରି. 1:1",
			"୧ କର 1:1",
			"୧. କରିନ୍ଥୀୟ 1:1",
			"୧. କରନ୍ତି 1:1",
			"୧. କରି. 1:1",
			"୧. କର 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (bdv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (bdv)", () => {
		assert.equal(p.parse("2 କରିନ୍ଥୀୟ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 କରନ୍ତି 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 କ୍‍ରି. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 କର 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. କରିନ୍ଥୀୟ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. କରନ୍ତି 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. କ୍‍ରି. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. କର 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("୨ କରିନ୍ଥୀୟ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("୨ କରନ୍ତି 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("୨ କ୍‍ରି. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("୨ କର 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("୨. କରିନ୍ଥୀୟ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("୨. କରନ୍ତି 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("୨. କ୍‍ରି. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("୨. କର 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (bdv)", () => {
		const samples = [
			"2 କରିନ୍ଥୀୟ 1:1",
			"2 କରନ୍ତି 1:1",
			"2 କ୍‍ରି. 1:1",
			"2 କର 1:1",
			"2. କରିନ୍ଥୀୟ 1:1",
			"2. କରନ୍ତି 1:1",
			"2. କ୍‍ରି. 1:1",
			"2. କର 1:1",
			"୨ କରିନ୍ଥୀୟ 1:1",
			"୨ କରନ୍ତି 1:1",
			"୨ କ୍‍ରି. 1:1",
			"୨ କର 1:1",
			"୨. କରିନ୍ଥୀୟ 1:1",
			"୨. କରନ୍ତି 1:1",
			"୨. କ୍‍ରି. 1:1",
			"୨. କର 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (bdv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (bdv)", () => {
		assert.equal(p.parse("କଲସୀୟ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("କଲସି 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("କଲ. 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("କଲ 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (bdv)", () => {
		const samples = [
			"କଲସୀୟ 1:1",
			"କଲସି 1:1",
			"କଲ. 1:1",
			"କଲ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (bdv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (bdv)", () => {
		assert.equal(p.parse("ଗାଲାତିୟ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("ଗାଲାତୀୟ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("ଗାଲା. 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("ଗାଲା 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (bdv)", () => {
		const samples = [
			"ଗାଲାତିୟ 1:1",
			"ଗାଲାତୀୟ 1:1",
			"ଗାଲା. 1:1",
			"ଗାଲା 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (bdv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (bdv)", () => {
		assert.equal(p.parse("ଏପିସିୟ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ଏଫିସୀୟ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ଏଫି. 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ଏପି 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (bdv)", () => {
		const samples = [
			"ଏପିସିୟ 1:1",
			"ଏଫିସୀୟ 1:1",
			"ଏଫି. 1:1",
			"ଏପି 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (bdv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (bdv)", () => {
		assert.equal(p.parse("ଫିଲିପ୍ପୀୟ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ଫିଲିପ୍ପ. 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ପିଲିପିୟ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ପିଲିପି 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (bdv)", () => {
		const samples = [
			"ଫିଲିପ୍ପୀୟ 1:1",
			"ଫିଲିପ୍ପ. 1:1",
			"ପିଲିପିୟ 1:1",
			"ପିଲିପି 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (bdv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (bdv)", () => {
		assert.equal(p.parse("1 ଥେସଲନିକିୟ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 ତେସଲନିକି 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 ଥେସ୍. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 ତେସ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. ଥେସଲନିକିୟ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. ତେସଲନିକି 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. ଥେସ୍. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. ତେସ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("୧ ଥେସଲନିକିୟ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("୧ ତେସଲନିକି 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("୧ ଥେସ୍. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("୧ ତେସ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("୧. ଥେସଲନିକିୟ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("୧. ତେସଲନିକି 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("୧. ଥେସ୍. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("୧. ତେସ 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (bdv)", () => {
		const samples = [
			"1 ଥେସଲନିକିୟ 1:1",
			"1 ତେସଲନିକି 1:1",
			"1 ଥେସ୍. 1:1",
			"1 ତେସ 1:1",
			"1. ଥେସଲନିକିୟ 1:1",
			"1. ତେସଲନିକି 1:1",
			"1. ଥେସ୍. 1:1",
			"1. ତେସ 1:1",
			"୧ ଥେସଲନିକିୟ 1:1",
			"୧ ତେସଲନିକି 1:1",
			"୧ ଥେସ୍. 1:1",
			"୧ ତେସ 1:1",
			"୧. ଥେସଲନିକିୟ 1:1",
			"୧. ତେସଲନିକି 1:1",
			"୧. ଥେସ୍. 1:1",
			"୧. ତେସ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (bdv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (bdv)", () => {
		assert.equal(p.parse("2 ଥେସଲନିକିୟ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 ତେସଲନିକି 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 ଥେସ୍. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 ତେସ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. ଥେସଲନିକିୟ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. ତେସଲନିକି 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. ଥେସ୍. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. ତେସ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("୨ ଥେସଲନିକିୟ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("୨ ତେସଲନିକି 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("୨ ଥେସ୍. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("୨ ତେସ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("୨. ଥେସଲନିକିୟ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("୨. ତେସଲନିକି 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("୨. ଥେସ୍. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("୨. ତେସ 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (bdv)", () => {
		const samples = [
			"2 ଥେସଲନିକିୟ 1:1",
			"2 ତେସଲନିକି 1:1",
			"2 ଥେସ୍. 1:1",
			"2 ତେସ 1:1",
			"2. ଥେସଲନିକିୟ 1:1",
			"2. ତେସଲନିକି 1:1",
			"2. ଥେସ୍. 1:1",
			"2. ତେସ 1:1",
			"୨ ଥେସଲନିକିୟ 1:1",
			"୨ ତେସଲନିକି 1:1",
			"୨ ଥେସ୍. 1:1",
			"୨ ତେସ 1:1",
			"୨. ଥେସଲନିକିୟ 1:1",
			"୨. ତେସଲନିକି 1:1",
			"୨. ଥେସ୍. 1:1",
			"୨. ତେସ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (bdv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (bdv)", () => {
		assert.equal(p.parse("1 ତିମତି 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 ତୀମଥି 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 ତୀମ. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 ତିମ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. ତିମତି 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. ତୀମଥି 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. ତୀମ. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. ତିମ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("୧ ତିମତି 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("୧ ତୀମଥି 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("୧ ତୀମ. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("୧ ତିମ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("୧. ତିମତି 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("୧. ତୀମଥି 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("୧. ତୀମ. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("୧. ତିମ 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (bdv)", () => {
		const samples = [
			"1 ତିମତି 1:1",
			"1 ତୀମଥି 1:1",
			"1 ତୀମ. 1:1",
			"1 ତିମ 1:1",
			"1. ତିମତି 1:1",
			"1. ତୀମଥି 1:1",
			"1. ତୀମ. 1:1",
			"1. ତିମ 1:1",
			"୧ ତିମତି 1:1",
			"୧ ତୀମଥି 1:1",
			"୧ ତୀମ. 1:1",
			"୧ ତିମ 1:1",
			"୧. ତିମତି 1:1",
			"୧. ତୀମଥି 1:1",
			"୧. ତୀମ. 1:1",
			"୧. ତିମ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (bdv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (bdv)", () => {
		assert.equal(p.parse("2 ତିମତି 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 ତୀମଥି 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 ତୀମ. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 ତିମ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. ତିମତି 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. ତୀମଥି 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. ତୀମ. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. ତିମ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("୨ ତିମତି 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("୨ ତୀମଥି 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("୨ ତୀମ. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("୨ ତିମ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("୨. ତିମତି 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("୨. ତୀମଥି 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("୨. ତୀମ. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("୨. ତିମ 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (bdv)", () => {
		const samples = [
			"2 ତିମତି 1:1",
			"2 ତୀମଥି 1:1",
			"2 ତୀମ. 1:1",
			"2 ତିମ 1:1",
			"2. ତିମତି 1:1",
			"2. ତୀମଥି 1:1",
			"2. ତୀମ. 1:1",
			"2. ତିମ 1:1",
			"୨ ତିମତି 1:1",
			"୨ ତୀମଥି 1:1",
			"୨ ତୀମ. 1:1",
			"୨ ତିମ 1:1",
			"୨. ତିମତି 1:1",
			"୨. ତୀମଥି 1:1",
			"୨. ତୀମ. 1:1",
			"୨. ତିମ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (bdv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (bdv)", () => {
		assert.equal(p.parse("ତିତସ୍‌ 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("ତୀତସ୍ 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("ତୀତ. 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("ତିତ 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (bdv)", () => {
		const samples = [
			"ତିତସ୍‌ 1:1",
			"ତୀତସ୍ 1:1",
			"ତୀତ. 1:1",
			"ତିତ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (bdv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (bdv)", () => {
		assert.equal(p.parse("ପିଲିମନ୍ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ଫିଲିମନ୍ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ପିଲିମ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ଫିଲି. 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (bdv)", () => {
		const samples = [
			"ପିଲିମନ୍ 1:1",
			"ଫିଲିମନ୍ 1:1",
			"ପିଲିମ 1:1",
			"ଫିଲି. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (bdv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (bdv)", () => {
		assert.equal(p.parse("ଏବ୍ରି 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ଏବ୍ରୀ 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (bdv)", () => {
		const samples = [
			"ଏବ୍ରି 1:1",
			"ଏବ୍ରୀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (bdv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (bdv)", () => {
		assert.equal(p.parse("ଜାକୁବ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ଯାକୁ. 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ଯାକୁବ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ଜାକୁ 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (bdv)", () => {
		const samples = [
			"ଜାକୁବ 1:1",
			"ଯାକୁ. 1:1",
			"ଯାକୁବ 1:1",
			"ଜାକୁ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (bdv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (bdv)", () => {
		assert.equal(p.parse("1 ପିତର୍‌ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 ପିତର୍ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 ପିତ. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 ପିତ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. ପିତର୍‌ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. ପିତର୍ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. ପିତ. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. ପିତ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("୧ ପିତର୍‌ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("୧ ପିତର୍ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("୧ ପିତ. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("୧ ପିତ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("୧. ପିତର୍‌ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("୧. ପିତର୍ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("୧. ପିତ. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("୧. ପିତ 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (bdv)", () => {
		const samples = [
			"1 ପିତର୍‌ 1:1",
			"1 ପିତର୍ 1:1",
			"1 ପିତ. 1:1",
			"1 ପିତ 1:1",
			"1. ପିତର୍‌ 1:1",
			"1. ପିତର୍ 1:1",
			"1. ପିତ. 1:1",
			"1. ପିତ 1:1",
			"୧ ପିତର୍‌ 1:1",
			"୧ ପିତର୍ 1:1",
			"୧ ପିତ. 1:1",
			"୧ ପିତ 1:1",
			"୧. ପିତର୍‌ 1:1",
			"୧. ପିତର୍ 1:1",
			"୧. ପିତ. 1:1",
			"୧. ପିତ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (bdv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (bdv)", () => {
		assert.equal(p.parse("2 ପିତର୍‌ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 ପିତର୍ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 ପିତ. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 ପିତ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. ପିତର୍‌ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. ପିତର୍ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. ପିତ. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. ପିତ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("୨ ପିତର୍‌ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("୨ ପିତର୍ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("୨ ପିତ. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("୨ ପିତ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("୨. ପିତର୍‌ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("୨. ପିତର୍ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("୨. ପିତ. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("୨. ପିତ 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (bdv)", () => {
		const samples = [
			"2 ପିତର୍‌ 1:1",
			"2 ପିତର୍ 1:1",
			"2 ପିତ. 1:1",
			"2 ପିତ 1:1",
			"2. ପିତର୍‌ 1:1",
			"2. ପିତର୍ 1:1",
			"2. ପିତ. 1:1",
			"2. ପିତ 1:1",
			"୨ ପିତର୍‌ 1:1",
			"୨ ପିତର୍ 1:1",
			"୨ ପିତ. 1:1",
			"୨ ପିତ 1:1",
			"୨. ପିତର୍‌ 1:1",
			"୨. ପିତର୍ 1:1",
			"୨. ପିତ. 1:1",
			"୨. ପିତ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (bdv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (bdv)", () => {
		assert.equal(p.parse("ଯିହୁଦି 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("ଜିଉଦା 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("ଯିହୁ. 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("ଜିଉ 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (bdv)", () => {
		const samples = [
			"ଯିହୁଦି 1:1",
			"ଜିଉଦା 1:1",
			"ଯିହୁ. 1:1",
			"ଜିଉ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (bdv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (bdv)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 ଜହନ୍‌ - ୩ ଜହନ୍‌").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 ଜହନ୍‌ – ୩ ଜହନ୍‌").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 ଜହନ୍‌ — ୩ ଜହନ୍‌").osis(), "1John.1-3John.1");
	});
});
