import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/vai.js";

describe("Localized book Rev (vai)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (vai)", () => {
		assert.equal(p.parse("ꕪꘋꕓ ꕞ ꖏ ꖷ ꖸ ꕀꕩ ꗘꘋ ꕞ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (vai)", () => {
		const samples = [
			"ꕪꘋꕓ ꕞ ꖏ ꖷ ꖸ ꕀꕩ ꗘꘋ ꕞ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (vai)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (vai)", () => {
		assert.equal(p.parse("ꕮꕊꔱꖳ 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (vai)", () => {
		const samples = [
			"ꕮꕊꔱꖳ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (vai)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (vai)", () => {
		assert.equal(p.parse("ꕮꕊꕃ 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (vai)", () => {
		const samples = [
			"ꕮꕊꕃ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (vai)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (vai)", () => {
		assert.equal(p.parse("ꖨꕃ 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (vai)", () => {
		const samples = [
			"ꖨꕃ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (vai)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (vai)", () => {
		assert.equal(p.parse("ꗘꘋ ꕞ ꕺꖃꔀ ꔖꔜꕯꕊ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (vai)", () => {
		const samples = [
			"ꗘꘋ ꕞ ꕺꖃꔀ ꔖꔜꕯꕊ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (vai)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (vai)", () => {
		assert.equal(p.parse("ꗘꘋ ꕞ ꕺꖃꔀ ꗱꕞꕯꕊ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (vai)", () => {
		const samples = [
			"ꗘꘋ ꕞ ꕺꖃꔀ ꗱꕞꕯꕊ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (vai)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (vai)", () => {
		assert.equal(p.parse("ꗘꘋ ꕞ ꕺꖃꔀ ꕢꕔꕯꕊ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (vai)", () => {
		const samples = [
			"ꗘꘋ ꕞ ꕺꖃꔀ ꕢꕔꕯꕊ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (vai)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (vai)", () => {
		assert.equal(p.parse("ꗘꘋ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (vai)", () => {
		const samples = [
			"ꗘꘋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (vai)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (vai)", () => {
		assert.equal(p.parse("ꔎꖫꘂ ꖸꕊ ꕮ ꖏꔀ ꖸ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (vai)", () => {
		const samples = [
			"ꔎꖫꘂ ꖸꕊ ꕮ ꖏꔀ ꖸ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (vai)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (vai)", () => {
		assert.equal(p.parse("ꖃꕱꘋ ꕺꖃꔀ 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (vai)", () => {
		const samples = [
			"ꖃꕱꘋ ꕺꖃꔀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (vai)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (vai)", () => {
		assert.equal(p.parse("ꗛꔷꘋꔳ ꕺꖃꔀ ꔖꔜꕯꕊ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (vai)", () => {
		const samples = [
			"ꗛꔷꘋꔳ ꕺꖃꔀ ꔖꔜꕯꕊ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (vai)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (vai)", () => {
		assert.equal(p.parse("ꗛꔷꘋꔳ ꕺꖃꔀ ꗱꕞꕯꕊ 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (vai)", () => {
		const samples = [
			"ꗛꔷꘋꔳ ꕺꖃꔀ ꗱꕞꕯꕊ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (vai)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (vai)", () => {
		assert.equal(p.parse("ꗛꗏꕢꔤ ꕺꖃꔀ 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (vai)", () => {
		const samples = [
			"ꗛꗏꕢꔤ ꕺꖃꔀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (vai)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (vai)", () => {
		assert.equal(p.parse("ꕭꔒꔳꕩ ꕺꖃꔀ 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (vai)", () => {
		const samples = [
			"ꕭꔒꔳꕩ ꕺꖃꔀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (vai)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (vai)", () => {
		assert.equal(p.parse("ꗡꕘꕢ ꕺꖃꔀ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (vai)", () => {
		const samples = [
			"ꗡꕘꕢ ꕺꖃꔀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (vai)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (vai)", () => {
		assert.equal(p.parse("ꔱꔷꕐꔤ ꕺꖃꔀ 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (vai)", () => {
		const samples = [
			"ꔱꔷꕐꔤ ꕺꖃꔀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (vai)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (vai)", () => {
		assert.equal(p.parse("ꗳꕢꖃꕇꕪ ꕺꖃꔀ ꔖꔜꕯꕊ 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (vai)", () => {
		const samples = [
			"ꗳꕢꖃꕇꕪ ꕺꖃꔀ ꔖꔜꕯꕊ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (vai)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (vai)", () => {
		assert.equal(p.parse("ꗳꕢꖃꕇꕪ ꕺꖃꔀ ꗱꕞꕯꕊ 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (vai)", () => {
		const samples = [
			"ꗳꕢꖃꕇꕪ ꕺꖃꔀ ꗱꕞꕯꕊ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (vai)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (vai)", () => {
		assert.equal(p.parse("ꔳꗞꔎ ꕺꖃꔀ ꔖꔜꕯꕊ 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (vai)", () => {
		const samples = [
			"ꔳꗞꔎ ꕺꖃꔀ ꔖꔜꕯꕊ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (vai)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (vai)", () => {
		assert.equal(p.parse("ꔳꗞꔎ ꕺꖃꔀ ꗱꕞꕯꕊ 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (vai)", () => {
		const samples = [
			"ꔳꗞꔎ ꕺꖃꔀ ꗱꕞꕯꕊ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (vai)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (vai)", () => {
		assert.equal(p.parse("ꕚꔤꕚꔻ ꕺꖃꔀ 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (vai)", () => {
		const samples = [
			"ꕚꔤꕚꔻ ꕺꖃꔀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (vai)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (vai)", () => {
		assert.equal(p.parse("ꔱꔒꗞꘋ ꕺꖃꔀ 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (vai)", () => {
		const samples = [
			"ꔱꔒꗞꘋ ꕺꖃꔀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (vai)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (vai)", () => {
		assert.equal(p.parse("ꕑꕇꔻꕞꔤꕞ ꕺꖃꔀ 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (vai)", () => {
		const samples = [
			"ꕑꕇꔻꕞꔤꕞ ꕺꖃꔀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (vai)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (vai)", () => {
		assert.equal(p.parse("ꔛꕆꔻ 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (vai)", () => {
		const samples = [
			"ꔛꕆꔻ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (vai)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (vai)", () => {
		assert.equal(p.parse("ꔪꗳ ꕞ ꕺꖃꔀ ꔖꔜꕯꕊ 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (vai)", () => {
		const samples = [
			"ꔪꗳ ꕞ ꕺꖃꔀ ꔖꔜꕯꕊ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (vai)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (vai)", () => {
		assert.equal(p.parse("ꔪꗳ ꕞ ꕺꖃꔀ ꗱꕞꕯꕊ 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (vai)", () => {
		const samples = [
			"ꔪꗳ ꕞ ꕺꖃꔀ ꗱꕞꕯꕊ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (vai)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (vai)", () => {
		assert.equal(p.parse("ꖱꖕ 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (vai)", () => {
		const samples = [
			"ꖱꖕ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (vai)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (vai)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("ꗘꘋ ꕞ ꕺꖃꔀ ꔖꔜꕯꕊ - ꗘꘋ ꕞ ꕺꖃꔀ ꕢꕔꕯꕊ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("ꗘꘋ ꕞ ꕺꖃꔀ ꔖꔜꕯꕊ – ꗘꘋ ꕞ ꕺꖃꔀ ꕢꕔꕯꕊ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("ꗘꘋ ꕞ ꕺꖃꔀ ꔖꔜꕯꕊ — ꗘꘋ ꕞ ꕺꖃꔀ ꕢꕔꕯꕊ").osis(), "1John.1-3John.1");
	});
});
