import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/gaq.js";

describe("Localized book Rev (gaq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (gaq)", () => {
		assert.equal(p.parse("ପ୍ରକାସିତ୍‌ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (gaq)", () => {
		const samples = [
			"ପ୍ରକାସିତ୍‌ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (gaq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (gaq)", () => {
		assert.equal(p.parse("ମାତିଉ 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (gaq)", () => {
		const samples = [
			"ମାତିଉ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (gaq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (gaq)", () => {
		assert.equal(p.parse("ମାର୍‌କ 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (gaq)", () => {
		const samples = [
			"ମାର୍‌କ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (gaq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (gaq)", () => {
		assert.equal(p.parse("ଲୁକ୍‌ 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (gaq)", () => {
		const samples = [
			"ଲୁକ୍‌ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (gaq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (gaq)", () => {
		assert.equal(p.parse("୧ ଜହନ୍‌ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("୧. ଜହନ୍‌ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (gaq)", () => {
		const samples = [
			"୧ ଜହନ୍‌ 1:1",
			"୧. ଜହନ୍‌ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (gaq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (gaq)", () => {
		assert.equal(p.parse("୨ ଜହନ୍‌ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("୨. ଜହନ୍‌ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (gaq)", () => {
		const samples = [
			"୨ ଜହନ୍‌ 1:1",
			"୨. ଜହନ୍‌ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (gaq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (gaq)", () => {
		assert.equal(p.parse("୩ ଜହନ୍‌ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("୩. ଜହନ୍‌ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (gaq)", () => {
		const samples = [
			"୩ ଜହନ୍‌ 1:1",
			"୩. ଜହନ୍‌ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (gaq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (gaq)", () => {
		assert.equal(p.parse("ଜହନ୍‌ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (gaq)", () => {
		const samples = [
			"ଜହନ୍‌ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (gaq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (gaq)", () => {
		assert.equal(p.parse("ପ୍ରେରିତ୍‌ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (gaq)", () => {
		const samples = [
			"ପ୍ରେରିତ୍‌ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (gaq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (gaq)", () => {
		assert.equal(p.parse("ରମିୟ 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (gaq)", () => {
		const samples = [
			"ରମିୟ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (gaq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (gaq)", () => {
		assert.equal(p.parse("୧ କରିନ୍‌ତିୟ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("୧. କରିନ୍‌ତିୟ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (gaq)", () => {
		const samples = [
			"୧ କରିନ୍‌ତିୟ 1:1",
			"୧. କରିନ୍‌ତିୟ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (gaq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (gaq)", () => {
		assert.equal(p.parse("୨ କରିନ୍‌ତିୟ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("୨. କରିନ୍‌ତିୟ 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (gaq)", () => {
		const samples = [
			"୨ କରିନ୍‌ତିୟ 1:1",
			"୨. କରିନ୍‌ତିୟ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (gaq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (gaq)", () => {
		assert.equal(p.parse("କଲସିୟ 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (gaq)", () => {
		const samples = [
			"କଲସିୟ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (gaq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (gaq)", () => {
		assert.equal(p.parse("ଗାଲାତିୟ 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (gaq)", () => {
		const samples = [
			"ଗାଲାତିୟ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (gaq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (gaq)", () => {
		assert.equal(p.parse("ଏପିସିୟ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (gaq)", () => {
		const samples = [
			"ଏପିସିୟ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (gaq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (gaq)", () => {
		assert.equal(p.parse("ପିଲିପିୟ 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (gaq)", () => {
		const samples = [
			"ପିଲିପିୟ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (gaq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (gaq)", () => {
		assert.equal(p.parse("୧ ତେସଲନିକିୟ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("୧. ତେସଲନିକିୟ 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (gaq)", () => {
		const samples = [
			"୧ ତେସଲନିକିୟ 1:1",
			"୧. ତେସଲନିକିୟ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (gaq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (gaq)", () => {
		assert.equal(p.parse("୨ ତେସଲନିକିୟ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("୨. ତେସଲନିକିୟ 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (gaq)", () => {
		const samples = [
			"୨ ତେସଲନିକିୟ 1:1",
			"୨. ତେସଲନିକିୟ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (gaq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (gaq)", () => {
		assert.equal(p.parse("୧ ତିମତି 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("୧. ତିମତି 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (gaq)", () => {
		const samples = [
			"୧ ତିମତି 1:1",
			"୧. ତିମତି 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (gaq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (gaq)", () => {
		assert.equal(p.parse("୨ ତିମତି 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("୨. ତିମତି 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (gaq)", () => {
		const samples = [
			"୨ ତିମତି 1:1",
			"୨. ତିମତି 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (gaq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (gaq)", () => {
		assert.equal(p.parse("ତିତସ୍‌ 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (gaq)", () => {
		const samples = [
			"ତିତସ୍‌ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (gaq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (gaq)", () => {
		assert.equal(p.parse("ପିଲିମନ୍‌ 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (gaq)", () => {
		const samples = [
			"ପିଲିମନ୍‌ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (gaq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (gaq)", () => {
		assert.equal(p.parse("ଏବ୍‌ରି 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (gaq)", () => {
		const samples = [
			"ଏବ୍‌ରି 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (gaq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (gaq)", () => {
		assert.equal(p.parse("ଜାକୁବ୍‌ 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (gaq)", () => {
		const samples = [
			"ଜାକୁବ୍‌ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (gaq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (gaq)", () => {
		assert.equal(p.parse("୧ ପିତର୍‌ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("୧. ପିତର୍‌ 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (gaq)", () => {
		const samples = [
			"୧ ପିତର୍‌ 1:1",
			"୧. ପିତର୍‌ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (gaq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (gaq)", () => {
		assert.equal(p.parse("୨ ପିତର 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("୨. ପିତର 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (gaq)", () => {
		const samples = [
			"୨ ପିତର 1:1",
			"୨. ପିତର 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (gaq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (gaq)", () => {
		assert.equal(p.parse("ଜିଉଦା 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (gaq)", () => {
		const samples = [
			"ଜିଉଦା 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (gaq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (gaq)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("୧ ଜହନ୍‌ - ୩ ଜହନ୍‌").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("୧ ଜହନ୍‌ – ୩ ଜହନ୍‌").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("୧ ଜହନ୍‌ — ୩ ଜହନ୍‌").osis(), "1John.1-3John.1");
	});
});
