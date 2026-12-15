import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/mis.js";

describe("Localized book Rev (mis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (mis)", () => {
		assert.equal(p.parse("தரிசன. 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("தரிசன 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (mis)", () => {
		const samples = [
			"தரிசன. 1:1",
			"தரிசன 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (mis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (mis)", () => {
		assert.equal(p.parse("மத்தாயி 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (mis)", () => {
		const samples = [
			"மத்தாயி 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (mis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (mis)", () => {
		assert.equal(p.parse("மாற்கு. 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("மாற்கு 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (mis)", () => {
		const samples = [
			"மாற்கு. 1:1",
			"மாற்கு 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (mis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (mis)", () => {
		assert.equal(p.parse("லூக்கா 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("லூக். 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (mis)", () => {
		const samples = [
			"லூக்கா 1:1",
			"லூக். 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (mis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (mis)", () => {
		assert.equal(p.parse("1 யோவானு. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 யோவானு 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. யோவானு. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. யோவானு 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (mis)", () => {
		const samples = [
			"1 யோவானு. 1:1",
			"1 யோவானு 1:1",
			"1. யோவானு. 1:1",
			"1. யோவானு 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (mis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (mis)", () => {
		assert.equal(p.parse("2 யோவானு. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 யோவானு 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. யோவானு. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. யோவானு 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (mis)", () => {
		const samples = [
			"2 யோவானு. 1:1",
			"2 யோவானு 1:1",
			"2. யோவானு. 1:1",
			"2. யோவானு 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (mis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (mis)", () => {
		assert.equal(p.parse("3 யோவானு. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 யோவானு 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. யோவானு. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. யோவானு 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (mis)", () => {
		const samples = [
			"3 யோவானு. 1:1",
			"3 யோவானு 1:1",
			"3. யோவானு. 1:1",
			"3. யோவானு 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (mis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (mis)", () => {
		assert.equal(p.parse("யோவானு. 1:1").osis(), "John.1.1");
		assert.equal(p.parse("யோவானு 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (mis)", () => {
		const samples = [
			"யோவானு. 1:1",
			"யோவானு 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (mis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (mis)", () => {
		assert.equal(p.parse("அப்போஸ்தலம்மாரு 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("அப். 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (mis)", () => {
		const samples = [
			"அப்போஸ்தலம்மாரு 1:1",
			"அப். 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (mis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (mis)", () => {
		assert.equal(p.parse("ரோமாக்காரு 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("ரோமா. 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (mis)", () => {
		const samples = [
			"ரோமாக்காரு 1:1",
			"ரோமா. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (mis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (mis)", () => {
		assert.equal(p.parse("1 கொரிந்தி 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 கொரி. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. கொரிந்தி 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. கொரி. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (mis)", () => {
		const samples = [
			"1 கொரிந்தி 1:1",
			"1 கொரி. 1:1",
			"1. கொரிந்தி 1:1",
			"1. கொரி. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (mis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (mis)", () => {
		assert.equal(p.parse("2 கொரிந்தி 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 கொரி. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. கொரிந்தி 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. கொரி. 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (mis)", () => {
		const samples = [
			"2 கொரிந்தி 1:1",
			"2 கொரி. 1:1",
			"2. கொரிந்தி 1:1",
			"2. கொரி. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (mis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (mis)", () => {
		assert.equal(p.parse("கொலோசிக்காரு 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("கொலோசி. 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (mis)", () => {
		const samples = [
			"கொலோசிக்காரு 1:1",
			"கொலோசி. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (mis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (mis)", () => {
		assert.equal(p.parse("கலாத்தி 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("கலா. 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (mis)", () => {
		const samples = [
			"கலாத்தி 1:1",
			"கலா. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (mis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (mis)", () => {
		assert.equal(p.parse("எபேசியம்மாரு 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("எபேசி. 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (mis)", () => {
		const samples = [
			"எபேசியம்மாரு 1:1",
			"எபேசி. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (mis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (mis)", () => {
		assert.equal(p.parse("பிலிப்பி 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("பிலி. 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (mis)", () => {
		const samples = [
			"பிலிப்பி 1:1",
			"பிலி. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (mis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (mis)", () => {
		assert.equal(p.parse("1 தெசலோனி 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 தெச. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. தெசலோனி 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. தெச. 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (mis)", () => {
		const samples = [
			"1 தெசலோனி 1:1",
			"1 தெச. 1:1",
			"1. தெசலோனி 1:1",
			"1. தெச. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (mis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (mis)", () => {
		assert.equal(p.parse("2 தெசலோனி 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 தெச. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. தெசலோனி 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. தெச. 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (mis)", () => {
		const samples = [
			"2 தெசலோனி 1:1",
			"2 தெச. 1:1",
			"2. தெசலோனி 1:1",
			"2. தெச. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (mis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (mis)", () => {
		assert.equal(p.parse("1 திமோத்தி 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 திமோ. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. திமோத்தி 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. திமோ. 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (mis)", () => {
		const samples = [
			"1 திமோத்தி 1:1",
			"1 திமோ. 1:1",
			"1. திமோத்தி 1:1",
			"1. திமோ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (mis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (mis)", () => {
		assert.equal(p.parse("2 திமோத்தி 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 திமோ. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. திமோத்தி 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. திமோ. 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (mis)", () => {
		const samples = [
			"2 திமோத்தி 1:1",
			"2 திமோ. 1:1",
			"2. திமோத்தி 1:1",
			"2. திமோ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (mis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (mis)", () => {
		assert.equal(p.parse("தீத்து. 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("தீத்து 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (mis)", () => {
		const samples = [
			"தீத்து. 1:1",
			"தீத்து 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (mis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (mis)", () => {
		assert.equal(p.parse("பிலேமோனு 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("பிலே. 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (mis)", () => {
		const samples = [
			"பிலேமோனு 1:1",
			"பிலே. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (mis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (mis)", () => {
		assert.equal(p.parse("எபிரெயம்மாரு 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("எபி. 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (mis)", () => {
		const samples = [
			"எபிரெயம்மாரு 1:1",
			"எபி. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (mis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (mis)", () => {
		assert.equal(p.parse("யாக்கோபு 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("யாக். 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (mis)", () => {
		const samples = [
			"யாக்கோபு 1:1",
			"யாக். 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (mis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (mis)", () => {
		assert.equal(p.parse("1 பேதுரு. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 பேதுரு 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. பேதுரு. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. பேதுரு 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (mis)", () => {
		const samples = [
			"1 பேதுரு. 1:1",
			"1 பேதுரு 1:1",
			"1. பேதுரு. 1:1",
			"1. பேதுரு 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (mis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (mis)", () => {
		assert.equal(p.parse("2 பேதுரு. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 பேதுரு 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. பேதுரு. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. பேதுரு 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (mis)", () => {
		const samples = [
			"2 பேதுரு. 1:1",
			"2 பேதுரு 1:1",
			"2. பேதுரு. 1:1",
			"2. பேதுரு 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (mis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (mis)", () => {
		assert.equal(p.parse("யூதா. 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("யூதா 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (mis)", () => {
		const samples = [
			"யூதா. 1:1",
			"யூதா 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (mis)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (mis)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 யோவானு. - 3 யோவானு.").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 யோவானு. – 3 யோவானு.").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 யோவானு. — 3 யோவானு.").osis(), "1John.1-3John.1");
	});
});
