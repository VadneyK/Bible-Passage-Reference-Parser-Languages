import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/sle.js";

describe("Localized book Rev (sle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (sle)", () => {
		assert.equal(p.parse("ಪ್ರಕಟನೆ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (sle)", () => {
		const samples = [
			"ಪ್ರಕಟನೆ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (sle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (sle)", () => {
		assert.equal(p.parse("ಮತ್ತಾಯ 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (sle)", () => {
		const samples = [
			"ಮತ್ತಾಯ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (sle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (sle)", () => {
		assert.equal(p.parse("ಮಾರ್ಕ 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (sle)", () => {
		const samples = [
			"ಮಾರ್ಕ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (sle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (sle)", () => {
		assert.equal(p.parse("ಲುಕ 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (sle)", () => {
		const samples = [
			"ಲುಕ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (sle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (sle)", () => {
		assert.equal(p.parse("1 ಯೊಹಾನ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. ಯೊಹಾನ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (sle)", () => {
		const samples = [
			"1 ಯೊಹಾನ 1:1",
			"1. ಯೊಹಾನ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (sle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (sle)", () => {
		assert.equal(p.parse("2 ಯೊಹಾನ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. ಯೊಹಾನ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (sle)", () => {
		const samples = [
			"2 ಯೊಹಾನ 1:1",
			"2. ಯೊಹಾನ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (sle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (sle)", () => {
		assert.equal(p.parse("3 ಯೊಹಾನ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. ಯೊಹಾನ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (sle)", () => {
		const samples = [
			"3 ಯೊಹಾನ 1:1",
			"3. ಯೊಹಾನ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (sle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (sle)", () => {
		assert.equal(p.parse("ಯೊಹಾನ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (sle)", () => {
		const samples = [
			"ಯೊಹಾನ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (sle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (sle)", () => {
		assert.equal(p.parse("ಅಪೊಸ್ತಲೊ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (sle)", () => {
		const samples = [
			"ಅಪೊಸ್ತಲೊ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (sle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (sle)", () => {
		assert.equal(p.parse("ರೊಮಾಪೂರ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("ರೊಮ 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (sle)", () => {
		const samples = [
			"ರೊಮಾಪೂರ 1:1",
			"ರೊಮ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (sle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (sle)", () => {
		assert.equal(p.parse("1 ಕೊರಿಂಥವಾಲಾವೊನೆ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 ಕೊರಿಂಥ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. ಕೊರಿಂಥವಾಲಾವೊನೆ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. ಕೊರಿಂಥ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (sle)", () => {
		const samples = [
			"1 ಕೊರಿಂಥವಾಲಾವೊನೆ 1:1",
			"1 ಕೊರಿಂಥ 1:1",
			"1. ಕೊರಿಂಥವಾಲಾವೊನೆ 1:1",
			"1. ಕೊರಿಂಥ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (sle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (sle)", () => {
		assert.equal(p.parse("2 ಕೊರಿಂಥ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. ಕೊರಿಂಥ 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (sle)", () => {
		const samples = [
			"2 ಕೊರಿಂಥ 1:1",
			"2. ಕೊರಿಂಥ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (sle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (sle)", () => {
		assert.equal(p.parse("ಕೊಲೆಸ್ಸೆ 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (sle)", () => {
		const samples = [
			"ಕೊಲೆಸ್ಸೆ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (sle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (sle)", () => {
		assert.equal(p.parse("ಗಲಾತ್ಯ 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (sle)", () => {
		const samples = [
			"ಗಲಾತ್ಯ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (sle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (sle)", () => {
		assert.equal(p.parse("ಎಫೆಸ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (sle)", () => {
		const samples = [
			"ಎಫೆಸ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (sle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (sle)", () => {
		assert.equal(p.parse("ಫಿಲಿಪ್ಪಿ 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (sle)", () => {
		const samples = [
			"ಫಿಲಿಪ್ಪಿ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (sle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (sle)", () => {
		assert.equal(p.parse("1 ಥೆಸಲೊನಿಕ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. ಥೆಸಲೊನಿಕ 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (sle)", () => {
		const samples = [
			"1 ಥೆಸಲೊನಿಕ 1:1",
			"1. ಥೆಸಲೊನಿಕ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (sle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (sle)", () => {
		assert.equal(p.parse("2 ಥೆಸಲೊನಿಕ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. ಥೆಸಲೊನಿಕ 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (sle)", () => {
		const samples = [
			"2 ಥೆಸಲೊನಿಕ 1:1",
			"2. ಥೆಸಲೊನಿಕ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (sle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (sle)", () => {
		assert.equal(p.parse("1 ತಿಮೊತಿನೆ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 ತಿಮೊತಿ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. ತಿಮೊತಿನೆ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. ತಿಮೊತಿ 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (sle)", () => {
		const samples = [
			"1 ತಿಮೊತಿನೆ 1:1",
			"1 ತಿಮೊತಿ 1:1",
			"1. ತಿಮೊತಿನೆ 1:1",
			"1. ತಿಮೊತಿ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (sle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (sle)", () => {
		assert.equal(p.parse("2 ತಿಮೊತಿ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. ತಿಮೊತಿ 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (sle)", () => {
		const samples = [
			"2 ತಿಮೊತಿ 1:1",
			"2. ತಿಮೊತಿ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (sle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (sle)", () => {
		assert.equal(p.parse("ತಿತನೆ 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (sle)", () => {
		const samples = [
			"ತಿತನೆ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (sle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (sle)", () => {
		assert.equal(p.parse("ಫಿಲೊಮನನೆ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ಫಿಲೊಮನ 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (sle)", () => {
		const samples = [
			"ಫಿಲೊಮನನೆ 1:1",
			"ಫಿಲೊಮನ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (sle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (sle)", () => {
		assert.equal(p.parse("ಇಬ್ರಿಯ 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (sle)", () => {
		const samples = [
			"ಇಬ್ರಿಯ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (sle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (sle)", () => {
		assert.equal(p.parse("ಯಾಕೊಬ 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (sle)", () => {
		const samples = [
			"ಯಾಕೊಬ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (sle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (sle)", () => {
		assert.equal(p.parse("1 ಪೆತ್ರಾ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. ಪೆತ್ರಾ 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (sle)", () => {
		const samples = [
			"1 ಪೆತ್ರಾ 1:1",
			"1. ಪೆತ್ರಾ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (sle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (sle)", () => {
		assert.equal(p.parse("2 ಪೆತ್ರಾ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. ಪೆತ್ರಾ 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (sle)", () => {
		const samples = [
			"2 ಪೆತ್ರಾ 1:1",
			"2. ಪೆತ್ರಾ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (sle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (sle)", () => {
		assert.equal(p.parse("ಯುದ 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (sle)", () => {
		const samples = [
			"ಯುದ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (sle)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (sle)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 ಯೊಹಾನ - 3 ಯೊಹಾನ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 ಯೊಹಾನ – 3 ಯೊಹಾನ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 ಯೊಹಾನ — 3 ಯೊಹಾನ").osis(), "1John.1-3John.1");
	});
});
