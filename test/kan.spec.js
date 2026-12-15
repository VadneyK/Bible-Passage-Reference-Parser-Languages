import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/kan.js";

describe("Localized book Gen (kan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (kan)", () => {
		assert.equal(p.parse("ಆದಿಕಾಂಡ 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("ಆದಿ. 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("ಆದಿ 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (kan)", () => {
		const samples = [
			"ಆದಿಕಾಂಡ 1:1",
			"ಆದಿ. 1:1",
			"ಆದಿ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (kan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (kan)", () => {
		assert.equal(p.parse("ವಿಮೋಚನಕಾಂಡ 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("ವಿಮೋಚನ. 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("ವಿಮೋ. 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("ವಿಮೋ 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (kan)", () => {
		const samples = [
			"ವಿಮೋಚನಕಾಂಡ 1:1",
			"ವಿಮೋಚನ. 1:1",
			"ವಿಮೋ. 1:1",
			"ವಿಮೋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (kan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (kan)", () => {
		assert.equal(p.parse("ಯಾಜಕಕಾಂಡ 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("ಯಾಜಕ. 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("ಯಾಜ. 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("ಯಾಜಕ 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("ಯಾಜ 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (kan)", () => {
		const samples = [
			"ಯಾಜಕಕಾಂಡ 1:1",
			"ಯಾಜಕ. 1:1",
			"ಯಾಜ. 1:1",
			"ಯಾಜಕ 1:1",
			"ಯಾಜ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (kan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (kan)", () => {
		assert.equal(p.parse("ಸಂಖ್ಯಾಕಾಂಡ 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("ಅರಣ್ಯಕಾಂಡ 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("ಸಂಖ್ಯಾ. 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("ಅರಣ್ಯ. 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("ಅರಣ್ಯ 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (kan)", () => {
		const samples = [
			"ಸಂಖ್ಯಾಕಾಂಡ 1:1",
			"ಅರಣ್ಯಕಾಂಡ 1:1",
			"ಸಂಖ್ಯಾ. 1:1",
			"ಅರಣ್ಯ. 1:1",
			"ಅರಣ್ಯ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (kan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (kan)", () => {
		assert.equal(p.parse("ಪ್ರಲಾಪಗಳು 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("ಪ್ರಲಾ. 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("ಪ್ರಲಾಪ 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("ಪ್ರಲಾ 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (kan)", () => {
		const samples = [
			"ಪ್ರಲಾಪಗಳು 1:1",
			"ಪ್ರಲಾ. 1:1",
			"ಪ್ರಲಾಪ 1:1",
			"ಪ್ರಲಾ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (kan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (kan)", () => {
		assert.equal(p.parse("ಯೋಹಾನನು ಬರೆದ ಪ್ರಕಟನೆ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("ಜು.ದರ್ಶನಾ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("ಪ್ರಕಟನೆ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("ದರ್ಶನಾ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("ಪ್ರಕ. 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("ಪ್ರಕ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (kan)", () => {
		const samples = [
			"ಯೋಹಾನನು ಬರೆದ ಪ್ರಕಟನೆ 1:1",
			"ಜು.ದರ್ಶನಾ 1:1",
			"ಪ್ರಕಟನೆ 1:1",
			"ದರ್ಶನಾ 1:1",
			"ಪ್ರಕ. 1:1",
			"ಪ್ರಕ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (kan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (kan)", () => {
		assert.equal(p.parse("ಧರ್ಮೋಪದೇಶಕಾಂಡ 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("ಧರ್ಮೋಪ. 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("ಧರ್ಮೋ. 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("ಧರ್ಮೋ 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (kan)", () => {
		const samples = [
			"ಧರ್ಮೋಪದೇಶಕಾಂಡ 1:1",
			"ಧರ್ಮೋಪ. 1:1",
			"ಧರ್ಮೋ. 1:1",
			"ಧರ್ಮೋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (kan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (kan)", () => {
		assert.equal(p.parse("ಯೆಹೋಶುವನು 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("ಯೆಹೋಶುವ 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("ಯೆಹೋ. 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("ಯೆಹೋ 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (kan)", () => {
		const samples = [
			"ಯೆಹೋಶುವನು 1:1",
			"ಯೆಹೋಶುವ 1:1",
			"ಯೆಹೋ. 1:1",
			"ಯೆಹೋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (kan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (kan)", () => {
		assert.equal(p.parse("ನ್ಯಾಯಸ್ಥಾಪಕರು 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("ನ್ಯಾಯ. 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("ನ್ಯಾಯ 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (kan)", () => {
		const samples = [
			"ನ್ಯಾಯಸ್ಥಾಪಕರು 1:1",
			"ನ್ಯಾಯ. 1:1",
			"ನ್ಯಾಯ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (kan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (kan)", () => {
		assert.equal(p.parse("ರೂತಳು 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("ರೂತ. 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("ರೂತ 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (kan)", () => {
		const samples = [
			"ರೂತಳು 1:1",
			"ರೂತ. 1:1",
			"ರೂತ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (kan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (kan)", () => {
		assert.equal(p.parse("ಯೆಶಾ. 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("ಯೆಶಾಯ 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("ಯೆಶಾ 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (kan)", () => {
		const samples = [
			"ಯೆಶಾ. 1:1",
			"ಯೆಶಾಯ 1:1",
			"ಯೆಶಾ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (kan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (kan)", () => {
		assert.equal(p.parse("1 ಸಮುವೇಲನು 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 ಸಮುಯೇಲ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 ಸಮು. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 ಸಮು 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. ಸಮುವೇಲನು 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. ಸಮುಯೇಲ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. ಸಮು. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. ಸಮು 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("೧ ಸಮುವೇಲನು 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("೧ ಸಮುಯೇಲ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("೧ ಸಮು. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("೧ ಸಮು 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("೧. ಸಮುವೇಲನು 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("೧. ಸಮುಯೇಲ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("೧. ಸಮು. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("೧. ಸಮು 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1ಸಮು 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (kan)", () => {
		const samples = [
			"1 ಸಮುವೇಲನು 1:1",
			"1 ಸಮುಯೇಲ 1:1",
			"1 ಸಮು. 1:1",
			"1 ಸಮು 1:1",
			"1. ಸಮುವೇಲನು 1:1",
			"1. ಸಮುಯೇಲ 1:1",
			"1. ಸಮು. 1:1",
			"1. ಸಮು 1:1",
			"೧ ಸಮುವೇಲನು 1:1",
			"೧ ಸಮುಯೇಲ 1:1",
			"೧ ಸಮು. 1:1",
			"೧ ಸಮು 1:1",
			"೧. ಸಮುವೇಲನು 1:1",
			"೧. ಸಮುಯೇಲ 1:1",
			"೧. ಸಮು. 1:1",
			"೧. ಸಮು 1:1",
			"1ಸಮು 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (kan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (kan)", () => {
		assert.equal(p.parse("2 ಸಮುವೇಲನು 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 ಸಮುಯೇಲ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 ಸಮು. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 ಸಮು 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. ಸಮುವೇಲನು 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. ಸಮುಯೇಲ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. ಸಮು. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. ಸಮು 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("೨ ಸಮುವೇಲನು 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("೨ ಸಮುಯೇಲ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("೨ ಸಮು. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("೨ ಸಮು 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("೨. ಸಮುವೇಲನು 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("೨. ಸಮುಯೇಲ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("೨. ಸಮು. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("೨. ಸಮು 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2ಸಮು 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (kan)", () => {
		const samples = [
			"2 ಸಮುವೇಲನು 1:1",
			"2 ಸಮುಯೇಲ 1:1",
			"2 ಸಮು. 1:1",
			"2 ಸಮು 1:1",
			"2. ಸಮುವೇಲನು 1:1",
			"2. ಸಮುಯೇಲ 1:1",
			"2. ಸಮು. 1:1",
			"2. ಸಮು 1:1",
			"೨ ಸಮುವೇಲನು 1:1",
			"೨ ಸಮುಯೇಲ 1:1",
			"೨ ಸಮು. 1:1",
			"೨ ಸಮು 1:1",
			"೨. ಸಮುವೇಲನು 1:1",
			"೨. ಸಮುಯೇಲ 1:1",
			"೨. ಸಮು. 1:1",
			"೨. ಸಮು 1:1",
			"2ಸಮು 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (kan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (kan)", () => {
		assert.equal(p.parse("1 ರಾಜರುಗಳು 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 ಅರಸುಗಳು 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 ಅರಸು. 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 ರಾಜರು 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 ಅರಸು 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. ರಾಜರುಗಳು 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. ಅರಸುಗಳು 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. ಅರಸು. 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. ರಾಜರು 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. ಅರಸು 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("೧ ರಾಜರುಗಳು 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("೧ ಅರಸುಗಳು 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("೧ ಅರಸು. 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("೧ ರಾಜರು 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("೧ ಅರಸು 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("೧. ರಾಜರುಗಳು 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("೧. ಅರಸುಗಳು 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("೧. ಅರಸು. 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("೧. ರಾಜರು 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("೧. ಅರಸು 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1ಅರಸು 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (kan)", () => {
		const samples = [
			"1 ರಾಜರುಗಳು 1:1",
			"1 ಅರಸುಗಳು 1:1",
			"1 ಅರಸು. 1:1",
			"1 ರಾಜರು 1:1",
			"1 ಅರಸು 1:1",
			"1. ರಾಜರುಗಳು 1:1",
			"1. ಅರಸುಗಳು 1:1",
			"1. ಅರಸು. 1:1",
			"1. ರಾಜರು 1:1",
			"1. ಅರಸು 1:1",
			"೧ ರಾಜರುಗಳು 1:1",
			"೧ ಅರಸುಗಳು 1:1",
			"೧ ಅರಸು. 1:1",
			"೧ ರಾಜರು 1:1",
			"೧ ಅರಸು 1:1",
			"೧. ರಾಜರುಗಳು 1:1",
			"೧. ಅರಸುಗಳು 1:1",
			"೧. ಅರಸು. 1:1",
			"೧. ರಾಜರು 1:1",
			"೧. ಅರಸು 1:1",
			"1ಅರಸು 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (kan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (kan)", () => {
		assert.equal(p.parse("2 ರಾಜರುಗಳು 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 ಅರಸುಗಳು 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 ಅರಸು. 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 ರಾಜರು 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 ಅರಸು 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. ರಾಜರುಗಳು 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. ಅರಸುಗಳು 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. ಅರಸು. 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. ರಾಜರು 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. ಅರಸು 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("೨ ರಾಜರುಗಳು 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("೨ ಅರಸುಗಳು 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("೨ ಅರಸು. 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("೨ ರಾಜರು 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("೨ ಅರಸು 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("೨. ರಾಜರುಗಳು 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("೨. ಅರಸುಗಳು 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("೨. ಅರಸು. 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("೨. ರಾಜರು 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("೨. ಅರಸು 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2ಅರಸು 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (kan)", () => {
		const samples = [
			"2 ರಾಜರುಗಳು 1:1",
			"2 ಅರಸುಗಳು 1:1",
			"2 ಅರಸು. 1:1",
			"2 ರಾಜರು 1:1",
			"2 ಅರಸು 1:1",
			"2. ರಾಜರುಗಳು 1:1",
			"2. ಅರಸುಗಳು 1:1",
			"2. ಅರಸು. 1:1",
			"2. ರಾಜರು 1:1",
			"2. ಅರಸು 1:1",
			"೨ ರಾಜರುಗಳು 1:1",
			"೨ ಅರಸುಗಳು 1:1",
			"೨ ಅರಸು. 1:1",
			"೨ ರಾಜರು 1:1",
			"೨ ಅರಸು 1:1",
			"೨. ರಾಜರುಗಳು 1:1",
			"೨. ಅರಸುಗಳು 1:1",
			"೨. ಅರಸು. 1:1",
			"೨. ರಾಜರು 1:1",
			"೨. ಅರಸು 1:1",
			"2ಅರಸು 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (kan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (kan)", () => {
		assert.equal(p.parse("1 ಪೂರ್ವಕಾಲ ವೃತ್ತಾಂತ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 ಪೂರ್ವಕಾಲದ ಇತಿಹಾಸ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 ಪೂರ್ವಕಾಲವೃತ್ತಾಂತ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 ಪೂ.ಕಾ.ವೃ. 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 ಪೂರ್ವ. 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 ಪೂರ್ವ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. ಪೂರ್ವಕಾಲ ವೃತ್ತಾಂತ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. ಪೂರ್ವಕಾಲದ ಇತಿಹಾಸ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. ಪೂರ್ವಕಾಲವೃತ್ತಾಂತ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. ಪೂ.ಕಾ.ವೃ. 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. ಪೂರ್ವ. 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. ಪೂರ್ವ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("೧ ಪೂರ್ವಕಾಲ ವೃತ್ತಾಂತ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("೧ ಪೂರ್ವಕಾಲದ ಇತಿಹಾಸ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("೧ ಪೂರ್ವಕಾಲವೃತ್ತಾಂತ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("೧ ಪೂ.ಕಾ.ವೃ. 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("೧ ಪೂರ್ವ. 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("೧ ಪೂರ್ವ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("೧. ಪೂರ್ವಕಾಲ ವೃತ್ತಾಂತ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("೧. ಪೂರ್ವಕಾಲದ ಇತಿಹಾಸ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("೧. ಪೂರ್ವಕಾಲವೃತ್ತಾಂತ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("೧. ಪೂ.ಕಾ.ವೃ. 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("೧. ಪೂರ್ವ. 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("೧. ಪೂರ್ವ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1ಪೂರ್ವ 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (kan)", () => {
		const samples = [
			"1 ಪೂರ್ವಕಾಲ ವೃತ್ತಾಂತ 1:1",
			"1 ಪೂರ್ವಕಾಲದ ಇತಿಹಾಸ 1:1",
			"1 ಪೂರ್ವಕಾಲವೃತ್ತಾಂತ 1:1",
			"1 ಪೂ.ಕಾ.ವೃ. 1:1",
			"1 ಪೂರ್ವ. 1:1",
			"1 ಪೂರ್ವ 1:1",
			"1. ಪೂರ್ವಕಾಲ ವೃತ್ತಾಂತ 1:1",
			"1. ಪೂರ್ವಕಾಲದ ಇತಿಹಾಸ 1:1",
			"1. ಪೂರ್ವಕಾಲವೃತ್ತಾಂತ 1:1",
			"1. ಪೂ.ಕಾ.ವೃ. 1:1",
			"1. ಪೂರ್ವ. 1:1",
			"1. ಪೂರ್ವ 1:1",
			"೧ ಪೂರ್ವಕಾಲ ವೃತ್ತಾಂತ 1:1",
			"೧ ಪೂರ್ವಕಾಲದ ಇತಿಹಾಸ 1:1",
			"೧ ಪೂರ್ವಕಾಲವೃತ್ತಾಂತ 1:1",
			"೧ ಪೂ.ಕಾ.ವೃ. 1:1",
			"೧ ಪೂರ್ವ. 1:1",
			"೧ ಪೂರ್ವ 1:1",
			"೧. ಪೂರ್ವಕಾಲ ವೃತ್ತಾಂತ 1:1",
			"೧. ಪೂರ್ವಕಾಲದ ಇತಿಹಾಸ 1:1",
			"೧. ಪೂರ್ವಕಾಲವೃತ್ತಾಂತ 1:1",
			"೧. ಪೂ.ಕಾ.ವೃ. 1:1",
			"೧. ಪೂರ್ವ. 1:1",
			"೧. ಪೂರ್ವ 1:1",
			"1ಪೂರ್ವ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (kan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (kan)", () => {
		assert.equal(p.parse("2 ಪೂರ್ವಕಾಲ ವೃತ್ತಾಂತ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 ಪೂರ್ವಕಾಲದ ಇತಿಹಾಸ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 ಪೂರ್ವಕಾಲವೃತ್ತಾಂತ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 ಪೂ.ಕಾ.ವೃ. 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 ಪೂರ್ವ. 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 ಪೂರ್ವ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. ಪೂರ್ವಕಾಲ ವೃತ್ತಾಂತ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. ಪೂರ್ವಕಾಲದ ಇತಿಹಾಸ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. ಪೂರ್ವಕಾಲವೃತ್ತಾಂತ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. ಪೂ.ಕಾ.ವೃ. 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. ಪೂರ್ವ. 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. ಪೂರ್ವ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("೨ ಪೂರ್ವಕಾಲ ವೃತ್ತಾಂತ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("೨ ಪೂರ್ವಕಾಲದ ಇತಿಹಾಸ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("೨ ಪೂರ್ವಕಾಲವೃತ್ತಾಂತ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("೨ ಪೂ.ಕಾ.ವೃ. 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("೨ ಪೂರ್ವ. 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("೨ ಪೂರ್ವ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("೨. ಪೂರ್ವಕಾಲ ವೃತ್ತಾಂತ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("೨. ಪೂರ್ವಕಾಲದ ಇತಿಹಾಸ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("೨. ಪೂರ್ವಕಾಲವೃತ್ತಾಂತ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("೨. ಪೂ.ಕಾ.ವೃ. 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("೨. ಪೂರ್ವ. 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("೨. ಪೂರ್ವ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2ಪೂರ್ವ 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (kan)", () => {
		const samples = [
			"2 ಪೂರ್ವಕಾಲ ವೃತ್ತಾಂತ 1:1",
			"2 ಪೂರ್ವಕಾಲದ ಇತಿಹಾಸ 1:1",
			"2 ಪೂರ್ವಕಾಲವೃತ್ತಾಂತ 1:1",
			"2 ಪೂ.ಕಾ.ವೃ. 1:1",
			"2 ಪೂರ್ವ. 1:1",
			"2 ಪೂರ್ವ 1:1",
			"2. ಪೂರ್ವಕಾಲ ವೃತ್ತಾಂತ 1:1",
			"2. ಪೂರ್ವಕಾಲದ ಇತಿಹಾಸ 1:1",
			"2. ಪೂರ್ವಕಾಲವೃತ್ತಾಂತ 1:1",
			"2. ಪೂ.ಕಾ.ವೃ. 1:1",
			"2. ಪೂರ್ವ. 1:1",
			"2. ಪೂರ್ವ 1:1",
			"೨ ಪೂರ್ವಕಾಲ ವೃತ್ತಾಂತ 1:1",
			"೨ ಪೂರ್ವಕಾಲದ ಇತಿಹಾಸ 1:1",
			"೨ ಪೂರ್ವಕಾಲವೃತ್ತಾಂತ 1:1",
			"೨ ಪೂ.ಕಾ.ವೃ. 1:1",
			"೨ ಪೂರ್ವ. 1:1",
			"೨ ಪೂರ್ವ 1:1",
			"೨. ಪೂರ್ವಕಾಲ ವೃತ್ತಾಂತ 1:1",
			"೨. ಪೂರ್ವಕಾಲದ ಇತಿಹಾಸ 1:1",
			"೨. ಪೂರ್ವಕಾಲವೃತ್ತಾಂತ 1:1",
			"೨. ಪೂ.ಕಾ.ವೃ. 1:1",
			"೨. ಪೂರ್ವ. 1:1",
			"೨. ಪೂರ್ವ 1:1",
			"2ಪೂರ್ವ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (kan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (kan)", () => {
		assert.equal(p.parse("ಎಜ್ರನು 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("ಎಜ್ರ. 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("ಎಜ್ರ 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (kan)", () => {
		const samples = [
			"ಎಜ್ರನು 1:1",
			"ಎಜ್ರ. 1:1",
			"ಎಜ್ರ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (kan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (kan)", () => {
		assert.equal(p.parse("ನೆಹೆಮೀಯ 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("ನೆಹೆ. 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("ನೆಹೆ 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (kan)", () => {
		const samples = [
			"ನೆಹೆಮೀಯ 1:1",
			"ನೆಹೆ. 1:1",
			"ನೆಹೆ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (kan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (kan)", () => {
		assert.equal(p.parse("ಎಸ್ತೇರಳು 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("ಎಸ್ತೇರ. 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("ಎಸ್ತೇ, 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("ಎಸ್ತೇರ 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("ಎಸ್ತೇ 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (kan)", () => {
		const samples = [
			"ಎಸ್ತೇರಳು 1:1",
			"ಎಸ್ತೇರ. 1:1",
			"ಎಸ್ತೇ, 1:1",
			"ಎಸ್ತೇರ 1:1",
			"ಎಸ್ತೇ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (kan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (kan)", () => {
		assert.equal(p.parse("ಯೋಬನ ಗ್ರಂಥ 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("ಯೋಬನು 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("ಯೋಬ. 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("ಯೋಬ 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (kan)", () => {
		const samples = [
			"ಯೋಬನ ಗ್ರಂಥ 1:1",
			"ಯೋಬನು 1:1",
			"ಯೋಬ. 1:1",
			"ಯೋಬ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (kan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (kan)", () => {
		assert.equal(p.parse("ಕೀರ್ತನೆಗಳು 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("ಕೀರ್ತನೆ 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("ಕೀರ್ತ. 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("ಕೀರ್ತ 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (kan)", () => {
		const samples = [
			"ಕೀರ್ತನೆಗಳು 1:1",
			"ಕೀರ್ತನೆ 1:1",
			"ಕೀರ್ತ. 1:1",
			"ಕೀರ್ತ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (kan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (kan)", () => {
		assert.equal(p.parse("ಜ್ಞಾನೋಕ್ತಿಗಳು 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("ಜ್ಞಾನೋಕ್ತಿ 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("ಜ್ಞಾನೋ 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("ಜ್ಞಾ. 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (kan)", () => {
		const samples = [
			"ಜ್ಞಾನೋಕ್ತಿಗಳು 1:1",
			"ಜ್ಞಾನೋಕ್ತಿ 1:1",
			"ಜ್ಞಾನೋ 1:1",
			"ಜ್ಞಾ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (kan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (kan)", () => {
		assert.equal(p.parse("ಪ್ರಸಂಗಿ. 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("ಪ್ರಸಂಗಿ 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("ಉಪದೇಶಕ 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("ಪ್ರಸ 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (kan)", () => {
		const samples = [
			"ಪ್ರಸಂಗಿ. 1:1",
			"ಪ್ರಸಂಗಿ 1:1",
			"ಉಪದೇಶಕ 1:1",
			"ಪ್ರಸ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (kan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (kan)", () => {
		assert.equal(p.parse("ಪರಮ ಗೀತ 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("ಪರಮಗೀತೆ 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("ಪ. ಗೀ. 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("ಪರಮಗೀತ 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("ಪ.ಗೀ. 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("ಗೀತೆ 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("ಪರಮ. 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("ಪರಮ 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (kan)", () => {
		const samples = [
			"ಪರಮ ಗೀತ 1:1",
			"ಪರಮಗೀತೆ 1:1",
			"ಪ. ಗೀ. 1:1",
			"ಪರಮಗೀತ 1:1",
			"ಪ.ಗೀ. 1:1",
			"ಗೀತೆ 1:1",
			"ಪರಮ. 1:1",
			"ಪರಮ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (kan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (kan)", () => {
		assert.equal(p.parse("ಯೆರೆಮೀಯ 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("ಯೆರೆ. 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("ಯೆರೆ 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (kan)", () => {
		const samples = [
			"ಯೆರೆಮೀಯ 1:1",
			"ಯೆರೆ. 1:1",
			"ಯೆರೆ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (kan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (kan)", () => {
		assert.equal(p.parse("ಯೆಜೆಕಿಯೇಲನು 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("ಯೆಹೆಜ್ಕೇಲನು 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("ಯೆಹೆಜ್ಕೇಲ 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("ಯೆಜೆ. 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("ಯೆಹೆ. 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("ಯೆಹೆ 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (kan)", () => {
		const samples = [
			"ಯೆಜೆಕಿಯೇಲನು 1:1",
			"ಯೆಹೆಜ್ಕೇಲನು 1:1",
			"ಯೆಹೆಜ್ಕೇಲ 1:1",
			"ಯೆಜೆ. 1:1",
			"ಯೆಹೆ. 1:1",
			"ಯೆಹೆ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (kan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (kan)", () => {
		assert.equal(p.parse("ದಾನಿಯೇಲನು 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("ದಾನಿಯೇಲ 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("ದಾನಿ. 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("ದಾನಿ 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (kan)", () => {
		const samples = [
			"ದಾನಿಯೇಲನು 1:1",
			"ದಾನಿಯೇಲ 1:1",
			"ದಾನಿ. 1:1",
			"ದಾನಿ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (kan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (kan)", () => {
		assert.equal(p.parse("ಹೋಶೇ. 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("ಹೋಶೇಯ 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("ಹೋಶೇ 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (kan)", () => {
		const samples = [
			"ಹೋಶೇ. 1:1",
			"ಹೋಶೇಯ 1:1",
			"ಹೋಶೇ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (kan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (kan)", () => {
		assert.equal(p.parse("ಯೋಯೇಲ 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("ಯೋವೇ. 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("ಯೋವೇಲ 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("ಯೋವೇ 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (kan)", () => {
		const samples = [
			"ಯೋಯೇಲ 1:1",
			"ಯೋವೇ. 1:1",
			"ಯೋವೇಲ 1:1",
			"ಯೋವೇ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (kan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (kan)", () => {
		assert.equal(p.parse("ಆಮೋ. 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("ಆಮೋಸ 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("ಆಮೋ 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (kan)", () => {
		const samples = [
			"ಆಮೋ. 1:1",
			"ಆಮೋಸ 1:1",
			"ಆಮೋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (kan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (kan)", () => {
		assert.equal(p.parse("ಓಬದ್ಯ. 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("ಒಬದ್ಯ 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("ಓಬದ್ಯ 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("ಓಬ. 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("ಓಬ 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (kan)", () => {
		const samples = [
			"ಓಬದ್ಯ. 1:1",
			"ಒಬದ್ಯ 1:1",
			"ಓಬದ್ಯ 1:1",
			"ಓಬ. 1:1",
			"ಓಬ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (kan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (kan)", () => {
		assert.equal(p.parse("ಯೋನನು 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("ಯೋನ. 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("ಯೋನ 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (kan)", () => {
		const samples = [
			"ಯೋನನು 1:1",
			"ಯೋನ. 1:1",
			"ಯೋನ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (kan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (kan)", () => {
		assert.equal(p.parse("ಮೀಕ. 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("ಮೀಕ 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (kan)", () => {
		const samples = [
			"ಮೀಕ. 1:1",
			"ಮೀಕ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (kan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (kan)", () => {
		assert.equal(p.parse("ನಹೂ. 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("ನಹೂಮ 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("ನಹೂ 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (kan)", () => {
		const samples = [
			"ನಹೂ. 1:1",
			"ನಹೂಮ 1:1",
			"ನಹೂ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (kan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (kan)", () => {
		assert.equal(p.parse("ಹಬಕ್ಕೂ. 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("ಹಬಕ್ಕೂಕ 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("ಹಬ. 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("ಹಬ 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (kan)", () => {
		const samples = [
			"ಹಬಕ್ಕೂ. 1:1",
			"ಹಬಕ್ಕೂಕ 1:1",
			"ಹಬ. 1:1",
			"ಹಬ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (kan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (kan)", () => {
		assert.equal(p.parse("ಚೆಫನ್ಯ 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("ಜೆಫನ್ಯ 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("ಚೆಫ. 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("ಜೆಫ. 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("ಚೆಫ 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (kan)", () => {
		const samples = [
			"ಚೆಫನ್ಯ 1:1",
			"ಜೆಫನ್ಯ 1:1",
			"ಚೆಫ. 1:1",
			"ಜೆಫ. 1:1",
			"ಚೆಫ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (kan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (kan)", () => {
		assert.equal(p.parse("ಹಗ್ಗಾ. 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("ಹಗ್ಗಾಯ 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("ಹಗ್ಗಾ 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (kan)", () => {
		const samples = [
			"ಹಗ್ಗಾ. 1:1",
			"ಹಗ್ಗಾಯ 1:1",
			"ಹಗ್ಗಾ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (kan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (kan)", () => {
		assert.equal(p.parse("ಜೆಕರ್ಯ 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("ಜೆಕ. 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("ಜೆಕ 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (kan)", () => {
		const samples = [
			"ಜೆಕರ್ಯ 1:1",
			"ಜೆಕ. 1:1",
			"ಜೆಕ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (kan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (kan)", () => {
		assert.equal(p.parse("ಮಲಾಕಿಯ 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("ಮಲಾಕಿ 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("ಮಲಾ. 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("ಮಲಾ 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (kan)", () => {
		const samples = [
			"ಮಲಾಕಿಯ 1:1",
			"ಮಲಾಕಿ 1:1",
			"ಮಲಾ. 1:1",
			"ಮಲಾ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (kan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (kan)", () => {
		assert.equal(p.parse("ಮತ್ತಾಯನ ಸುವಾರ್ತೆ 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("ಮತ್ತಾ. 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("ಮತ್ತಾಯ 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("ಮಾತೆವ್ 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("ಮತ್ತಾ 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (kan)", () => {
		const samples = [
			"ಮತ್ತಾಯನ ಸುವಾರ್ತೆ 1:1",
			"ಮತ್ತಾ. 1:1",
			"ಮತ್ತಾಯ 1:1",
			"ಮಾತೆವ್ 1:1",
			"ಮತ್ತಾ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (kan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (kan)", () => {
		assert.equal(p.parse("ಮಾರ್ಕನ ಸುವಾರ್ತೆ 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("ಮಾರ್ಕ. 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("ಮಾರ್ಕ್ 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("ಮಾರ್ಕ 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (kan)", () => {
		const samples = [
			"ಮಾರ್ಕನ ಸುವಾರ್ತೆ 1:1",
			"ಮಾರ್ಕ. 1:1",
			"ಮಾರ್ಕ್ 1:1",
			"ಮಾರ್ಕ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (kan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (kan)", () => {
		assert.equal(p.parse("ಲೂಕನ ಸುವಾರ್ತೆ 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("ಲುಕ್ 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("ಲೂಕ. 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("ಲೂಕ 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (kan)", () => {
		const samples = [
			"ಲೂಕನ ಸುವಾರ್ತೆ 1:1",
			"ಲುಕ್ 1:1",
			"ಲೂಕ. 1:1",
			"ಲೂಕ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (kan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (kan)", () => {
		assert.equal(p.parse("ಯೋಹಾನನು ಬರೆದ ಮೊದಲನೆ ಪತ್ರ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1ಯೋಹಾ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 ಯೊವಾನ್ನನು 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 ಜುವಾಂವ್ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 ಯೋಹಾನನು 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 ಯೊವಾ. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 ಯೋಹಾ. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 ಯೋಹಾನ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 ಜುವಾ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 ಯೋಹಾ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. ಯೊವಾನ್ನನು 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. ಜುವಾಂವ್ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. ಯೋಹಾನನು 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. ಯೊವಾ. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. ಯೋಹಾ. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. ಯೋಹಾನ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. ಜುವಾ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. ಯೋಹಾ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("೧ ಯೊವಾನ್ನನು 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("೧ ಜುವಾಂವ್ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("೧ ಯೋಹಾನನು 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("೧ ಯೊವಾ. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("೧ ಯೋಹಾ. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("೧ ಯೋಹಾನ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("೧ ಜುವಾ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("೧ ಯೋಹಾ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("೧. ಯೊವಾನ್ನನು 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("೧. ಜುವಾಂವ್ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("೧. ಯೋಹಾನನು 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("೧. ಯೊವಾ. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("೧. ಯೋಹಾ. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("೧. ಯೋಹಾನ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("೧. ಜುವಾ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("೧. ಯೋಹಾ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (kan)", () => {
		const samples = [
			"ಯೋಹಾನನು ಬರೆದ ಮೊದಲನೆ ಪತ್ರ 1:1",
			"1ಯೋಹಾ 1:1",
			"1 ಯೊವಾನ್ನನು 1:1",
			"1 ಜುವಾಂವ್ 1:1",
			"1 ಯೋಹಾನನು 1:1",
			"1 ಯೊವಾ. 1:1",
			"1 ಯೋಹಾ. 1:1",
			"1 ಯೋಹಾನ 1:1",
			"1 ಜುವಾ 1:1",
			"1 ಯೋಹಾ 1:1",
			"1. ಯೊವಾನ್ನನು 1:1",
			"1. ಜುವಾಂವ್ 1:1",
			"1. ಯೋಹಾನನು 1:1",
			"1. ಯೊವಾ. 1:1",
			"1. ಯೋಹಾ. 1:1",
			"1. ಯೋಹಾನ 1:1",
			"1. ಜುವಾ 1:1",
			"1. ಯೋಹಾ 1:1",
			"೧ ಯೊವಾನ್ನನು 1:1",
			"೧ ಜುವಾಂವ್ 1:1",
			"೧ ಯೋಹಾನನು 1:1",
			"೧ ಯೊವಾ. 1:1",
			"೧ ಯೋಹಾ. 1:1",
			"೧ ಯೋಹಾನ 1:1",
			"೧ ಜುವಾ 1:1",
			"೧ ಯೋಹಾ 1:1",
			"೧. ಯೊವಾನ್ನನು 1:1",
			"೧. ಜುವಾಂವ್ 1:1",
			"೧. ಯೋಹಾನನು 1:1",
			"೧. ಯೊವಾ. 1:1",
			"೧. ಯೋಹಾ. 1:1",
			"೧. ಯೋಹಾನ 1:1",
			"೧. ಜುವಾ 1:1",
			"೧. ಯೋಹಾ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (kan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (kan)", () => {
		assert.equal(p.parse("ಯೋಹಾನನು ಬರೆದ ಎರಡನೆ ಪತ್ರ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2ಯೋಹಾ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 ಯೊವಾನ್ನನು 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 ಜುವಾಂವ್ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 ಯೋಹಾನನು 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 ಯೊವಾ. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 ಯೋಹಾ. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 ಯೋಹಾನ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 ಜುವಾ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 ಯೋಹಾ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. ಯೊವಾನ್ನನು 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. ಜುವಾಂವ್ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. ಯೋಹಾನನು 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. ಯೊವಾ. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. ಯೋಹಾ. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. ಯೋಹಾನ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. ಜುವಾ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. ಯೋಹಾ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("೨ ಯೊವಾನ್ನನು 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("೨ ಜುವಾಂವ್ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("೨ ಯೋಹಾನನು 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("೨ ಯೊವಾ. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("೨ ಯೋಹಾ. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("೨ ಯೋಹಾನ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("೨ ಜುವಾ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("೨ ಯೋಹಾ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("೨. ಯೊವಾನ್ನನು 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("೨. ಜುವಾಂವ್ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("೨. ಯೋಹಾನನು 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("೨. ಯೊವಾ. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("೨. ಯೋಹಾ. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("೨. ಯೋಹಾನ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("೨. ಜುವಾ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("೨. ಯೋಹಾ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (kan)", () => {
		const samples = [
			"ಯೋಹಾನನು ಬರೆದ ಎರಡನೆ ಪತ್ರ 1:1",
			"2ಯೋಹಾ 1:1",
			"2 ಯೊವಾನ್ನನು 1:1",
			"2 ಜುವಾಂವ್ 1:1",
			"2 ಯೋಹಾನನು 1:1",
			"2 ಯೊವಾ. 1:1",
			"2 ಯೋಹಾ. 1:1",
			"2 ಯೋಹಾನ 1:1",
			"2 ಜುವಾ 1:1",
			"2 ಯೋಹಾ 1:1",
			"2. ಯೊವಾನ್ನನು 1:1",
			"2. ಜುವಾಂವ್ 1:1",
			"2. ಯೋಹಾನನು 1:1",
			"2. ಯೊವಾ. 1:1",
			"2. ಯೋಹಾ. 1:1",
			"2. ಯೋಹಾನ 1:1",
			"2. ಜುವಾ 1:1",
			"2. ಯೋಹಾ 1:1",
			"೨ ಯೊವಾನ್ನನು 1:1",
			"೨ ಜುವಾಂವ್ 1:1",
			"೨ ಯೋಹಾನನು 1:1",
			"೨ ಯೊವಾ. 1:1",
			"೨ ಯೋಹಾ. 1:1",
			"೨ ಯೋಹಾನ 1:1",
			"೨ ಜುವಾ 1:1",
			"೨ ಯೋಹಾ 1:1",
			"೨. ಯೊವಾನ್ನನು 1:1",
			"೨. ಜುವಾಂವ್ 1:1",
			"೨. ಯೋಹಾನನು 1:1",
			"೨. ಯೊವಾ. 1:1",
			"೨. ಯೋಹಾ. 1:1",
			"೨. ಯೋಹಾನ 1:1",
			"೨. ಜುವಾ 1:1",
			"೨. ಯೋಹಾ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (kan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (kan)", () => {
		assert.equal(p.parse("ಯೋಹಾನನು ಬರೆದ ಮೂರನೆ ಪತ್ರ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 ಯೊವಾನ್ನನು 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 ಜುವಾಂವ್ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 ಯೋಹಾನನು 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("೩ ಯೊವಾ. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 ಯೋಹಾ. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 ಯೋಹಾನ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 ಜುವಾ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 ಯೋಹಾ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3ಯೋಹಾ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (kan)", () => {
		const samples = [
			"ಯೋಹಾನನು ಬರೆದ ಮೂರನೆ ಪತ್ರ 1:1",
			"3 ಯೊವಾನ್ನನು 1:1",
			"3 ಜುವಾಂವ್ 1:1",
			"3 ಯೋಹಾನನು 1:1",
			"೩ ಯೊವಾ. 1:1",
			"3 ಯೋಹಾ. 1:1",
			"3 ಯೋಹಾನ 1:1",
			"3 ಜುವಾ 1:1",
			"3 ಯೋಹಾ 1:1",
			"3ಯೋಹಾ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (kan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (kan)", () => {
		assert.equal(p.parse("ಯೋಹಾನನ ಸುವಾರ್ತೆ 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ಜುವಾಂವ್ 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ಯೊವಾನ್ನ 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ಯೊವಾ. 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ಯೋಹಾ. 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ಯೋಹಾನ 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ಯೋಹಾ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (kan)", () => {
		const samples = [
			"ಯೋಹಾನನ ಸುವಾರ್ತೆ 1:1",
			"ಜುವಾಂವ್ 1:1",
			"ಯೊವಾನ್ನ 1:1",
			"ಯೊವಾ. 1:1",
			"ಯೋಹಾ. 1:1",
			"ಯೋಹಾನ 1:1",
			"ಯೋಹಾ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (kan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (kan)", () => {
		assert.equal(p.parse("ಪ್ರೇಷಿತರ ಕಾರ್ಯಕಲಾಪಗಳು 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("ಅಪೊಸ್ತಲರ ಕಾರ್ಯಗಳು 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("ಅಪೊಸ್ತಲರ ಕೃತ್ಯಗಳು 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("ಅಪೊಸ್ತಲಾಂಚಿ ಕಾಮಾ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("ಪ್ರೇ. ಕಾ. 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("ಅ. ಕೃ. 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("ಅ. ಕೃ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("ಅ.ಕಾ. 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("ಅ.ಕಾ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (kan)", () => {
		const samples = [
			"ಪ್ರೇಷಿತರ ಕಾರ್ಯಕಲಾಪಗಳು 1:1",
			"ಅಪೊಸ್ತಲರ ಕಾರ್ಯಗಳು 1:1",
			"ಅಪೊಸ್ತಲರ ಕೃತ್ಯಗಳು 1:1",
			"ಅಪೊಸ್ತಲಾಂಚಿ ಕಾಮಾ 1:1",
			"ಪ್ರೇ. ಕಾ. 1:1",
			"ಅ. ಕೃ. 1:1",
			"ಅ. ಕೃ 1:1",
			"ಅ.ಕಾ. 1:1",
			"ಅ.ಕಾ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (kan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (kan)", () => {
		assert.equal(p.parse("ರೋಮ್‌ನಗರದವರಿಗೆ ಬರೆದ ಪತ್ರ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("ರೋಮಾಪುರದವರಿಗೆ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("ರೊಮ್‍ಕಾರಾ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("ರೋಮನರಿಗೆ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("ರೋಮ್‌. 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("ರೋಮಾ. 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("ರೊಮ್ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("ರೋಮ. 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("ರೋಮಾ 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (kan)", () => {
		const samples = [
			"ರೋಮ್‌ನಗರದವರಿಗೆ ಬರೆದ ಪತ್ರ 1:1",
			"ರೋಮಾಪುರದವರಿಗೆ 1:1",
			"ರೊಮ್‍ಕಾರಾ 1:1",
			"ರೋಮನರಿಗೆ 1:1",
			"ರೋಮ್‌. 1:1",
			"ರೋಮಾ. 1:1",
			"ರೊಮ್ 1:1",
			"ರೋಮ. 1:1",
			"ರೋಮಾ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (kan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (kan)", () => {
		assert.equal(p.parse("ಕೊರಿಂಥದವರಿಗೆ ಬರೆದ ಮೊದಲನೆ ಪತ್ರ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1ಕೊರಿ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 ಕೊರಿಂಥದವರಿಗೆ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 ಕೊರಿಂಥಿಯರಿಗೆ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 ಕೊರಿಂಥ. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 ಕೊರಿಂಥ್ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 ಕೊರಿಂಥ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 ಕೊರಿ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. ಕೊರಿಂಥದವರಿಗೆ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. ಕೊರಿಂಥಿಯರಿಗೆ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. ಕೊರಿಂಥ. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. ಕೊರಿಂಥ್ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. ಕೊರಿಂಥ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. ಕೊರಿ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("೧ ಕೊರಿಂಥದವರಿಗೆ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("೧ ಕೊರಿಂಥಿಯರಿಗೆ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("೧ ಕೊರಿಂಥ. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("೧ ಕೊರಿಂಥ್ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("೧ ಕೊರಿಂಥ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("೧ ಕೊರಿ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("೧. ಕೊರಿಂಥದವರಿಗೆ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("೧. ಕೊರಿಂಥಿಯರಿಗೆ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("೧. ಕೊರಿಂಥ. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("೧. ಕೊರಿಂಥ್ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("೧. ಕೊರಿಂಥ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("೧. ಕೊರಿ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (kan)", () => {
		const samples = [
			"ಕೊರಿಂಥದವರಿಗೆ ಬರೆದ ಮೊದಲನೆ ಪತ್ರ 1:1",
			"1ಕೊರಿ 1:1",
			"1 ಕೊರಿಂಥದವರಿಗೆ 1:1",
			"1 ಕೊರಿಂಥಿಯರಿಗೆ 1:1",
			"1 ಕೊರಿಂಥ. 1:1",
			"1 ಕೊರಿಂಥ್ 1:1",
			"1 ಕೊರಿಂಥ 1:1",
			"1 ಕೊರಿ 1:1",
			"1. ಕೊರಿಂಥದವರಿಗೆ 1:1",
			"1. ಕೊರಿಂಥಿಯರಿಗೆ 1:1",
			"1. ಕೊರಿಂಥ. 1:1",
			"1. ಕೊರಿಂಥ್ 1:1",
			"1. ಕೊರಿಂಥ 1:1",
			"1. ಕೊರಿ 1:1",
			"೧ ಕೊರಿಂಥದವರಿಗೆ 1:1",
			"೧ ಕೊರಿಂಥಿಯರಿಗೆ 1:1",
			"೧ ಕೊರಿಂಥ. 1:1",
			"೧ ಕೊರಿಂಥ್ 1:1",
			"೧ ಕೊರಿಂಥ 1:1",
			"೧ ಕೊರಿ 1:1",
			"೧. ಕೊರಿಂಥದವರಿಗೆ 1:1",
			"೧. ಕೊರಿಂಥಿಯರಿಗೆ 1:1",
			"೧. ಕೊರಿಂಥ. 1:1",
			"೧. ಕೊರಿಂಥ್ 1:1",
			"೧. ಕೊರಿಂಥ 1:1",
			"೧. ಕೊರಿ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (kan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (kan)", () => {
		assert.equal(p.parse("ಕೊರಿಂಥದವರಿಗೆ ಬರೆದ ಎರಡನೆ ಪತ್ರ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2ಕೊರಿಂಥ್ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2ಕೊರಿ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 ಕೊರಿಂಥದವರಿಗೆ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 ಕೊರಿಂಥಿಯರಿಗೆ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 ಕೊರಿಂಥ. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 ಕೊರಿಂಥ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 ಕೊರಿ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. ಕೊರಿಂಥದವರಿಗೆ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. ಕೊರಿಂಥಿಯರಿಗೆ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. ಕೊರಿಂಥ. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. ಕೊರಿಂಥ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. ಕೊರಿ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("೨ ಕೊರಿಂಥದವರಿಗೆ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("೨ ಕೊರಿಂಥಿಯರಿಗೆ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("೨ ಕೊರಿಂಥ. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("೨ ಕೊರಿಂಥ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("೨ ಕೊರಿ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("೨. ಕೊರಿಂಥದವರಿಗೆ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("೨. ಕೊರಿಂಥಿಯರಿಗೆ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("೨. ಕೊರಿಂಥ. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("೨. ಕೊರಿಂಥ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("೨. ಕೊರಿ 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (kan)", () => {
		const samples = [
			"ಕೊರಿಂಥದವರಿಗೆ ಬರೆದ ಎರಡನೆ ಪತ್ರ 1:1",
			"2ಕೊರಿಂಥ್ 1:1",
			"2ಕೊರಿ 1:1",
			"2 ಕೊರಿಂಥದವರಿಗೆ 1:1",
			"2 ಕೊರಿಂಥಿಯರಿಗೆ 1:1",
			"2 ಕೊರಿಂಥ. 1:1",
			"2 ಕೊರಿಂಥ 1:1",
			"2 ಕೊರಿ 1:1",
			"2. ಕೊರಿಂಥದವರಿಗೆ 1:1",
			"2. ಕೊರಿಂಥಿಯರಿಗೆ 1:1",
			"2. ಕೊರಿಂಥ. 1:1",
			"2. ಕೊರಿಂಥ 1:1",
			"2. ಕೊರಿ 1:1",
			"೨ ಕೊರಿಂಥದವರಿಗೆ 1:1",
			"೨ ಕೊರಿಂಥಿಯರಿಗೆ 1:1",
			"೨ ಕೊರಿಂಥ. 1:1",
			"೨ ಕೊರಿಂಥ 1:1",
			"೨ ಕೊರಿ 1:1",
			"೨. ಕೊರಿಂಥದವರಿಗೆ 1:1",
			"೨. ಕೊರಿಂಥಿಯರಿಗೆ 1:1",
			"೨. ಕೊರಿಂಥ. 1:1",
			"೨. ಕೊರಿಂಥ 1:1",
			"೨. ಕೊರಿ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (kan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (kan)", () => {
		assert.equal(p.parse("ಕೊಲೊಸ್ಸೆಯವರಿಗೆ ಬರೆದ ಪತ್ರ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("ಕೊಲೊಸ್ಸೆಯವರಿಗೆ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("ಕೊಲೊಸ್ಸೆಯರಿಗೆ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("ಕೊಲೆಸ್ಸೆ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("ಕೊಲೊಸ್ಸೆ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("ಕೊಲೊ. 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("ಕೊಲೆ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("ಕೊಲೊ 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (kan)", () => {
		const samples = [
			"ಕೊಲೊಸ್ಸೆಯವರಿಗೆ ಬರೆದ ಪತ್ರ 1:1",
			"ಕೊಲೊಸ್ಸೆಯವರಿಗೆ 1:1",
			"ಕೊಲೊಸ್ಸೆಯರಿಗೆ 1:1",
			"ಕೊಲೆಸ್ಸೆ 1:1",
			"ಕೊಲೊಸ್ಸೆ 1:1",
			"ಕೊಲೊ. 1:1",
			"ಕೊಲೆ 1:1",
			"ಕೊಲೊ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (kan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (kan)", () => {
		assert.equal(p.parse("ಗಲಾತ್ಯದವರಿಗೆ ಬರೆದ ಪತ್ರ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("ಗಲಾತ್ಯದವರಿಗೆ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("ಗಲಾತ್ಯರಿಗೆ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("ಗಲಾತ್ಯ. 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("ಗಲಾತ್ಯ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("ಗಾಲಾತ್ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("ಗಲಾ. 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("ಗಲಾ 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (kan)", () => {
		const samples = [
			"ಗಲಾತ್ಯದವರಿಗೆ ಬರೆದ ಪತ್ರ 1:1",
			"ಗಲಾತ್ಯದವರಿಗೆ 1:1",
			"ಗಲಾತ್ಯರಿಗೆ 1:1",
			"ಗಲಾತ್ಯ. 1:1",
			"ಗಲಾತ್ಯ 1:1",
			"ಗಾಲಾತ್ 1:1",
			"ಗಲಾ. 1:1",
			"ಗಲಾ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (kan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (kan)", () => {
		assert.equal(p.parse("ಎಫೆಸದವರಿಗೆ ಬರೆದ ಪತ್ರ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ಎಫೆಸದವರಿಗೆ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ಎಫೆಸಿಯರಿಗೆ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ಎಫೆಜ್ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ಎಫೆಸ. 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ಎಫೆ. 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ಎಫೆಸ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ಎಫೆ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (kan)", () => {
		const samples = [
			"ಎಫೆಸದವರಿಗೆ ಬರೆದ ಪತ್ರ 1:1",
			"ಎಫೆಸದವರಿಗೆ 1:1",
			"ಎಫೆಸಿಯರಿಗೆ 1:1",
			"ಎಫೆಜ್ 1:1",
			"ಎಫೆಸ. 1:1",
			"ಎಫೆ. 1:1",
			"ಎಫೆಸ 1:1",
			"ಎಫೆ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (kan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (kan)", () => {
		assert.equal(p.parse("ಫಿಲಿಪ್ಪಿಯವರಿಗೆ ಬರೆದ ಪತ್ರ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ಫಿಲಿಪ್ಪಿಯವರಿಗೆ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ಫಿಲಿಪ್ಪಿಯರಿಗೆ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ಫಿಲಿಪ್ಪಿ. 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ಫಿಲಿಪ್ಪಿ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ಫಿಲಿ. 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (kan)", () => {
		const samples = [
			"ಫಿಲಿಪ್ಪಿಯವರಿಗೆ ಬರೆದ ಪತ್ರ 1:1",
			"ಫಿಲಿಪ್ಪಿಯವರಿಗೆ 1:1",
			"ಫಿಲಿಪ್ಪಿಯರಿಗೆ 1:1",
			"ಫಿಲಿಪ್ಪಿ. 1:1",
			"ಫಿಲಿಪ್ಪಿ 1:1",
			"ಫಿಲಿ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (kan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (kan)", () => {
		assert.equal(p.parse("ಥೆಸಲೋನಿಕದವರಿಗೆ ಬರೆದ ಮೊದಲನೆ ಪತ್ರ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1ಥೆಸ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 ಥೆಸ್ಸಾಲೊನಿಕಾಕಾರಾ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 ಥೆಸಲೋನಿಕದವರಿಗೆ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 ಥೆಸಲೋನಿಯರಿಗೆ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 ಥೆಸಲೋನಿಕದ. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 ಥಸ್ಸಾ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 ಥೆಸ. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 ಥೆಸ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. ಥೆಸ್ಸಾಲೊನಿಕಾಕಾರಾ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. ಥೆಸಲೋನಿಕದವರಿಗೆ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. ಥೆಸಲೋನಿಯರಿಗೆ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. ಥೆಸಲೋನಿಕದ. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. ಥಸ್ಸಾ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. ಥೆಸ. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. ಥೆಸ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("೧ ಥೆಸ್ಸಾಲೊನಿಕಾಕಾರಾ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("೧ ಥೆಸಲೋನಿಕದವರಿಗೆ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("೧ ಥೆಸಲೋನಿಯರಿಗೆ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("೧ ಥೆಸಲೋನಿಕದ. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("೧ ಥಸ್ಸಾ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("೧ ಥೆಸ. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("೧ ಥೆಸ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("೧. ಥೆಸ್ಸಾಲೊನಿಕಾಕಾರಾ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("೧. ಥೆಸಲೋನಿಕದವರಿಗೆ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("೧. ಥೆಸಲೋನಿಯರಿಗೆ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("೧. ಥೆಸಲೋನಿಕದ. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("೧. ಥಸ್ಸಾ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("೧. ಥೆಸ. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("೧. ಥೆಸ 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (kan)", () => {
		const samples = [
			"ಥೆಸಲೋನಿಕದವರಿಗೆ ಬರೆದ ಮೊದಲನೆ ಪತ್ರ 1:1",
			"1ಥೆಸ 1:1",
			"1 ಥೆಸ್ಸಾಲೊನಿಕಾಕಾರಾ 1:1",
			"1 ಥೆಸಲೋನಿಕದವರಿಗೆ 1:1",
			"1 ಥೆಸಲೋನಿಯರಿಗೆ 1:1",
			"1 ಥೆಸಲೋನಿಕದ. 1:1",
			"1 ಥಸ್ಸಾ 1:1",
			"1 ಥೆಸ. 1:1",
			"1 ಥೆಸ 1:1",
			"1. ಥೆಸ್ಸಾಲೊನಿಕಾಕಾರಾ 1:1",
			"1. ಥೆಸಲೋನಿಕದವರಿಗೆ 1:1",
			"1. ಥೆಸಲೋನಿಯರಿಗೆ 1:1",
			"1. ಥೆಸಲೋನಿಕದ. 1:1",
			"1. ಥಸ್ಸಾ 1:1",
			"1. ಥೆಸ. 1:1",
			"1. ಥೆಸ 1:1",
			"೧ ಥೆಸ್ಸಾಲೊನಿಕಾಕಾರಾ 1:1",
			"೧ ಥೆಸಲೋನಿಕದವರಿಗೆ 1:1",
			"೧ ಥೆಸಲೋನಿಯರಿಗೆ 1:1",
			"೧ ಥೆಸಲೋನಿಕದ. 1:1",
			"೧ ಥಸ್ಸಾ 1:1",
			"೧ ಥೆಸ. 1:1",
			"೧ ಥೆಸ 1:1",
			"೧. ಥೆಸ್ಸಾಲೊನಿಕಾಕಾರಾ 1:1",
			"೧. ಥೆಸಲೋನಿಕದವರಿಗೆ 1:1",
			"೧. ಥೆಸಲೋನಿಯರಿಗೆ 1:1",
			"೧. ಥೆಸಲೋನಿಕದ. 1:1",
			"೧. ಥಸ್ಸಾ 1:1",
			"೧. ಥೆಸ. 1:1",
			"೧. ಥೆಸ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (kan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (kan)", () => {
		assert.equal(p.parse("ಥೆಸಲೋನಿಕದವರಿಗೆ ಬರೆದ ಎರಡನೆ ಪತ್ರ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2ಥೆಸ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 ಥೆಸ್ಸಾಲೊನಿಕಾ‍ಕಾರಾಕ್ನಿ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 ಥೆಸಲೋನಿಕದವರಿಗೆ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 ಥೆಸಲೋನಿಯರಿಗೆ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 ಥೆಸಲೋನಿಕದ. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 ಥೆಸ್ಸಾ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 ಥೆಸ. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 ಥೆಸ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. ಥೆಸ್ಸಾಲೊನಿಕಾ‍ಕಾರಾಕ್ನಿ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. ಥೆಸಲೋನಿಕದವರಿಗೆ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. ಥೆಸಲೋನಿಯರಿಗೆ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. ಥೆಸಲೋನಿಕದ. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. ಥೆಸ್ಸಾ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. ಥೆಸ. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. ಥೆಸ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("೨ ಥೆಸ್ಸಾಲೊನಿಕಾ‍ಕಾರಾಕ್ನಿ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("೨ ಥೆಸಲೋನಿಕದವರಿಗೆ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("೨ ಥೆಸಲೋನಿಯರಿಗೆ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("೨ ಥೆಸಲೋನಿಕದ. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("೨ ಥೆಸ್ಸಾ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("೨ ಥೆಸ. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("೨ ಥೆಸ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("೨. ಥೆಸ್ಸಾಲೊನಿಕಾ‍ಕಾರಾಕ್ನಿ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("೨. ಥೆಸಲೋನಿಕದವರಿಗೆ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("೨. ಥೆಸಲೋನಿಯರಿಗೆ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("೨. ಥೆಸಲೋನಿಕದ. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("೨. ಥೆಸ್ಸಾ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("೨. ಥೆಸ. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("೨. ಥೆಸ 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (kan)", () => {
		const samples = [
			"ಥೆಸಲೋನಿಕದವರಿಗೆ ಬರೆದ ಎರಡನೆ ಪತ್ರ 1:1",
			"2ಥೆಸ 1:1",
			"2 ಥೆಸ್ಸಾಲೊನಿಕಾ‍ಕಾರಾಕ್ನಿ 1:1",
			"2 ಥೆಸಲೋನಿಕದವರಿಗೆ 1:1",
			"2 ಥೆಸಲೋನಿಯರಿಗೆ 1:1",
			"2 ಥೆಸಲೋನಿಕದ. 1:1",
			"2 ಥೆಸ್ಸಾ 1:1",
			"2 ಥೆಸ. 1:1",
			"2 ಥೆಸ 1:1",
			"2. ಥೆಸ್ಸಾಲೊನಿಕಾ‍ಕಾರಾಕ್ನಿ 1:1",
			"2. ಥೆಸಲೋನಿಕದವರಿಗೆ 1:1",
			"2. ಥೆಸಲೋನಿಯರಿಗೆ 1:1",
			"2. ಥೆಸಲೋನಿಕದ. 1:1",
			"2. ಥೆಸ್ಸಾ 1:1",
			"2. ಥೆಸ. 1:1",
			"2. ಥೆಸ 1:1",
			"೨ ಥೆಸ್ಸಾಲೊನಿಕಾ‍ಕಾರಾಕ್ನಿ 1:1",
			"೨ ಥೆಸಲೋನಿಕದವರಿಗೆ 1:1",
			"೨ ಥೆಸಲೋನಿಯರಿಗೆ 1:1",
			"೨ ಥೆಸಲೋನಿಕದ. 1:1",
			"೨ ಥೆಸ್ಸಾ 1:1",
			"೨ ಥೆಸ. 1:1",
			"೨ ಥೆಸ 1:1",
			"೨. ಥೆಸ್ಸಾಲೊನಿಕಾ‍ಕಾರಾಕ್ನಿ 1:1",
			"೨. ಥೆಸಲೋನಿಕದವರಿಗೆ 1:1",
			"೨. ಥೆಸಲೋನಿಯರಿಗೆ 1:1",
			"೨. ಥೆಸಲೋನಿಕದ. 1:1",
			"೨. ಥೆಸ್ಸಾ 1:1",
			"೨. ಥೆಸ. 1:1",
			"೨. ಥೆಸ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (kan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (kan)", () => {
		assert.equal(p.parse("ತಿಮೊಥೆಯನಿಗೆ ಬರೆದ ಮೊದಲನೆ ಪತ್ರ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1ತಿಮೊ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 ತಿಮೊಥೆಯನಿಗೆ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 ತಿಮೊಥೇಯನಿಗೆ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 ತಿಮೊಥೆ. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 ತಿಮೊಥಿ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 ತಿಮೊಥೆ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 ತಿಮೊ. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 ತಿಮೊ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. ತಿಮೊಥೆಯನಿಗೆ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. ತಿಮೊಥೇಯನಿಗೆ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. ತಿಮೊಥೆ. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. ತಿಮೊಥಿ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. ತಿಮೊಥೆ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. ತಿಮೊ. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. ತಿಮೊ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("೧ ತಿಮೊಥೆಯನಿಗೆ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("೧ ತಿಮೊಥೇಯನಿಗೆ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("೧ ತಿಮೊಥೆ. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("೧ ತಿಮೊಥಿ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("೧ ತಿಮೊಥೆ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("೧ ತಿಮೊ. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("೧ ತಿಮೊ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("೧. ತಿಮೊಥೆಯನಿಗೆ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("೧. ತಿಮೊಥೇಯನಿಗೆ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("೧. ತಿಮೊಥೆ. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("೧. ತಿಮೊಥಿ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("೧. ತಿಮೊಥೆ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("೧. ತಿಮೊ. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("೧. ತಿಮೊ 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (kan)", () => {
		const samples = [
			"ತಿಮೊಥೆಯನಿಗೆ ಬರೆದ ಮೊದಲನೆ ಪತ್ರ 1:1",
			"1ತಿಮೊ 1:1",
			"1 ತಿಮೊಥೆಯನಿಗೆ 1:1",
			"1 ತಿಮೊಥೇಯನಿಗೆ 1:1",
			"1 ತಿಮೊಥೆ. 1:1",
			"1 ತಿಮೊಥಿ 1:1",
			"1 ತಿಮೊಥೆ 1:1",
			"1 ತಿಮೊ. 1:1",
			"1 ತಿಮೊ 1:1",
			"1. ತಿಮೊಥೆಯನಿಗೆ 1:1",
			"1. ತಿಮೊಥೇಯನಿಗೆ 1:1",
			"1. ತಿಮೊಥೆ. 1:1",
			"1. ತಿಮೊಥಿ 1:1",
			"1. ತಿಮೊಥೆ 1:1",
			"1. ತಿಮೊ. 1:1",
			"1. ತಿಮೊ 1:1",
			"೧ ತಿಮೊಥೆಯನಿಗೆ 1:1",
			"೧ ತಿಮೊಥೇಯನಿಗೆ 1:1",
			"೧ ತಿಮೊಥೆ. 1:1",
			"೧ ತಿಮೊಥಿ 1:1",
			"೧ ತಿಮೊಥೆ 1:1",
			"೧ ತಿಮೊ. 1:1",
			"೧ ತಿಮೊ 1:1",
			"೧. ತಿಮೊಥೆಯನಿಗೆ 1:1",
			"೧. ತಿಮೊಥೇಯನಿಗೆ 1:1",
			"೧. ತಿಮೊಥೆ. 1:1",
			"೧. ತಿಮೊಥಿ 1:1",
			"೧. ತಿಮೊಥೆ 1:1",
			"೧. ತಿಮೊ. 1:1",
			"೧. ತಿಮೊ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (kan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (kan)", () => {
		assert.equal(p.parse("ತಿಮೊಥೆಯನಿಗೆ ಬರೆದ ಎರಡನೆ ಪತ್ರ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2ತಿಮೊ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 ತಿಮೊಥೆಯನಿಗೆ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 ತಿಮೊಥೇಯನಿಗೆ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 ತಿಮೊಥೆ. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 ತಿಮೊಥಿ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 ತಿಮೊಥೆ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 ತಿಮೊ. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 ತಿಮೊ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. ತಿಮೊಥೆಯನಿಗೆ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. ತಿಮೊಥೇಯನಿಗೆ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. ತಿಮೊಥೆ. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. ತಿಮೊಥಿ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. ತಿಮೊಥೆ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. ತಿಮೊ. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. ತಿಮೊ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("೨ ತಿಮೊಥೆಯನಿಗೆ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("೨ ತಿಮೊಥೇಯನಿಗೆ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("೨ ತಿಮೊಥೆ. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("೨ ತಿಮೊಥಿ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("೨ ತಿಮೊಥೆ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("೨ ತಿಮೊ. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("೨ ತಿಮೊ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("೨. ತಿಮೊಥೆಯನಿಗೆ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("೨. ತಿಮೊಥೇಯನಿಗೆ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("೨. ತಿಮೊಥೆ. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("೨. ತಿಮೊಥಿ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("೨. ತಿಮೊಥೆ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("೨. ತಿಮೊ. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("೨. ತಿಮೊ 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (kan)", () => {
		const samples = [
			"ತಿಮೊಥೆಯನಿಗೆ ಬರೆದ ಎರಡನೆ ಪತ್ರ 1:1",
			"2ತಿಮೊ 1:1",
			"2 ತಿಮೊಥೆಯನಿಗೆ 1:1",
			"2 ತಿಮೊಥೇಯನಿಗೆ 1:1",
			"2 ತಿಮೊಥೆ. 1:1",
			"2 ತಿಮೊಥಿ 1:1",
			"2 ತಿಮೊಥೆ 1:1",
			"2 ತಿಮೊ. 1:1",
			"2 ತಿಮೊ 1:1",
			"2. ತಿಮೊಥೆಯನಿಗೆ 1:1",
			"2. ತಿಮೊಥೇಯನಿಗೆ 1:1",
			"2. ತಿಮೊಥೆ. 1:1",
			"2. ತಿಮೊಥಿ 1:1",
			"2. ತಿಮೊಥೆ 1:1",
			"2. ತಿಮೊ. 1:1",
			"2. ತಿಮೊ 1:1",
			"೨ ತಿಮೊಥೆಯನಿಗೆ 1:1",
			"೨ ತಿಮೊಥೇಯನಿಗೆ 1:1",
			"೨ ತಿಮೊಥೆ. 1:1",
			"೨ ತಿಮೊಥಿ 1:1",
			"೨ ತಿಮೊಥೆ 1:1",
			"೨ ತಿಮೊ. 1:1",
			"೨ ತಿಮೊ 1:1",
			"೨. ತಿಮೊಥೆಯನಿಗೆ 1:1",
			"೨. ತಿಮೊಥೇಯನಿಗೆ 1:1",
			"೨. ತಿಮೊಥೆ. 1:1",
			"೨. ತಿಮೊಥಿ 1:1",
			"೨. ತಿಮೊಥೆ 1:1",
			"೨. ತಿಮೊ. 1:1",
			"೨. ತಿಮೊ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (kan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (kan)", () => {
		assert.equal(p.parse("ತೀತನಿಗೆ ಬರೆದ ಪತ್ರ 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("ತೀತನಿಗೆ 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("ತಿತಾಕ್ 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("ತಿತ್ 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("ತೀತ. 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("ತೀತ 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (kan)", () => {
		const samples = [
			"ತೀತನಿಗೆ ಬರೆದ ಪತ್ರ 1:1",
			"ತೀತನಿಗೆ 1:1",
			"ತಿತಾಕ್ 1:1",
			"ತಿತ್ 1:1",
			"ತೀತ. 1:1",
			"ತೀತ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (kan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (kan)", () => {
		assert.equal(p.parse("ಫಿಲೆಮೋನನಿಗೆ ಬರೆದ ಪತ್ರ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ಫಿಲೆಮೋನನಿಗೆ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ಫಿಲೆಮುನ್ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ಫಿಲೆಮೊನ್ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ಫಿಲೆಮೋ. 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ಫಿಲೆಮೋನ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ಫಿಲೆ. 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ಫಿಲೆ 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (kan)", () => {
		const samples = [
			"ಫಿಲೆಮೋನನಿಗೆ ಬರೆದ ಪತ್ರ 1:1",
			"ಫಿಲೆಮೋನನಿಗೆ 1:1",
			"ಫಿಲೆಮುನ್ 1:1",
			"ಫಿಲೆಮೊನ್ 1:1",
			"ಫಿಲೆಮೋ. 1:1",
			"ಫಿಲೆಮೋನ 1:1",
			"ಫಿಲೆ. 1:1",
			"ಫಿಲೆ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (kan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (kan)", () => {
		assert.equal(p.parse("ಇಬ್ರಿಯರಿಗೆ ಬರೆದ ಪತ್ರ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ಹಿಬ್ರಿಯರಿಗೆ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ಇಬ್ರಿಯರಿಗೆ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ಹೆಬ್ರೆವ್ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ಹಿಬ್ರಿ. 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ಇಬ್ರಿ. 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ಇಬ್ರಿ 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (kan)", () => {
		const samples = [
			"ಇಬ್ರಿಯರಿಗೆ ಬರೆದ ಪತ್ರ 1:1",
			"ಹಿಬ್ರಿಯರಿಗೆ 1:1",
			"ಇಬ್ರಿಯರಿಗೆ 1:1",
			"ಹೆಬ್ರೆವ್ 1:1",
			"ಹಿಬ್ರಿ. 1:1",
			"ಇಬ್ರಿ. 1:1",
			"ಇಬ್ರಿ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (kan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (kan)", () => {
		assert.equal(p.parse("ಯಾಕೋಬನು ಬರೆದ ಪತ್ರ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ಯಾಕೋಬನು 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ಜಾಕೊಬ್ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ಯಕೋಬನು 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ಯಾಕೋಬ. 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ಯಾಕೋ. 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ಯಾಕೋಬ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ಜಾಕೊ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ಯಾಕೋ 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (kan)", () => {
		const samples = [
			"ಯಾಕೋಬನು ಬರೆದ ಪತ್ರ 1:1",
			"ಯಾಕೋಬನು 1:1",
			"ಜಾಕೊಬ್ 1:1",
			"ಯಕೋಬನು 1:1",
			"ಯಾಕೋಬ. 1:1",
			"ಯಾಕೋ. 1:1",
			"ಯಾಕೋಬ 1:1",
			"ಜಾಕೊ 1:1",
			"ಯಾಕೋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (kan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (kan)", () => {
		assert.equal(p.parse("ಪೇತ್ರನು ಬರೆದ ಮೊದಲನೆ ಪತ್ರ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("ಪೆದ್ರುಚಿ ಪಯ್ಲಿಚಿ ಚಿಟ್ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1ಪೇತ್ರ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 ಪೇತ್ರನು 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 ಪೆದ್ರು 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 ಪೇತ್ರ. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 ಪೇತ್ರ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. ಪೇತ್ರನು 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. ಪೆದ್ರು 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. ಪೇತ್ರ. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. ಪೇತ್ರ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("೧ ಪೇತ್ರನು 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("೧ ಪೆದ್ರು 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("೧ ಪೇತ್ರ. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("೧ ಪೇತ್ರ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("೧. ಪೇತ್ರನು 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("೧. ಪೆದ್ರು 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("೧. ಪೇತ್ರ. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("೧. ಪೇತ್ರ 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (kan)", () => {
		const samples = [
			"ಪೇತ್ರನು ಬರೆದ ಮೊದಲನೆ ಪತ್ರ 1:1",
			"ಪೆದ್ರುಚಿ ಪಯ್ಲಿಚಿ ಚಿಟ್ 1:1",
			"1ಪೇತ್ರ 1:1",
			"1 ಪೇತ್ರನು 1:1",
			"1 ಪೆದ್ರು 1:1",
			"1 ಪೇತ್ರ. 1:1",
			"1 ಪೇತ್ರ 1:1",
			"1. ಪೇತ್ರನು 1:1",
			"1. ಪೆದ್ರು 1:1",
			"1. ಪೇತ್ರ. 1:1",
			"1. ಪೇತ್ರ 1:1",
			"೧ ಪೇತ್ರನು 1:1",
			"೧ ಪೆದ್ರು 1:1",
			"೧ ಪೇತ್ರ. 1:1",
			"೧ ಪೇತ್ರ 1:1",
			"೧. ಪೇತ್ರನು 1:1",
			"೧. ಪೆದ್ರು 1:1",
			"೧. ಪೇತ್ರ. 1:1",
			"೧. ಪೇತ್ರ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (kan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (kan)", () => {
		assert.equal(p.parse("ಪೇತ್ರನು ಬರೆದ ಎರಡನೆ ಪತ್ರ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("ಪೆದ್ರುಚಿ ದುಸ್ರಿ ಚಿಟ್ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2ಪೇತ್ರ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 ಪೇತ್ರನು 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 ಪೆದ್ರು 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 ಪೇತ್ರ. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 ಪೇತ್ರ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. ಪೇತ್ರನು 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. ಪೆದ್ರು 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. ಪೇತ್ರ. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. ಪೇತ್ರ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("೨ ಪೇತ್ರನು 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("೨ ಪೆದ್ರು 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("೨ ಪೇತ್ರ. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("೨ ಪೇತ್ರ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("೨. ಪೇತ್ರನು 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("೨. ಪೆದ್ರು 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("೨. ಪೇತ್ರ. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("೨. ಪೇತ್ರ 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (kan)", () => {
		const samples = [
			"ಪೇತ್ರನು ಬರೆದ ಎರಡನೆ ಪತ್ರ 1:1",
			"ಪೆದ್ರುಚಿ ದುಸ್ರಿ ಚಿಟ್ 1:1",
			"2ಪೇತ್ರ 1:1",
			"2 ಪೇತ್ರನು 1:1",
			"2 ಪೆದ್ರು 1:1",
			"2 ಪೇತ್ರ. 1:1",
			"2 ಪೇತ್ರ 1:1",
			"2. ಪೇತ್ರನು 1:1",
			"2. ಪೆದ್ರು 1:1",
			"2. ಪೇತ್ರ. 1:1",
			"2. ಪೇತ್ರ 1:1",
			"೨ ಪೇತ್ರನು 1:1",
			"೨ ಪೆದ್ರು 1:1",
			"೨ ಪೇತ್ರ. 1:1",
			"೨ ಪೇತ್ರ 1:1",
			"೨. ಪೇತ್ರನು 1:1",
			"೨. ಪೆದ್ರು 1:1",
			"೨. ಪೇತ್ರ. 1:1",
			"೨. ಪೇತ್ರ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (kan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (kan)", () => {
		assert.equal(p.parse("ಯೂದನು ಬರೆದ ಪತ್ರ 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("ಯೂದನು 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("ಜುದ್ 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("ಯೂದ. 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("ಯೂದ 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (kan)", () => {
		const samples = [
			"ಯೂದನು ಬರೆದ ಪತ್ರ 1:1",
			"ಯೂದನು 1:1",
			"ಜುದ್ 1:1",
			"ಯೂದ. 1:1",
			"ಯೂದ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (kan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (kan)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("ಯೋಹಾನನು ಬರೆದ ಮೊದಲನೆ ಪತ್ರ - ಯೋಹಾನನು ಬರೆದ ಮೂರನೆ ಪತ್ರ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("ಯೋಹಾನನು ಬರೆದ ಮೊದಲನೆ ಪತ್ರ – ಯೋಹಾನನು ಬರೆದ ಮೂರನೆ ಪತ್ರ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("ಯೋಹಾನನು ಬರೆದ ಮೊದಲನೆ ಪತ್ರ — ಯೋಹಾನನು ಬರೆದ ಮೂರನೆ ಪತ್ರ").osis(), "1John.1-3John.1");
	});
});
