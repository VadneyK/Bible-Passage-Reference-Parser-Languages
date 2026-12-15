import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/iii.js";

describe("Localized book Rev (iii)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (iii)", () => {
		assert.equal(p.parse("ţ̦̔Ħ ŧŉ ųǒ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (iii)", () => {
		const samples = [
			"ţ̦̔Ħ ŧŉ ųǒ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (iii)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (iii)", () => {
		assert.equal(p.parse("ŭŋ Ť̟Ħ Ť̕ Ŵ̦ 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (iii)", () => {
		const samples = [
			"ŭŋ Ť̟Ħ Ť̕ Ŵ̦ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (iii)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (iii)", () => {
		assert.equal(p.parse("Ŭŋ ŧĦǑ Ť̕ Ŵ̦ 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (iii)", () => {
		const samples = [
			"Ŭŋ ŧĦǑ Ť̕ Ŵ̦ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (iii)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (iii)", () => {
		assert.equal(p.parse("Ŭǒ Ū̐ Ť̕ Ŵ̦ 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (iii)", () => {
		const samples = [
			"Ŭǒ Ū̐ Ť̕ Ŵ̦ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (iii)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (iii)", () => {
		assert.equal(p.parse("Źǒ Ũǎ Ťŕŋ ųǒ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (iii)", () => {
		const samples = [
			"Źǒ Ũǎ Ťŕŋ ųǒ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (iii)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (iii)", () => {
		assert.equal(p.parse("Źǒ Ũǎ Ṳ̊ ųǒ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (iii)", () => {
		const samples = [
			"Źǒ Ũǎ Ṳ̊ ųǒ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (iii)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (iii)", () => {
		assert.equal(p.parse("Źǒ Ũǎ ųǁ ųǒ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (iii)", () => {
		const samples = [
			"Źǒ Ũǎ ųǁ ųǒ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (iii)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (iii)", () => {
		assert.equal(p.parse("Źǒ Ũǎ Ť̕ Ŵ̦ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (iii)", () => {
		const samples = [
			"Źǒ Ũǎ Ť̕ Ŵ̦ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (iii)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (iii)", () => {
		assert.equal(p.parse("Ŵǐ Ŭ̗ Ů̕ ŧŵ Ūƹ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (iii)", () => {
		const samples = [
			"Ŵǐ Ŭ̗ Ů̕ ŧŵ Ūƹ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (iii)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (iii)", () => {
		assert.equal(p.parse("Ţǁ Ŭů Ůŧǒ Ŭů ŭǃ Ŷǁ Ŵħǁ Ť̕ Ťŕĺ ųǒ 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (iii)", () => {
		const samples = [
			"Ţǁ Ŭů Ůŧǒ Ŭů ŭǃ Ŷǁ Ŵħǁ Ť̕ Ťŕĺ ųǒ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (iii)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (iii)", () => {
		assert.equal(p.parse("Ţǁ Ŭůůŧǒ ŧ̥ Ŭũ Ůť̥ Ŷǁ Ŵħǁ Ť̕ Ťŕĺ Ṳ̙̄ ųǒ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (iii)", () => {
		const samples = [
			"Ţǁ Ŭůůŧǒ ŧ̥ Ŭũ Ůť̥ Ŷǁ Ŵħǁ Ť̕ Ťŕĺ Ṳ̙̄ ųǒ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (iii)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (iii)", () => {
		assert.equal(p.parse("Ţǁ Ŭů Ůūǒ ŧ̥ Ŭũ Ůť̥ Ŷǁ Ŵħǁ Ť̕ Ťŕĺ Ț̌ ųǒ 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (iii)", () => {
		const samples = [
			"Ţǁ Ŭů Ůūǒ ŧ̥ Ŭũ Ůť̥ Ŷǁ Ŵħǁ Ť̕ Ťŕĺ Ț̌ ųǒ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (iii)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (iii)", () => {
		assert.equal(p.parse("Ţǁ Ŭů Ůūǒ ŧ̥ Ŭů Ÿ̤ Ŷǁ Ŵħǁ Ť̕ Ťŕĺ ųǒ 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (iii)", () => {
		const samples = [
			"Ţǁ Ŭů Ůūǒ ŧ̥ Ŭů Ÿ̤ Ŷǁ Ŵħǁ Ť̕ Ťŕĺ ųǒ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (iii)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (iii)", () => {
		assert.equal(p.parse("Ţǁ Ŭůůūǒ Ū̐ Ŭ̗ Ťħǌ Ŷǁ Ŵħǁ Ť̕ Ťŕĺ ųǒ 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (iii)", () => {
		const samples = [
			"Ţǁ Ŭůůūǒ Ū̐ Ŭ̗ Ťħǌ Ŷǁ Ŵħǁ Ť̕ Ťŕĺ ųǒ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (iii)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (iii)", () => {
		assert.equal(p.parse("Ţǁ Ŭů Ůūǒ šǐ Ŧŵ ųǑŶǁ Ŵħǁ Ť̕ Ťŕĺ ųǒ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (iii)", () => {
		const samples = [
			"Ţǁ Ŭů Ůūǒ šǐ Ŧŵ ųǑŶǁ Ŵħǁ Ť̕ Ťŕĺ ųǒ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (iii)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (iii)", () => {
		assert.equal(p.parse("Ţǁ Ŭů Ůūǒ Ŧǆ Ŭǐ Ţǐ Ŷǁ Ŵħǁ Ť̕ Ťŕĺ ųǒ 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (iii)", () => {
		const samples = [
			"Ţǁ Ŭů Ůūǒ Ŧǆ Ŭǐ Ţǐ Ŷǁ Ŵħǁ Ť̕ Ťŕĺ ųǒ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (iii)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (iii)", () => {
		assert.equal(p.parse("Ţǁ Ŭů Ůūǒ Ťŕũŏ ųŋ Ŭů Ůũ Ū̐ Ŷǁ Ŵħǁ Ť̕ Ťŕĺ Ṳ̙̄ ųǒ 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (iii)", () => {
		const samples = [
			"Ţǁ Ŭů Ůūǒ Ťŕũŏ ųŋ Ŭů Ůũ Ū̐ Ŷǁ Ŵħǁ Ť̕ Ťŕĺ Ṳ̙̄ ųǒ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (iii)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (iii)", () => {
		assert.equal(p.parse("Ţǁ Ŭů Ůūƪ Ťŕũŏ ųŋ Ŭũ Ůũ Ū̐ Ŷǁ Ŵħǁ Ť̕ Ťŕĺ Ț̌ ųǒ 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (iii)", () => {
		const samples = [
			"Ţǁ Ŭů Ůūƪ Ťŕũŏ ųŋ Ŭũ Ůũ Ū̐ Ŷǁ Ŵħǁ Ť̕ Ťŕĺ Ț̌ ųǒ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (iii)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (iii)", () => {
		assert.equal(p.parse("Ţǁ Ŭůůūǒ Ťŕũ ŭǑ Ťħǌ Ť̕ Ťŕĺ Ṳ̙̄ ųǒ 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (iii)", () => {
		const samples = [
			"Ţǁ Ŭůůūǒ Ťŕũ ŭǑ Ťħǌ Ť̕ Ťŕĺ Ṳ̙̄ ųǒ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (iii)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (iii)", () => {
		assert.equal(p.parse("Ţǁ Ŭůůūǒ Ťŕũ ŭǑ Ťħǌ Ť̕ Ťŕĺ Ț̌ ųǒ 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (iii)", () => {
		const samples = [
			"Ţǁ Ŭůůūǒ Ťŕũ ŭǑ Ťħǌ Ť̕ Ťŕĺ Ț̌ ųǒ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (iii)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (iii)", () => {
		assert.equal(p.parse("Ţǁ Ŭů ŮūǑ Ťŕũ Ť̥Ť̕ Ťŕĺ ųǒ 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (iii)", () => {
		const samples = [
			"Ţǁ Ŭů ŮūǑ Ťŕũ Ť̥Ť̕ Ťŕĺ ųǒ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (iii)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (iii)", () => {
		assert.equal(p.parse("Ţǁ Ŭů ŮūǑ Ŧō Ŭǐ ŭŎ Ť̕ Ťŕĺ ųǒ 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (iii)", () => {
		const samples = [
			"Ţǁ Ŭů ŮūǑ Ŧō Ŭǐ ŭŎ Ť̕ Ťŕĺ ųǒ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (iii)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (iii)", () => {
		assert.equal(p.parse("Ÿ̤ Ţǀ Ŭœ ųǒ 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (iii)", () => {
		const samples = [
			"Ÿ̤ Ţǀ Ŭœ ųǒ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (iii)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (iii)", () => {
		assert.equal(p.parse("Źŋ ūǑ ųǒ 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (iii)", () => {
		const samples = [
			"Źŋ ūǑ ųǒ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (iii)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (iii)", () => {
		assert.equal(p.parse("Ţǐ Ťň Ṳ̙̄ ųǒ 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (iii)", () => {
		const samples = [
			"Ţǐ Ťň Ṳ̙̄ ųǒ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (iii)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (iii)", () => {
		assert.equal(p.parse("Ţǐ Ťǀ Ț̌ ųǒ 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (iii)", () => {
		const samples = [
			"Ţǐ Ťǀ Ț̌ ųǒ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (iii)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (iii)", () => {
		assert.equal(p.parse("Źř Ťǃ ųǒ 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (iii)", () => {
		const samples = [
			"Źř Ťǃ ųǒ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (iii)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (iii)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Źǒ Ũǎ Ťŕŋ ųǒ - Źǒ Ũǎ ųǁ ųǒ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Źǒ Ũǎ Ťŕŋ ųǒ – Źǒ Ũǎ ųǁ ųǒ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Źǒ Ũǎ Ťŕŋ ųǒ — Źǒ Ũǎ ųǁ ųǒ").osis(), "1John.1-3John.1");
	});
});
