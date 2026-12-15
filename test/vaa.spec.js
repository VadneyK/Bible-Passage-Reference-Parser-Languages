import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/vaa.js";

describe("Localized book Rev (vaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (vaa)", () => {
		assert.equal(p.parse("ಪ್ರಕಾಶಿತ್ ವಚನ್‌ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("ಪ್ರಕಾಶಿತ್ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (vaa)", () => {
		const samples = [
			"ಪ್ರಕಾಶಿತ್ ವಚನ್‌ 1:1",
			"ಪ್ರಕಾಶಿತ್ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (vaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (vaa)", () => {
		assert.equal(p.parse("ಮತ್ತಾಯ 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (vaa)", () => {
		const samples = [
			"ಮತ್ತಾಯ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (vaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (vaa)", () => {
		assert.equal(p.parse("ಮಾರ್ಕ 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (vaa)", () => {
		const samples = [
			"ಮಾರ್ಕ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (vaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (vaa)", () => {
		assert.equal(p.parse("ಲೂಕ 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (vaa)", () => {
		const samples = [
			"ಲೂಕ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (vaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (vaa)", () => {
		assert.equal(p.parse("1 ಯೋಹಾನ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. ಯೋಹಾನ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (vaa)", () => {
		const samples = [
			"1 ಯೋಹಾನ 1:1",
			"1. ಯೋಹಾನ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (vaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (vaa)", () => {
		assert.equal(p.parse("3 ಯೋಹಾ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (vaa)", () => {
		const samples = [
			"3 ಯೋಹಾ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (vaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (vaa)", () => {
		assert.equal(p.parse("2 ಯೋಹಾ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. ಯೋಹಾ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (vaa)", () => {
		const samples = [
			"2 ಯೋಹಾ 1:1",
			"2. ಯೋಹಾ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (vaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (vaa)", () => {
		assert.equal(p.parse("ಯೋಹಾನ 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ಯೋಹಾ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (vaa)", () => {
		const samples = [
			"ಯೋಹಾನ 1:1",
			"ಯೋಹಾ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (vaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (vaa)", () => {
		assert.equal(p.parse("ಅಪೊ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (vaa)", () => {
		const samples = [
			"ಅಪೊ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (vaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (vaa)", () => {
		assert.equal(p.parse("ರೋಮ 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (vaa)", () => {
		const samples = [
			"ರೋಮ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (vaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (vaa)", () => {
		assert.equal(p.parse("1 ಕೊರಿಂಥ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. ಕೊರಿಂಥ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (vaa)", () => {
		const samples = [
			"1 ಕೊರಿಂಥ 1:1",
			"1. ಕೊರಿಂಥ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (vaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (vaa)", () => {
		assert.equal(p.parse("2 ಕೊರಿಂಥ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. ಕೊರಿಂಥ 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (vaa)", () => {
		const samples = [
			"2 ಕೊರಿಂಥ 1:1",
			"2. ಕೊರಿಂಥ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (vaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (vaa)", () => {
		assert.equal(p.parse("ಕೊಲೊಸ್ಸೆ 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (vaa)", () => {
		const samples = [
			"ಕೊಲೊಸ್ಸೆ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (vaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (vaa)", () => {
		assert.equal(p.parse("ಗಲಾತ್ಯ 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (vaa)", () => {
		const samples = [
			"ಗಲಾತ್ಯ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (vaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (vaa)", () => {
		assert.equal(p.parse("ಎಫೆಸ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (vaa)", () => {
		const samples = [
			"ಎಫೆಸ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (vaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (vaa)", () => {
		assert.equal(p.parse("ಫಿಲಿಪ್ಪಿ 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (vaa)", () => {
		const samples = [
			"ಫಿಲಿಪ್ಪಿ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (vaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (vaa)", () => {
		assert.equal(p.parse("1 ಥೆಸ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. ಥೆಸ 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (vaa)", () => {
		const samples = [
			"1 ಥೆಸ 1:1",
			"1. ಥೆಸ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (vaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (vaa)", () => {
		assert.equal(p.parse("2 ಥೆಸ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. ಥೆಸ 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (vaa)", () => {
		const samples = [
			"2 ಥೆಸ 1:1",
			"2. ಥೆಸ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (vaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (vaa)", () => {
		assert.equal(p.parse("1 ತಿಮೊ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. ತಿಮೊ 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (vaa)", () => {
		const samples = [
			"1 ತಿಮೊ 1:1",
			"1. ತಿಮೊ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (vaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (vaa)", () => {
		assert.equal(p.parse("2 ತಿಮೊ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. ತಿಮೊ 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (vaa)", () => {
		const samples = [
			"2 ತಿಮೊ 1:1",
			"2. ತಿಮೊ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (vaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (vaa)", () => {
		assert.equal(p.parse("ತೀತ 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (vaa)", () => {
		const samples = [
			"ತೀತ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (vaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (vaa)", () => {
		assert.equal(p.parse("ಫಿಲೆಮೋನ 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (vaa)", () => {
		const samples = [
			"ಫಿಲೆಮೋನ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (vaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (vaa)", () => {
		assert.equal(p.parse("ಇಬ್ರಿ 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (vaa)", () => {
		const samples = [
			"ಇಬ್ರಿ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (vaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (vaa)", () => {
		assert.equal(p.parse("ಯಾಕೋಬ 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (vaa)", () => {
		const samples = [
			"ಯಾಕೋಬ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (vaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (vaa)", () => {
		assert.equal(p.parse("1 ಪೇತ್ರ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. ಪೇತ್ರ 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (vaa)", () => {
		const samples = [
			"1 ಪೇತ್ರ 1:1",
			"1. ಪೇತ್ರ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (vaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (vaa)", () => {
		assert.equal(p.parse("2 ಪೇತ್ರ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. ಪೇತ್ರ 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (vaa)", () => {
		const samples = [
			"2 ಪೇತ್ರ 1:1",
			"2. ಪೇತ್ರ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (vaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (vaa)", () => {
		assert.equal(p.parse("ಯೂದ 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (vaa)", () => {
		const samples = [
			"ಯೂದ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (vaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (vaa)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 ಯೋಹಾನ - 3 ಯೋಹಾ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 ಯೋಹಾನ – 3 ಯೋಹಾ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 ಯೋಹಾನ — 3 ಯೋಹಾ").osis(), "1John.1-3John.1");
	});
});
