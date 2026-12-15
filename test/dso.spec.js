import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/dso.js";

describe("Localized book Rev (dso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (dso)", () => {
		assert.equal(p.parse("ପର୍‌କାସିତ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (dso)", () => {
		const samples = [
			"ପର୍‌କାସିତ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (dso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (dso)", () => {
		assert.equal(p.parse("ମାତିଉ 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (dso)", () => {
		const samples = [
			"ମାତିଉ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (dso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (dso)", () => {
		assert.equal(p.parse("ମାର୍‌କ 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (dso)", () => {
		const samples = [
			"ମାର୍‌କ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (dso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (dso)", () => {
		assert.equal(p.parse("ଲୁକ୍‌ 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (dso)", () => {
		const samples = [
			"ଲୁକ୍‌ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (dso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (dso)", () => {
		assert.equal(p.parse("୧ ମ ଜଅନ୍‌ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("୧. ମ ଜଅନ୍‌ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("୧ମ ମ ଜଅନ୍‌ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("୧ମ. ମ ଜଅନ୍‌ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (dso)", () => {
		const samples = [
			"୧ ମ ଜଅନ୍‌ 1:1",
			"୧. ମ ଜଅନ୍‌ 1:1",
			"୧ମ ମ ଜଅନ୍‌ 1:1",
			"୧ମ. ମ ଜଅନ୍‌ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (dso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (dso)", () => {
		assert.equal(p.parse("୩ ୟ ଜଅନ୍‌ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (dso)", () => {
		const samples = [
			"୩ ୟ ଜଅନ୍‌ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (dso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (dso)", () => {
		assert.equal(p.parse("୨ ୟ ଜଅନ୍‌ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("୨. ୟ ଜଅନ୍‌ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("୨ୟ ୟ ଜଅନ୍‌ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("୨ୟ. ୟ ଜଅନ୍‌ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (dso)", () => {
		const samples = [
			"୨ ୟ ଜଅନ୍‌ 1:1",
			"୨. ୟ ଜଅନ୍‌ 1:1",
			"୨ୟ ୟ ଜଅନ୍‌ 1:1",
			"୨ୟ. ୟ ଜଅନ୍‌ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (dso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (dso)", () => {
		assert.equal(p.parse("ଜଅନ୍‌ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (dso)", () => {
		const samples = [
			"ଜଅନ୍‌ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (dso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (dso)", () => {
		assert.equal(p.parse("ପେରିତ୍‌ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (dso)", () => {
		const samples = [
			"ପେରିତ୍‌ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (dso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (dso)", () => {
		assert.equal(p.parse("ରମିୟ 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (dso)", () => {
		const samples = [
			"ରମିୟ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (dso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (dso)", () => {
		assert.equal(p.parse("୧ କରନ୍ତିୟ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("୧. କରନ୍ତିୟ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("୧ମ କରନ୍ତିୟ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("୧ମ. କରନ୍ତିୟ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (dso)", () => {
		const samples = [
			"୧ କରନ୍ତିୟ 1:1",
			"୧. କରନ୍ତିୟ 1:1",
			"୧ମ କରନ୍ତିୟ 1:1",
			"୧ମ. କରନ୍ତିୟ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (dso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (dso)", () => {
		assert.equal(p.parse("୨ କରନ୍ତିୟ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("୨. କରନ୍ତିୟ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("୨ୟ କରନ୍ତିୟ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("୨ୟ. କରନ୍ତିୟ 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (dso)", () => {
		const samples = [
			"୨ କରନ୍ତିୟ 1:1",
			"୨. କରନ୍ତିୟ 1:1",
			"୨ୟ କରନ୍ତିୟ 1:1",
			"୨ୟ. କରନ୍ତିୟ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (dso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (dso)", () => {
		assert.equal(p.parse("କଲସିଅ 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (dso)", () => {
		const samples = [
			"କଲସିଅ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (dso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (dso)", () => {
		assert.equal(p.parse("ଗାଲାତିୟ 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (dso)", () => {
		const samples = [
			"ଗାଲାତିୟ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (dso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (dso)", () => {
		assert.equal(p.parse("ଏପିସିୟ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (dso)", () => {
		const samples = [
			"ଏପିସିୟ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (dso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (dso)", () => {
		assert.equal(p.parse("ପିଲିପିୟ 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (dso)", () => {
		const samples = [
			"ପିଲିପିୟ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (dso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (dso)", () => {
		assert.equal(p.parse("୧ ତେସଲନିକିୟ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("୧. ତେସଲନିକିୟ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("୧ମ ତେସଲନିକିୟ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("୧ମ. ତେସଲନିକିୟ 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (dso)", () => {
		const samples = [
			"୧ ତେସଲନିକିୟ 1:1",
			"୧. ତେସଲନିକିୟ 1:1",
			"୧ମ ତେସଲନିକିୟ 1:1",
			"୧ମ. ତେସଲନିକିୟ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (dso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (dso)", () => {
		assert.equal(p.parse("୨ ତେସଲନିକିୟ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("୨. ତେସଲନିକିୟ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("୨ୟ ତେସଲନିକିୟ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("୨ୟ. ତେସଲନିକିୟ 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (dso)", () => {
		const samples = [
			"୨ ତେସଲନିକିୟ 1:1",
			"୨. ତେସଲନିକିୟ 1:1",
			"୨ୟ ତେସଲନିକିୟ 1:1",
			"୨ୟ. ତେସଲନିକିୟ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (dso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (dso)", () => {
		assert.equal(p.parse("୧ ତିମତି 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("୧. ତିମତି 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("୧ମ ତିମତି 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("୧ମ. ତିମତି 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (dso)", () => {
		const samples = [
			"୧ ତିମତି 1:1",
			"୧. ତିମତି 1:1",
			"୧ମ ତିମତି 1:1",
			"୧ମ. ତିମତି 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (dso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (dso)", () => {
		assert.equal(p.parse("୨ ତିମତି 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("୨. ତିମତି 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("୨ୟ ତିମତି 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("୨ୟ. ତିମତି 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (dso)", () => {
		const samples = [
			"୨ ତିମତି 1:1",
			"୨. ତିମତି 1:1",
			"୨ୟ ତିମତି 1:1",
			"୨ୟ. ତିମତି 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (dso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (dso)", () => {
		assert.equal(p.parse("ତିତସ୍‌ 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (dso)", () => {
		const samples = [
			"ତିତସ୍‌ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (dso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (dso)", () => {
		assert.equal(p.parse("ପିଲିମନ୍‌ 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (dso)", () => {
		const samples = [
			"ପିଲିମନ୍‌ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (dso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (dso)", () => {
		assert.equal(p.parse("ଏବ୍‌ରି 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (dso)", () => {
		const samples = [
			"ଏବ୍‌ରି 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (dso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (dso)", () => {
		assert.equal(p.parse("ଜାକୁବ 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (dso)", () => {
		const samples = [
			"ଜାକୁବ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (dso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (dso)", () => {
		assert.equal(p.parse("୧ ମ ପିତର୍‌ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("୧. ମ ପିତର୍‌ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("୧ମ ମ ପିତର୍‌ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("୧ମ. ମ ପିତର୍‌ 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (dso)", () => {
		const samples = [
			"୧ ମ ପିତର୍‌ 1:1",
			"୧. ମ ପିତର୍‌ 1:1",
			"୧ମ ମ ପିତର୍‌ 1:1",
			"୧ମ. ମ ପିତର୍‌ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (dso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (dso)", () => {
		assert.equal(p.parse("୨ ୟ ପିତର୍‌ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("୨. ୟ ପିତର୍‌ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("୨ୟ ୟ ପିତର୍‌ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("୨ୟ. ୟ ପିତର୍‌ 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (dso)", () => {
		const samples = [
			"୨ ୟ ପିତର୍‌ 1:1",
			"୨. ୟ ପିତର୍‌ 1:1",
			"୨ୟ ୟ ପିତର୍‌ 1:1",
			"୨ୟ. ୟ ପିତର୍‌ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (dso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (dso)", () => {
		assert.equal(p.parse("ଜିଉଦା 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (dso)", () => {
		const samples = [
			"ଜିଉଦା 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (dso)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (dso)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("୧ ମ ଜଅନ୍‌ - ୩ ୟ ଜଅନ୍‌").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("୧ ମ ଜଅନ୍‌ – ୩ ୟ ଜଅନ୍‌").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("୧ ମ ଜଅନ୍‌ — ୩ ୟ ଜଅନ୍‌").osis(), "1John.1-3John.1");
	});
});
