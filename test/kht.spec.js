import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/kht.js";

describe("Localized book Rev (kht)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (kht)", () => {
		assert.equal(p.parse("ၿျႃၻိက︀်ႉ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (kht)", () => {
		const samples = [
			"ၿျႃၻိက︀်ႉ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (kht)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (kht)", () => {
		assert.equal(p.parse("မ︀တ︀်တ︀ႄး 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (kht)", () => {
		const samples = [
			"မ︀တ︀်တ︀ႄး 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (kht)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (kht)", () => {
		assert.equal(p.parse("မ︀ႃက︀ု 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (kht)", () => {
		const samples = [
			"မ︀ႃက︀ု 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (kht)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (kht)", () => {
		assert.equal(p.parse("လ︀ုက︀ႃ 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (kht)", () => {
		const samples = [
			"လ︀ုက︀ႃ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (kht)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (kht)", () => {
		assert.equal(p.parse("ယ︀ေႃးꩭၢꩫ︀် ႑ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (kht)", () => {
		const samples = [
			"ယ︀ေႃးꩭၢꩫ︀် ႑ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (kht)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (kht)", () => {
		assert.equal(p.parse("ယ︀ေႃးꩭၢꩫ︀် ႒ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (kht)", () => {
		const samples = [
			"ယ︀ေႃးꩭၢꩫ︀် ႒ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (kht)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (kht)", () => {
		assert.equal(p.parse("ယ︀ေႃးꩭၢꩫ︀် ႓ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (kht)", () => {
		const samples = [
			"ယ︀ေႃးꩭၢꩫ︀် ႓ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (kht)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (kht)", () => {
		assert.equal(p.parse("ယ︀ေႃးꩭၢꩫ︀် 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (kht)", () => {
		const samples = [
			"ယ︀ေႃးꩭၢꩫ︀် 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (kht)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (kht)", () => {
		assert.equal(p.parse("ထဝ်ꩡ︀တ︀်ႉၵ︀ဝ် 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (kht)", () => {
		const samples = [
			"ထဝ်ꩡ︀တ︀်ႉၵ︀ဝ် 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (kht)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (kht)", () => {
		assert.equal(p.parse("ရ︀ေႃမ︀ 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (kht)", () => {
		const samples = [
			"ရ︀ေႃမ︀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (kht)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (kht)", () => {
		assert.equal(p.parse("က︀ေႃရ︀ိꩫ︀်တ︀ု ႑ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (kht)", () => {
		const samples = [
			"က︀ေႃရ︀ိꩫ︀်တ︀ု ႑ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (kht)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (kht)", () => {
		assert.equal(p.parse("က︀ေႃရ︀ိꩫ︀်တ︀ု ႒ 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (kht)", () => {
		const samples = [
			"က︀ေႃရ︀ိꩫ︀်တ︀ု ႒ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (kht)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (kht)", () => {
		assert.equal(p.parse("က︀ေႃလ︀ေႃတ︀ႄ 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (kht)", () => {
		const samples = [
			"က︀ေႃလ︀ေႃတ︀ႄ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (kht)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (kht)", () => {
		assert.equal(p.parse("က︀လ︀ႃတ︀ိ 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (kht)", () => {
		const samples = [
			"က︀လ︀ႃတ︀ိ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (kht)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (kht)", () => {
		assert.equal(p.parse("ဢ︀ေၸ︀ႅတ︀် 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (kht)", () => {
		const samples = [
			"ဢ︀ေၸ︀ႅတ︀် 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (kht)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (kht)", () => {
		assert.equal(p.parse("ၸ︀ိလ︀ိပ︀်ပ︀ၢႆ︀ 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (kht)", () => {
		const samples = [
			"ၸ︀ိလ︀ိပ︀်ပ︀ၢႆ︀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (kht)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (kht)", () => {
		assert.equal(p.parse("တ︀ႅတ︀်ꩬ︀ႃလ︀ေႃꩫ︀ိက︀် ႑ 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (kht)", () => {
		const samples = [
			"တ︀ႅတ︀်ꩬ︀ႃလ︀ေႃꩫ︀ိက︀် ႑ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (kht)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (kht)", () => {
		assert.equal(p.parse("တ︀ႅတ︀်ꩬ︀ႃလ︀ေႃꩫ︀ိက︀် ႒ 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (kht)", () => {
		const samples = [
			"တ︀ႅတ︀်ꩬ︀ႃလ︀ေႃꩫ︀ိက︀် ႒ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (kht)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (kht)", () => {
		assert.equal(p.parse("တ︀ိမ︀ေႃတ︀ေ ႑ 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (kht)", () => {
		const samples = [
			"တ︀ိမ︀ေႃတ︀ေ ႑ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (kht)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (kht)", () => {
		assert.equal(p.parse("တ︀ိမ︀ေႃတ︀ေ ႒ 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (kht)", () => {
		const samples = [
			"တ︀ိမ︀ေႃတ︀ေ ႒ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (kht)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (kht)", () => {
		assert.equal(p.parse("တ︀ိတ︀ု 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (kht)", () => {
		const samples = [
			"တ︀ိတ︀ု 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (kht)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (kht)", () => {
		assert.equal(p.parse("ၸ︀ိလ︀ေမ︀ုꩫ︀် 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (kht)", () => {
		const samples = [
			"ၸ︀ိလ︀ေမ︀ုꩫ︀် 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (kht)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (kht)", () => {
		assert.equal(p.parse("ꩭေပ︀ရ︀ူး 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (kht)", () => {
		const samples = [
			"ꩭေပ︀ရ︀ူး 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (kht)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (kht)", () => {
		assert.equal(p.parse("ယ︀ႃက︀ု 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (kht)", () => {
		const samples = [
			"ယ︀ႃက︀ု 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (kht)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (kht)", () => {
		assert.equal(p.parse("ပ︀ေတ︀ရ︀ု ႑ 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (kht)", () => {
		const samples = [
			"ပ︀ေတ︀ရ︀ု ႑ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (kht)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (kht)", () => {
		assert.equal(p.parse("ပ︀ေတ︀ရ︀ု ႒ 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (kht)", () => {
		const samples = [
			"ပ︀ေတ︀ရ︀ု ႒ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (kht)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (kht)", () => {
		assert.equal(p.parse("ယ︀ုတ︀ 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (kht)", () => {
		const samples = [
			"ယ︀ုတ︀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (kht)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (kht)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("ယ︀ေႃးꩭၢꩫ︀် ႑ - ယ︀ေႃးꩭၢꩫ︀် ႓").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("ယ︀ေႃးꩭၢꩫ︀် ႑ – ယ︀ေႃးꩭၢꩫ︀် ႓").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("ယ︀ေႃးꩭၢꩫ︀် ႑ — ယ︀ေႃးꩭၢꩫ︀် ႓").osis(), "1John.1-3John.1");
	});
});
