import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/cop.js";

describe("Localized book Rev (cop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (cop)", () => {
		assert.equal(p.parse("Ϯⲁ̀ⲡⲟⲕⲁⲗⲩⲙⲯⲓⲥ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (cop)", () => {
		const samples = [
			"Ϯⲁ̀ⲡⲟⲕⲁⲗⲩⲙⲯⲓⲥ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (cop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (cop)", () => {
		assert.equal(p.parse("Ⲙⲁⲧⲑⲉⲟⲛ 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (cop)", () => {
		const samples = [
			"Ⲙⲁⲧⲑⲉⲟⲛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (cop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (cop)", () => {
		assert.equal(p.parse("Ⲙⲁⲣⲕⲟⲛ 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (cop)", () => {
		const samples = [
			"Ⲙⲁⲣⲕⲟⲛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (cop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (cop)", () => {
		assert.equal(p.parse("Ⲗⲟⲩⲕⲁⲛ 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (cop)", () => {
		const samples = [
			"Ⲗⲟⲩⲕⲁⲛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (cop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (cop)", () => {
		assert.equal(p.parse("Ⲓⲱⲁⲛⲛⲏⲥ ⲁ̅ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (cop)", () => {
		const samples = [
			"Ⲓⲱⲁⲛⲛⲏⲥ ⲁ̅ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (cop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (cop)", () => {
		assert.equal(p.parse("Ⲓⲱⲁⲛⲛⲏⲥ ⲃ̅ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (cop)", () => {
		const samples = [
			"Ⲓⲱⲁⲛⲛⲏⲥ ⲃ̅ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (cop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (cop)", () => {
		assert.equal(p.parse("Ⲓⲱⲁⲛⲛⲏⲥ ⲅ̅ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (cop)", () => {
		const samples = [
			"Ⲓⲱⲁⲛⲛⲏⲥ ⲅ̅ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (cop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (cop)", () => {
		assert.equal(p.parse("Ⲓⲱⲁⲛⲛⲏⲛ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (cop)", () => {
		const samples = [
			"Ⲓⲱⲁⲛⲛⲏⲛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (cop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (cop)", () => {
		assert.equal(p.parse("Ⲛⲓⲡ̀ⲣⲁⲝⲓⲥ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (cop)", () => {
		const samples = [
			"Ⲛⲓⲡ̀ⲣⲁⲝⲓⲥ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (cop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (cop)", () => {
		assert.equal(p.parse("Ⲡⲣⲟⲥ Ⲣⲱⲙⲉⲟⲥ 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (cop)", () => {
		const samples = [
			"Ⲡⲣⲟⲥ Ⲣⲱⲙⲉⲟⲥ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (cop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (cop)", () => {
		assert.equal(p.parse("Ⲡⲣⲟⲥ Ⲕⲟⲣⲓⲛⲑⲓⲟⲥ ⲁ̅ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (cop)", () => {
		const samples = [
			"Ⲡⲣⲟⲥ Ⲕⲟⲣⲓⲛⲑⲓⲟⲥ ⲁ̅ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (cop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (cop)", () => {
		assert.equal(p.parse("Ⲡⲣⲟⲥ Ⲕⲟⲣⲓⲛⲑⲓⲟⲥ ⲃ̅ 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (cop)", () => {
		const samples = [
			"Ⲡⲣⲟⲥ Ⲕⲟⲣⲓⲛⲑⲓⲟⲥ ⲃ̅ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (cop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (cop)", () => {
		assert.equal(p.parse("Ⲡⲣⲟⲥ Ⲕⲟⲕⲁⲥⲥⲓⲁⲥ 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (cop)", () => {
		const samples = [
			"Ⲡⲣⲟⲥ Ⲕⲟⲕⲁⲥⲥⲓⲁⲥ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (cop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (cop)", () => {
		assert.equal(p.parse("Ⲡⲣⲟⲥ Ⲅⲁⲕⲁⲧⲏⲥ 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (cop)", () => {
		const samples = [
			"Ⲡⲣⲟⲥ Ⲅⲁⲕⲁⲧⲏⲥ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (cop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (cop)", () => {
		assert.equal(p.parse("Ⲡⲣⲟⲥ Ⲉ̇ⲫⲉⲥⲓⲟⲩⲥ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (cop)", () => {
		const samples = [
			"Ⲡⲣⲟⲥ Ⲉ̇ⲫⲉⲥⲓⲟⲩⲥ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (cop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (cop)", () => {
		assert.equal(p.parse("Ⲡⲣⲟⲥ Ⲫⲓⲕⲓⲡⲡⲟⲓⲥ 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (cop)", () => {
		const samples = [
			"Ⲡⲣⲟⲥ Ⲫⲓⲕⲓⲡⲡⲟⲓⲥ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (cop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (cop)", () => {
		assert.equal(p.parse("Ⲡⲣⲟⲥ Ⲑⲉⲥⲥⲁⲕⲟⲛⲓⲏⲏ ⲁ̅ 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (cop)", () => {
		const samples = [
			"Ⲡⲣⲟⲥ Ⲑⲉⲥⲥⲁⲕⲟⲛⲓⲏⲏ ⲁ̅ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (cop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (cop)", () => {
		assert.equal(p.parse("Ⲡⲣⲟⲥ Ⲑⲉⲥⲥⲁⲕⲟⲛⲓⲏⲏ ⲃ̅ 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (cop)", () => {
		const samples = [
			"Ⲡⲣⲟⲥ Ⲑⲉⲥⲥⲁⲕⲟⲛⲓⲏⲏ ⲃ̅ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (cop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (cop)", () => {
		assert.equal(p.parse("Ⲡⲣⲟⲥ Ⲧⲓⲙⲟⲑⲉⲟⲥ ⲁ̅ 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (cop)", () => {
		const samples = [
			"Ⲡⲣⲟⲥ Ⲧⲓⲙⲟⲑⲉⲟⲥ ⲁ̅ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (cop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (cop)", () => {
		assert.equal(p.parse("Ⲡⲣⲟⲥ Ⲧⲓⲙⲟⲑⲉⲟⲥ ⲃ̅ 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (cop)", () => {
		const samples = [
			"Ⲡⲣⲟⲥ Ⲧⲓⲙⲟⲑⲉⲟⲥ ⲃ̅ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (cop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (cop)", () => {
		assert.equal(p.parse("Ⲡⲣⲟⲥ Ⲧⲓⲧⲟⲥ 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (cop)", () => {
		const samples = [
			"Ⲡⲣⲟⲥ Ⲧⲓⲧⲟⲥ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (cop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (cop)", () => {
		assert.equal(p.parse("Ⲡⲣⲟⲥ Ⲫⲓⲗⲏⲙⲱⲛ 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (cop)", () => {
		const samples = [
			"Ⲡⲣⲟⲥ Ⲫⲓⲗⲏⲙⲱⲛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (cop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (cop)", () => {
		assert.equal(p.parse("Ⲡⲣⲟⲥ Ϩⲉⲃⲣⲉⲟⲥ 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (cop)", () => {
		const samples = [
			"Ⲡⲣⲟⲥ Ϩⲉⲃⲣⲉⲟⲥ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (cop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (cop)", () => {
		assert.equal(p.parse("Ⲓⲁⲕⲱⲃⲟⲥ 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (cop)", () => {
		const samples = [
			"Ⲓⲁⲕⲱⲃⲟⲥ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (cop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (cop)", () => {
		assert.equal(p.parse("Ⲡⲉⲧⲣⲟⲥ ⲁ̅ 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (cop)", () => {
		const samples = [
			"Ⲡⲉⲧⲣⲟⲥ ⲁ̅ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (cop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (cop)", () => {
		assert.equal(p.parse("Ⲡⲉⲧⲣⲟⲥ ⲃ̅ 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (cop)", () => {
		const samples = [
			"Ⲡⲉⲧⲣⲟⲥ ⲃ̅ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (cop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (cop)", () => {
		assert.equal(p.parse("Ⲓⲟⲩⲇⲁⲥ 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (cop)", () => {
		const samples = [
			"Ⲓⲟⲩⲇⲁⲥ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (cop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (cop)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Ⲓⲱⲁⲛⲛⲏⲥ ⲁ̅ - Ⲓⲱⲁⲛⲛⲏⲥ ⲅ̅").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Ⲓⲱⲁⲛⲛⲏⲥ ⲁ̅ – Ⲓⲱⲁⲛⲛⲏⲥ ⲅ̅").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Ⲓⲱⲁⲛⲛⲏⲥ ⲁ̅ — Ⲓⲱⲁⲛⲛⲏⲥ ⲅ̅").osis(), "1John.1-3John.1");
	});
});
