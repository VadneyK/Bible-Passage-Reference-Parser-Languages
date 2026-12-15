import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/kfi.js";

describe("Localized book Rev (kfi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (kfi)", () => {
		assert.equal(p.parse("வெளி. காரியகோளு 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("வெளி 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (kfi)", () => {
		const samples = [
			"வெளி. காரியகோளு 1:1",
			"வெளி 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (kfi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (kfi)", () => {
		assert.equal(p.parse("மத்தேயு 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (kfi)", () => {
		const samples = [
			"மத்தேயு 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (kfi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (kfi)", () => {
		assert.equal(p.parse("மாற்கு 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (kfi)", () => {
		const samples = [
			"மாற்கு 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (kfi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (kfi)", () => {
		assert.equal(p.parse("லூக்கா 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (kfi)", () => {
		const samples = [
			"லூக்கா 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (kfi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (kfi)", () => {
		assert.equal(p.parse("1 யோவானு 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. யோவானு 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (kfi)", () => {
		const samples = [
			"1 யோவானு 1:1",
			"1. யோவானு 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (kfi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (kfi)", () => {
		assert.equal(p.parse("2 யோவானு 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. யோவானு 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (kfi)", () => {
		const samples = [
			"2 யோவானு 1:1",
			"2. யோவானு 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (kfi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (kfi)", () => {
		assert.equal(p.parse("3 யோவானு 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. யோவானு 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (kfi)", () => {
		const samples = [
			"3 யோவானு 1:1",
			"3. யோவானு 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (kfi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (kfi)", () => {
		assert.equal(p.parse("யோவானு 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (kfi)", () => {
		const samples = [
			"யோவானு 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (kfi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (kfi)", () => {
		assert.equal(p.parse("வி.தூ. கெலசகோளு 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("வி.தூ.கெலசகோளு 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (kfi)", () => {
		const samples = [
			"வி.தூ. கெலசகோளு 1:1",
			"வி.தூ.கெலசகோளு 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (kfi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (kfi)", () => {
		assert.equal(p.parse("ரோமரு 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (kfi)", () => {
		const samples = [
			"ரோமரு 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (kfi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (kfi)", () => {
		assert.equal(p.parse("1 கொரிந்தியரு 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 கொரி 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. கொரிந்தியரு 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. கொரி 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (kfi)", () => {
		const samples = [
			"1 கொரிந்தியரு 1:1",
			"1 கொரி 1:1",
			"1. கொரிந்தியரு 1:1",
			"1. கொரி 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (kfi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (kfi)", () => {
		assert.equal(p.parse("2 கொரிந்தியரு 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 கொரி 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. கொரிந்தியரு 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. கொரி 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (kfi)", () => {
		const samples = [
			"2 கொரிந்தியரு 1:1",
			"2 கொரி 1:1",
			"2. கொரிந்தியரு 1:1",
			"2. கொரி 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (kfi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (kfi)", () => {
		assert.equal(p.parse("கொலோசெயரு 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (kfi)", () => {
		const samples = [
			"கொலோசெயரு 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (kfi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (kfi)", () => {
		assert.equal(p.parse("கலாத்தியரு 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (kfi)", () => {
		const samples = [
			"கலாத்தியரு 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (kfi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (kfi)", () => {
		assert.equal(p.parse("எபேசியரு 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (kfi)", () => {
		const samples = [
			"எபேசியரு 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (kfi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (kfi)", () => {
		assert.equal(p.parse("பிலிப்பியரு 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (kfi)", () => {
		const samples = [
			"பிலிப்பியரு 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (kfi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (kfi)", () => {
		assert.equal(p.parse("1 தெசலோனிக்கேயா 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 தெசலோனிகேயரு 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. தெசலோனிக்கேயா 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. தெசலோனிகேயரு 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (kfi)", () => {
		const samples = [
			"1 தெசலோனிக்கேயா 1:1",
			"1 தெசலோனிகேயரு 1:1",
			"1. தெசலோனிக்கேயா 1:1",
			"1. தெசலோனிகேயரு 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (kfi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (kfi)", () => {
		assert.equal(p.parse("2 தெசலோனிக்கேயா 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 தெசலோனிகேயரு 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. தெசலோனிக்கேயா 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. தெசலோனிகேயரு 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (kfi)", () => {
		const samples = [
			"2 தெசலோனிக்கேயா 1:1",
			"2 தெசலோனிகேயரு 1:1",
			"2. தெசலோனிக்கேயா 1:1",
			"2. தெசலோனிகேயரு 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (kfi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (kfi)", () => {
		assert.equal(p.parse("1 தீமோத்தேயு 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. தீமோத்தேயு 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (kfi)", () => {
		const samples = [
			"1 தீமோத்தேயு 1:1",
			"1. தீமோத்தேயு 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (kfi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (kfi)", () => {
		assert.equal(p.parse("2 தீமோத்தேயு 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. தீமோத்தேயு 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (kfi)", () => {
		const samples = [
			"2 தீமோத்தேயு 1:1",
			"2. தீமோத்தேயு 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (kfi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (kfi)", () => {
		assert.equal(p.parse("தீத்து 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (kfi)", () => {
		const samples = [
			"தீத்து 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (kfi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (kfi)", () => {
		assert.equal(p.parse("பிலேமோனு 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (kfi)", () => {
		const samples = [
			"பிலேமோனு 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (kfi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (kfi)", () => {
		assert.equal(p.parse("எபிரெயரு 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (kfi)", () => {
		const samples = [
			"எபிரெயரு 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (kfi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (kfi)", () => {
		assert.equal(p.parse("யாக்கோபு 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (kfi)", () => {
		const samples = [
			"யாக்கோபு 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (kfi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (kfi)", () => {
		assert.equal(p.parse("1 பேதுரு 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. பேதுரு 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (kfi)", () => {
		const samples = [
			"1 பேதுரு 1:1",
			"1. பேதுரு 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (kfi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (kfi)", () => {
		assert.equal(p.parse("2 பேதுரு 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. பேதுரு 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (kfi)", () => {
		const samples = [
			"2 பேதுரு 1:1",
			"2. பேதுரு 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (kfi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (kfi)", () => {
		assert.equal(p.parse("யூதா 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (kfi)", () => {
		const samples = [
			"யூதா 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (kfi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (kfi)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 யோவானு - 3 யோவானு").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 யோவானு – 3 யோவானு").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 யோவானு — 3 யோவானு").osis(), "1John.1-3John.1");
	});
});
