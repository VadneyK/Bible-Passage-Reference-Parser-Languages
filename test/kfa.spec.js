import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/kfa.js";

describe("Localized book Gen (kfa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (kfa)", () => {
		assert.equal(p.parse("ಆದ್ಯಯತ್‌ರ ಪುಸ್ತಕ 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("ಆದ್ಯತ್‌ರ ಪುಸ್ತಕ 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (kfa)", () => {
		const samples = [
			"ಆದ್ಯಯತ್‌ರ ಪುಸ್ತಕ 1:1",
			"ಆದ್ಯತ್‌ರ ಪುಸ್ತಕ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (kfa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (kfa)", () => {
		assert.equal(p.parse("ಪ್ರಕಟನೆ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (kfa)", () => {
		const samples = [
			"ಪ್ರಕಟನೆ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (kfa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (kfa)", () => {
		assert.equal(p.parse("ಎಸ್ತೆರ್‌ 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (kfa)", () => {
		const samples = [
			"ಎಸ್ತೆರ್‌ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (kfa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (kfa)", () => {
		assert.equal(p.parse("ಜ್ಞಾನತ್‌ರ ಪಡಿಮ 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (kfa)", () => {
		const samples = [
			"ಜ್ಞಾನತ್‌ರ ಪಡಿಮ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (kfa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (kfa)", () => {
		assert.equal(p.parse("ಯೋನ 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (kfa)", () => {
		const samples = [
			"ಯೋನ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (kfa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (kfa)", () => {
		assert.equal(p.parse("ಮಲಾಕಿ 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (kfa)", () => {
		const samples = [
			"ಮಲಾಕಿ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (kfa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (kfa)", () => {
		assert.equal(p.parse("ಮತ್ತಾಯ 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (kfa)", () => {
		const samples = [
			"ಮತ್ತಾಯ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (kfa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (kfa)", () => {
		assert.equal(p.parse("ಮಾರ್ಕ 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (kfa)", () => {
		const samples = [
			"ಮಾರ್ಕ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (kfa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (kfa)", () => {
		assert.equal(p.parse("ಲೂಕ 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (kfa)", () => {
		const samples = [
			"ಲೂಕ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (kfa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (kfa)", () => {
		assert.equal(p.parse("1 ಯೋಹಾನ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. ಯೋಹಾನ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (kfa)", () => {
		const samples = [
			"1 ಯೋಹಾನ 1:1",
			"1. ಯೋಹಾನ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (kfa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (kfa)", () => {
		assert.equal(p.parse("2 ಯೋಹಾನ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. ಯೋಹಾನ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (kfa)", () => {
		const samples = [
			"2 ಯೋಹಾನ 1:1",
			"2. ಯೋಹಾನ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (kfa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (kfa)", () => {
		assert.equal(p.parse("3 ಯೋಹಾನ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. ಯೋಹಾನ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (kfa)", () => {
		const samples = [
			"3 ಯೋಹಾನ 1:1",
			"3. ಯೋಹಾನ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (kfa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (kfa)", () => {
		assert.equal(p.parse("ಯೋಹಾನ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (kfa)", () => {
		const samples = [
			"ಯೋಹಾನ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (kfa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (kfa)", () => {
		assert.equal(p.parse("ಅಪೊಸ್ತಲ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (kfa)", () => {
		const samples = [
			"ಅಪೊಸ್ತಲ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (kfa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (kfa)", () => {
		assert.equal(p.parse("ರೋಮ್ 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (kfa)", () => {
		const samples = [
			"ರೋಮ್ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (kfa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (kfa)", () => {
		assert.equal(p.parse("1 ಕೊರಿಂಥ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. ಕೊರಿಂಥ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (kfa)", () => {
		const samples = [
			"1 ಕೊರಿಂಥ 1:1",
			"1. ಕೊರಿಂಥ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (kfa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (kfa)", () => {
		assert.equal(p.parse("2 ಕೊರಿಂಥ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. ಕೊರಿಂಥ 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (kfa)", () => {
		const samples = [
			"2 ಕೊರಿಂಥ 1:1",
			"2. ಕೊರಿಂಥ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (kfa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (kfa)", () => {
		assert.equal(p.parse("ಕೊಲೊಸ್ಸೆ 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (kfa)", () => {
		const samples = [
			"ಕೊಲೊಸ್ಸೆ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (kfa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (kfa)", () => {
		assert.equal(p.parse("ಗಲಾತ್ಯ 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (kfa)", () => {
		const samples = [
			"ಗಲಾತ್ಯ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (kfa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (kfa)", () => {
		assert.equal(p.parse("ಎಫೆಸ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (kfa)", () => {
		const samples = [
			"ಎಫೆಸ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (kfa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (kfa)", () => {
		assert.equal(p.parse("ಫಿಲಿಪ್ಪಿ 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (kfa)", () => {
		const samples = [
			"ಫಿಲಿಪ್ಪಿ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (kfa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (kfa)", () => {
		assert.equal(p.parse("1 ಥೆಸಲೊನೀಕ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. ಥೆಸಲೊನೀಕ 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (kfa)", () => {
		const samples = [
			"1 ಥೆಸಲೊನೀಕ 1:1",
			"1. ಥೆಸಲೊನೀಕ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (kfa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (kfa)", () => {
		assert.equal(p.parse("2 ಥೆಸಲೊನೀಕ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. ಥೆಸಲೊನೀಕ 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (kfa)", () => {
		const samples = [
			"2 ಥೆಸಲೊನೀಕ 1:1",
			"2. ಥೆಸಲೊನೀಕ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (kfa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (kfa)", () => {
		assert.equal(p.parse("1 ತಿಮೊಥೆಯ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. ತಿಮೊಥೆಯ 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (kfa)", () => {
		const samples = [
			"1 ತಿಮೊಥೆಯ 1:1",
			"1. ತಿಮೊಥೆಯ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (kfa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (kfa)", () => {
		assert.equal(p.parse("2 ತಿಮೊಥೆಯ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. ತಿಮೊಥೆಯ 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (kfa)", () => {
		const samples = [
			"2 ತಿಮೊಥೆಯ 1:1",
			"2. ತಿಮೊಥೆಯ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (kfa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (kfa)", () => {
		assert.equal(p.parse("ತೀತ 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (kfa)", () => {
		const samples = [
			"ತೀತ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (kfa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (kfa)", () => {
		assert.equal(p.parse("ಫಿಲೆಮೋನ 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (kfa)", () => {
		const samples = [
			"ಫಿಲೆಮೋನ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (kfa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (kfa)", () => {
		assert.equal(p.parse("ಇಬ್ರಿಯ 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (kfa)", () => {
		const samples = [
			"ಇಬ್ರಿಯ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (kfa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (kfa)", () => {
		assert.equal(p.parse("ಯಾಕೋಬ 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (kfa)", () => {
		const samples = [
			"ಯಾಕೋಬ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (kfa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (kfa)", () => {
		assert.equal(p.parse("1 ಪೇತ್ರ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. ಪೇತ್ರ 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (kfa)", () => {
		const samples = [
			"1 ಪೇತ್ರ 1:1",
			"1. ಪೇತ್ರ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (kfa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (kfa)", () => {
		assert.equal(p.parse("2 ಪೇತ್ರ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. ಪೇತ್ರ 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (kfa)", () => {
		const samples = [
			"2 ಪೇತ್ರ 1:1",
			"2. ಪೇತ್ರ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (kfa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (kfa)", () => {
		assert.equal(p.parse("ಯೂದ 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (kfa)", () => {
		const samples = [
			"ಯೂದ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (kfa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (kfa)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 ಯೋಹಾನ - 3 ಯೋಹಾನ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 ಯೋಹಾನ – 3 ಯೋಹಾನ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 ಯೋಹಾನ — 3 ಯೋಹಾನ").osis(), "1John.1-3John.1");
	});
});
