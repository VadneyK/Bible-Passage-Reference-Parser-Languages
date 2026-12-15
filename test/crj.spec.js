import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/crj.js";

describe("Localized book Rev (crj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (crj)", () => {
		assert.equal(p.parse("ᒋᔅᒉᔨᐦᑖᑯᐦᑖᒉᐎᓐ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Revelation 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Rev 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (crj)", () => {
		const samples = [
			"ᒋᔅᒉᔨᐦᑖᑯᐦᑖᒉᐎᓐ 1:1",
			"Revelation 1:1",
			"Rev 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (crj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (crj)", () => {
		assert.equal(p.parse("Matthew 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("ᒫᑎᔫ 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (crj)", () => {
		const samples = [
			"Matthew 1:1",
			"Mat 1:1",
			"ᒫᑎᔫ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (crj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (crj)", () => {
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mrk 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("ᒫᕐᒃ 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (crj)", () => {
		const samples = [
			"Mark 1:1",
			"Mrk 1:1",
			"ᒫᕐᒃ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (crj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (crj)", () => {
		assert.equal(p.parse("Luke 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("ᓘᒃ 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (crj)", () => {
		const samples = [
			"Luke 1:1",
			"Luk 1:1",
			"ᓘᒃ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (crj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (crj)", () => {
		assert.equal(p.parse("3 John 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("ᓂᔥᑐ ᒞᓐ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Jn 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (crj)", () => {
		const samples = [
			"3 John 1:1",
			"ᓂᔥᑐ ᒞᓐ 1:1",
			"3 Jn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (crj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (crj)", () => {
		assert.equal(p.parse("1 John 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Jn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 ᒞᓐ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. John 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. ᒞᓐ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("ᓃᔥᑕᒻ John 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("ᓃᔥᑕᒻ Jn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("ᓃᔥᑕᒻ ᒞᓐ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("ᓃᔥᑕᒻ. John 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("ᓃᔥᑕᒻ. Jn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("ᓃᔥᑕᒻ. ᒞᓐ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (crj)", () => {
		const samples = [
			"1 John 1:1",
			"1 Jn 1:1",
			"1 ᒞᓐ 1:1",
			"1. John 1:1",
			"1. Jn 1:1",
			"1. ᒞᓐ 1:1",
			"ᓃᔥᑕᒻ John 1:1",
			"ᓃᔥᑕᒻ Jn 1:1",
			"ᓃᔥᑕᒻ ᒞᓐ 1:1",
			"ᓃᔥᑕᒻ. John 1:1",
			"ᓃᔥᑕᒻ. Jn 1:1",
			"ᓃᔥᑕᒻ. ᒞᓐ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (crj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (crj)", () => {
		assert.equal(p.parse("2 John 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Jn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 ᒞᓐ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. John 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. ᒞᓐ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("ᓃᔓ John 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("ᓃᔓ Jn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("ᓃᔓ ᒞᓐ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("ᓃᔓ. John 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("ᓃᔓ. Jn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("ᓃᔓ. ᒞᓐ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (crj)", () => {
		const samples = [
			"2 John 1:1",
			"2 Jn 1:1",
			"2 ᒞᓐ 1:1",
			"2. John 1:1",
			"2. Jn 1:1",
			"2. ᒞᓐ 1:1",
			"ᓃᔓ John 1:1",
			"ᓃᔓ Jn 1:1",
			"ᓃᔓ ᒞᓐ 1:1",
			"ᓃᔓ. John 1:1",
			"ᓃᔓ. Jn 1:1",
			"ᓃᔓ. ᒞᓐ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (crj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (crj)", () => {
		assert.equal(p.parse("John 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jhn 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ᒞᓐ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (crj)", () => {
		const samples = [
			"John 1:1",
			"Jhn 1:1",
			"ᒞᓐ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (crj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (crj)", () => {
		assert.equal(p.parse("ᐊᐸᔅᑕᓚᒡ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Acts 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Act 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (crj)", () => {
		const samples = [
			"ᐊᐸᔅᑕᓚᒡ 1:1",
			"Acts 1:1",
			"Act 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (crj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (crj)", () => {
		assert.equal(p.parse("Romans 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("ᕎᒪᓐ 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (crj)", () => {
		const samples = [
			"Romans 1:1",
			"Rom 1:1",
			"ᕎᒪᓐ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (crj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (crj)", () => {
		assert.equal(p.parse("1 Corinthians 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 ᑯᕆᓐᑎᔭᓐ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Cor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Corinthians 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. ᑯᕆᓐᑎᔭᓐ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Cor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("ᓃᔥᑕᒻ Corinthians 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("ᓃᔥᑕᒻ ᑯᕆᓐᑎᔭᓐ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("ᓃᔥᑕᒻ Cor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("ᓃᔥᑕᒻ. Corinthians 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("ᓃᔥᑕᒻ. ᑯᕆᓐᑎᔭᓐ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("ᓃᔥᑕᒻ. Cor 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (crj)", () => {
		const samples = [
			"1 Corinthians 1:1",
			"1 ᑯᕆᓐᑎᔭᓐ 1:1",
			"1 Cor 1:1",
			"1. Corinthians 1:1",
			"1. ᑯᕆᓐᑎᔭᓐ 1:1",
			"1. Cor 1:1",
			"ᓃᔥᑕᒻ Corinthians 1:1",
			"ᓃᔥᑕᒻ ᑯᕆᓐᑎᔭᓐ 1:1",
			"ᓃᔥᑕᒻ Cor 1:1",
			"ᓃᔥᑕᒻ. Corinthians 1:1",
			"ᓃᔥᑕᒻ. ᑯᕆᓐᑎᔭᓐ 1:1",
			"ᓃᔥᑕᒻ. Cor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (crj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (crj)", () => {
		assert.equal(p.parse("2 Corinthians 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 ᑯᕆᓐᑎᔭᓐ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Cor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Corinthians 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. ᑯᕆᓐᑎᔭᓐ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Cor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("ᓃᔓ Corinthians 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("ᓃᔓ ᑯᕆᓐᑎᔭᓐ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("ᓃᔓ Cor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("ᓃᔓ. Corinthians 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("ᓃᔓ. ᑯᕆᓐᑎᔭᓐ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("ᓃᔓ. Cor 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (crj)", () => {
		const samples = [
			"2 Corinthians 1:1",
			"2 ᑯᕆᓐᑎᔭᓐ 1:1",
			"2 Cor 1:1",
			"2. Corinthians 1:1",
			"2. ᑯᕆᓐᑎᔭᓐ 1:1",
			"2. Cor 1:1",
			"ᓃᔓ Corinthians 1:1",
			"ᓃᔓ ᑯᕆᓐᑎᔭᓐ 1:1",
			"ᓃᔓ Cor 1:1",
			"ᓃᔓ. Corinthians 1:1",
			"ᓃᔓ. ᑯᕆᓐᑎᔭᓐ 1:1",
			"ᓃᔓ. Cor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (crj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (crj)", () => {
		assert.equal(p.parse("Colossians 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("ᑯᓨᓯᔭᓐ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Col 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (crj)", () => {
		const samples = [
			"Colossians 1:1",
			"ᑯᓨᓯᔭᓐ 1:1",
			"Col 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (crj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (crj)", () => {
		assert.equal(p.parse("Galatians 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("ᑲᓓᔑᔭᓐ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (crj)", () => {
		const samples = [
			"Galatians 1:1",
			"ᑲᓓᔑᔭᓐ 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (crj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (crj)", () => {
		assert.equal(p.parse("Ephesians 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ᐃᐲᓯᔭᓐ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Eph 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (crj)", () => {
		const samples = [
			"Ephesians 1:1",
			"ᐃᐲᓯᔭᓐ 1:1",
			"Eph 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (crj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (crj)", () => {
		assert.equal(p.parse("Philippians 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ᐱᓕᐱᔭᓐ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Plp 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (crj)", () => {
		const samples = [
			"Philippians 1:1",
			"ᐱᓕᐱᔭᓐ 1:1",
			"Plp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (crj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (crj)", () => {
		assert.equal(p.parse("1 Thessalonians 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 ᑌᓴᓨᓂᔭᓐ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Th 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Thessalonians 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. ᑌᓴᓨᓂᔭᓐ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Th 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("ᓃᔥᑕᒻ Thessalonians 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("ᓃᔥᑕᒻ ᑌᓴᓨᓂᔭᓐ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("ᓃᔥᑕᒻ Th 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("ᓃᔥᑕᒻ. Thessalonians 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("ᓃᔥᑕᒻ. ᑌᓴᓨᓂᔭᓐ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("ᓃᔥᑕᒻ. Th 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (crj)", () => {
		const samples = [
			"1 Thessalonians 1:1",
			"1 ᑌᓴᓨᓂᔭᓐ 1:1",
			"1 Th 1:1",
			"1. Thessalonians 1:1",
			"1. ᑌᓴᓨᓂᔭᓐ 1:1",
			"1. Th 1:1",
			"ᓃᔥᑕᒻ Thessalonians 1:1",
			"ᓃᔥᑕᒻ ᑌᓴᓨᓂᔭᓐ 1:1",
			"ᓃᔥᑕᒻ Th 1:1",
			"ᓃᔥᑕᒻ. Thessalonians 1:1",
			"ᓃᔥᑕᒻ. ᑌᓴᓨᓂᔭᓐ 1:1",
			"ᓃᔥᑕᒻ. Th 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (crj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (crj)", () => {
		assert.equal(p.parse("2 Thessalonians 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 ᑌᓴᓨᓂᔭᓐ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Th 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Thessalonians 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. ᑌᓴᓨᓂᔭᓐ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Th 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("ᓃᔓ Thessalonians 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("ᓃᔓ ᑌᓴᓨᓂᔭᓐ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("ᓃᔓ Th 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("ᓃᔓ. Thessalonians 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("ᓃᔓ. ᑌᓴᓨᓂᔭᓐ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("ᓃᔓ. Th 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (crj)", () => {
		const samples = [
			"2 Thessalonians 1:1",
			"2 ᑌᓴᓨᓂᔭᓐ 1:1",
			"2 Th 1:1",
			"2. Thessalonians 1:1",
			"2. ᑌᓴᓨᓂᔭᓐ 1:1",
			"2. Th 1:1",
			"ᓃᔓ Thessalonians 1:1",
			"ᓃᔓ ᑌᓴᓨᓂᔭᓐ 1:1",
			"ᓃᔓ Th 1:1",
			"ᓃᔓ. Thessalonians 1:1",
			"ᓃᔓ. ᑌᓴᓨᓂᔭᓐ 1:1",
			"ᓃᔓ. Th 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (crj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (crj)", () => {
		assert.equal(p.parse("1 Timothy 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 ᑎᒧᑏ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Ti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timothy 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. ᑎᒧᑏ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Ti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("ᓃᔥᑕᒻ Timothy 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("ᓃᔥᑕᒻ ᑎᒧᑏ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("ᓃᔥᑕᒻ Ti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("ᓃᔥᑕᒻ. Timothy 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("ᓃᔥᑕᒻ. ᑎᒧᑏ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("ᓃᔥᑕᒻ. Ti 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (crj)", () => {
		const samples = [
			"1 Timothy 1:1",
			"1 ᑎᒧᑏ 1:1",
			"1 Ti 1:1",
			"1. Timothy 1:1",
			"1. ᑎᒧᑏ 1:1",
			"1. Ti 1:1",
			"ᓃᔥᑕᒻ Timothy 1:1",
			"ᓃᔥᑕᒻ ᑎᒧᑏ 1:1",
			"ᓃᔥᑕᒻ Ti 1:1",
			"ᓃᔥᑕᒻ. Timothy 1:1",
			"ᓃᔥᑕᒻ. ᑎᒧᑏ 1:1",
			"ᓃᔥᑕᒻ. Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (crj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (crj)", () => {
		assert.equal(p.parse("2 Timothy 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 ᑎᒧᑏ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Ti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timothy 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. ᑎᒧᑏ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Ti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("ᓃᔓ Timothy 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("ᓃᔓ ᑎᒧᑏ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("ᓃᔓ Ti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("ᓃᔓ. Timothy 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("ᓃᔓ. ᑎᒧᑏ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("ᓃᔓ. Ti 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (crj)", () => {
		const samples = [
			"2 Timothy 1:1",
			"2 ᑎᒧᑏ 1:1",
			"2 Ti 1:1",
			"2. Timothy 1:1",
			"2. ᑎᒧᑏ 1:1",
			"2. Ti 1:1",
			"ᓃᔓ Timothy 1:1",
			"ᓃᔓ ᑎᒧᑏ 1:1",
			"ᓃᔓ Ti 1:1",
			"ᓃᔓ. Timothy 1:1",
			"ᓃᔓ. ᑎᒧᑏ 1:1",
			"ᓃᔓ. Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (crj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (crj)", () => {
		assert.equal(p.parse("Titus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("ᑕᐃᑕᔅ 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (crj)", () => {
		const samples = [
			"Titus 1:1",
			"ᑕᐃᑕᔅ 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (crj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (crj)", () => {
		assert.equal(p.parse("Philemon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ᐹᐃᓖᒪᓐ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Phm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (crj)", () => {
		const samples = [
			"Philemon 1:1",
			"ᐹᐃᓖᒪᓐ 1:1",
			"Phm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (crj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (crj)", () => {
		assert.equal(p.parse("Hebrews 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ᐦᐄᑉᕈᐗ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (crj)", () => {
		const samples = [
			"Hebrews 1:1",
			"ᐦᐄᑉᕈᐗ 1:1",
			"Heb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (crj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (crj)", () => {
		assert.equal(p.parse("James 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jas 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ᒉᒥᔅ 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (crj)", () => {
		const samples = [
			"James 1:1",
			"Jas 1:1",
			"ᒉᒥᔅ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (crj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (crj)", () => {
		assert.equal(p.parse("1 Peter 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 ᐲᑕᕐ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pe 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Peter 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. ᐲᑕᕐ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pe 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("ᓃᔥᑕᒻ Peter 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("ᓃᔥᑕᒻ ᐲᑕᕐ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("ᓃᔥᑕᒻ Pe 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("ᓃᔥᑕᒻ. Peter 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("ᓃᔥᑕᒻ. ᐲᑕᕐ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("ᓃᔥᑕᒻ. Pe 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (crj)", () => {
		const samples = [
			"1 Peter 1:1",
			"1 ᐲᑕᕐ 1:1",
			"1 Pe 1:1",
			"1. Peter 1:1",
			"1. ᐲᑕᕐ 1:1",
			"1. Pe 1:1",
			"ᓃᔥᑕᒻ Peter 1:1",
			"ᓃᔥᑕᒻ ᐲᑕᕐ 1:1",
			"ᓃᔥᑕᒻ Pe 1:1",
			"ᓃᔥᑕᒻ. Peter 1:1",
			"ᓃᔥᑕᒻ. ᐲᑕᕐ 1:1",
			"ᓃᔥᑕᒻ. Pe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (crj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (crj)", () => {
		assert.equal(p.parse("2 Peter 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 ᐲᑕᕐ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pe 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Peter 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. ᐲᑕᕐ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pe 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("ᓃᔓ Peter 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("ᓃᔓ ᐲᑕᕐ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("ᓃᔓ Pe 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("ᓃᔓ. Peter 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("ᓃᔓ. ᐲᑕᕐ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("ᓃᔓ. Pe 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (crj)", () => {
		const samples = [
			"2 Peter 1:1",
			"2 ᐲᑕᕐ 1:1",
			"2 Pe 1:1",
			"2. Peter 1:1",
			"2. ᐲᑕᕐ 1:1",
			"2. Pe 1:1",
			"ᓃᔓ Peter 1:1",
			"ᓃᔓ ᐲᑕᕐ 1:1",
			"ᓃᔓ Pe 1:1",
			"ᓃᔓ. Peter 1:1",
			"ᓃᔓ. ᐲᑕᕐ 1:1",
			"ᓃᔓ. Pe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (crj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (crj)", () => {
		assert.equal(p.parse("Jude 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jud 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("ᒎᑦ 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (crj)", () => {
		const samples = [
			"Jude 1:1",
			"Jud 1:1",
			"ᒎᑦ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (crj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (crj)", () => {
		assert.equal(p.parse("Titus 1:1 - 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Titus 1:1 – 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Titus 1:1 — 2").osis(), "Titus.1.1-Titus.1.2");
	});
});
describe("Parser helper should handle chapters (crj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (crj)", () => {
		assert.equal(p.parse("Titus 1:1, chapter 2").osis(), "Titus.1.1,Titus.2");
	});
});
describe("Parser helper should handle 'ff' (crj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'ff' (crj)", () => {
		assert.equal(p.parse("Rev 3ff, 4:2ff").osis(), "Rev.3-Rev.22,Rev.4.2-Rev.4.11");
	});
});
describe("Parser helper should handle book ranges (crj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (crj)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 John - 3 John").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 John – 3 John").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 John — 3 John").osis(), "1John.1-3John.1");
	});
});
