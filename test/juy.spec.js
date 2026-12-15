import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/juy.js";

describe("Localized book Rev (juy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (juy)", () => {
		assert.equal(p.parse("ଅନବ୍‌ଜନାବର୍‌ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (juy)", () => {
		const samples = [
			"ଅନବ୍‌ଜନାବର୍‌ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (juy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (juy)", () => {
		assert.equal(p.parse("ମାତିଉ 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (juy)", () => {
		const samples = [
			"ମାତିଉ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (juy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (juy)", () => {
		assert.equal(p.parse("ମାର୍କ 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (juy)", () => {
		const samples = [
			"ମାର୍କ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (juy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (juy)", () => {
		assert.equal(p.parse("ଲୁକ 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (juy)", () => {
		const samples = [
			"ଲୁକ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (juy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (juy)", () => {
		assert.equal(p.parse("୧ ଜନ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("୧. ଜନ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (juy)", () => {
		const samples = [
			"୧ ଜନ 1:1",
			"୧. ଜନ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (juy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (juy)", () => {
		assert.equal(p.parse("୨ ଜନ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("୨. ଜନ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (juy)", () => {
		const samples = [
			"୨ ଜନ 1:1",
			"୨. ଜନ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (juy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (juy)", () => {
		assert.equal(p.parse("୩ ଜନ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("୩. ଜନ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (juy)", () => {
		const samples = [
			"୩ ଜନ 1:1",
			"୩. ଜନ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (juy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (juy)", () => {
		assert.equal(p.parse("ଜନ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (juy)", () => {
		const samples = [
			"ଜନ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (juy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (juy)", () => {
		assert.equal(p.parse("ଅନାପ୍ପାୟ୍‌ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (juy)", () => {
		const samples = [
			"ଅନାପ୍ପାୟ୍‌ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (juy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (juy)", () => {
		assert.equal(p.parse("ରୋମିଅ 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (juy)", () => {
		const samples = [
			"ରୋମିଅ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (juy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (juy)", () => {
		assert.equal(p.parse("୧ କରନ୍ତି 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("୧. କରନ୍ତି 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (juy)", () => {
		const samples = [
			"୧ କରନ୍ତି 1:1",
			"୧. କରନ୍ତି 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (juy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (juy)", () => {
		assert.equal(p.parse("୨ କରନ୍ତି 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("୨. କରନ୍ତି 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (juy)", () => {
		const samples = [
			"୨ କରନ୍ତି 1:1",
			"୨. କରନ୍ତି 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (juy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (juy)", () => {
		assert.equal(p.parse("କଲସି 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (juy)", () => {
		const samples = [
			"କଲସି 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (juy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (juy)", () => {
		assert.equal(p.parse("ଗାଲାତି 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (juy)", () => {
		const samples = [
			"ଗାଲାତି 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (juy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (juy)", () => {
		assert.equal(p.parse("ଏପିସି 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (juy)", () => {
		const samples = [
			"ଏପିସି 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (juy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (juy)", () => {
		assert.equal(p.parse("ପିଲିପି 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (juy)", () => {
		const samples = [
			"ପିଲିପି 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (juy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (juy)", () => {
		assert.equal(p.parse("୧ ତେସଲନିକି 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("୧. ତେସଲନିକି 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (juy)", () => {
		const samples = [
			"୧ ତେସଲନିକି 1:1",
			"୧. ତେସଲନିକି 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (juy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (juy)", () => {
		assert.equal(p.parse("୨ ତେସଲନିକି 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("୨. ତେସଲନିକି 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (juy)", () => {
		const samples = [
			"୨ ତେସଲନିକି 1:1",
			"୨. ତେସଲନିକି 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (juy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (juy)", () => {
		assert.equal(p.parse("୧ ତିମତି 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("୧. ତିମତି 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (juy)", () => {
		const samples = [
			"୧ ତିମତି 1:1",
			"୧. ତିମତି 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (juy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (juy)", () => {
		assert.equal(p.parse("୨ ତିମତି 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("୨. ତିମତି 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (juy)", () => {
		const samples = [
			"୨ ତିମତି 1:1",
			"୨. ତିମତି 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (juy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (juy)", () => {
		assert.equal(p.parse("ତିତସ 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (juy)", () => {
		const samples = [
			"ତିତସ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (juy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (juy)", () => {
		assert.equal(p.parse("ପିଲିମନ୍‌ 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (juy)", () => {
		const samples = [
			"ପିଲିମନ୍‌ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (juy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (juy)", () => {
		assert.equal(p.parse("ଏବ୍ରି 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (juy)", () => {
		const samples = [
			"ଏବ୍ରି 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (juy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (juy)", () => {
		assert.equal(p.parse("ଜାକୁବ 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (juy)", () => {
		const samples = [
			"ଜାକୁବ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (juy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (juy)", () => {
		assert.equal(p.parse("୧ ପିତ୍ର 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("୧. ପିତ୍ର 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (juy)", () => {
		const samples = [
			"୧ ପିତ୍ର 1:1",
			"୧. ପିତ୍ର 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (juy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (juy)", () => {
		assert.equal(p.parse("୨ ପିତ୍ର 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("୨. ପିତ୍ର 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (juy)", () => {
		const samples = [
			"୨ ପିତ୍ର 1:1",
			"୨. ପିତ୍ର 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (juy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (juy)", () => {
		assert.equal(p.parse("ଜିଉଦା 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (juy)", () => {
		const samples = [
			"ଜିଉଦା 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (juy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (juy)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("୧ ଜନ - ୩ ଜନ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("୧ ଜନ – ୩ ଜନ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("୧ ଜନ — ୩ ଜନ").osis(), "1John.1-3John.1");
	});
});
