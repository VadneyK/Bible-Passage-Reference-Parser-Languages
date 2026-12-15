import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/dnj.js";

describe("Localized book Rev (dnj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (dnj)", () => {
		assert.equal(p.parse("'Dhɛbhowunta 'sëëdhɛ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("'Dhɛb 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (dnj)", () => {
		const samples = [
			"'Dhɛbhowunta 'sëëdhɛ 1:1",
			"'Dhɛb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (dnj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (dnj)", () => {
		assert.equal(p.parse("Wrúfè 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Wrú 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (dnj)", () => {
		const samples = [
			"Wrúfè 1:1",
			"Wrú 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (dnj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (dnj)", () => {
		assert.equal(p.parse("1 Sámìɔ̀ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sámì 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sámìɔ̀ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sámì 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (dnj)", () => {
		const samples = [
			"1 Sámìɔ̀ 1:1",
			"1 Sámì 1:1",
			"1. Sámìɔ̀ 1:1",
			"1. Sámì 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (dnj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (dnj)", () => {
		assert.equal(p.parse("2 Sámìɔ̀ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sámì 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sámìɔ̀ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sámì 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (dnj)", () => {
		const samples = [
			"2 Sámìɔ̀ 1:1",
			"2 Sámì 1:1",
			"2. Sámìɔ̀ 1:1",
			"2. Sámì 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (dnj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (dnj)", () => {
		assert.equal(p.parse("Matiö 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (dnj)", () => {
		const samples = [
			"Matiö 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (dnj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (dnj)", () => {
		assert.equal(p.parse("Maakö 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Maak 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (dnj)", () => {
		const samples = [
			"Maakö 1:1",
			"Maak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (dnj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (dnj)", () => {
		assert.equal(p.parse("Lukö 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (dnj)", () => {
		const samples = [
			"Lukö 1:1",
			"Luk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (dnj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (dnj)", () => {
		assert.equal(p.parse("1 Zan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Zan 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (dnj)", () => {
		const samples = [
			"1 Zan 1:1",
			"1. Zan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (dnj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (dnj)", () => {
		assert.equal(p.parse("2 Zan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Zan 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (dnj)", () => {
		const samples = [
			"2 Zan 1:1",
			"2. Zan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (dnj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (dnj)", () => {
		assert.equal(p.parse("3 Zan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Zan 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (dnj)", () => {
		const samples = [
			"3 Zan 1:1",
			"3. Zan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (dnj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (dnj)", () => {
		assert.equal(p.parse("Zan 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (dnj)", () => {
		const samples = [
			"Zan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (dnj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (dnj)", () => {
		assert.equal(p.parse("Këyuö ‑nu 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Këyu 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (dnj)", () => {
		const samples = [
			"Këyuö ‑nu 1:1",
			"Këyu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (dnj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (dnj)", () => {
		assert.equal(p.parse("Wlɔmë 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Wlɔ 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (dnj)", () => {
		const samples = [
			"Wlɔmë 1:1",
			"Wlɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (dnj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (dnj)", () => {
		assert.equal(p.parse("1 Kolɛntö 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kolɛ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kolɛntö 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kolɛ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (dnj)", () => {
		const samples = [
			"1 Kolɛntö 1:1",
			"1 Kolɛ 1:1",
			"1. Kolɛntö 1:1",
			"1. Kolɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (dnj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (dnj)", () => {
		assert.equal(p.parse("2 Kolɛntö 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kolɛntö 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Kolɛ 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (dnj)", () => {
		const samples = [
			"2 Kolɛntö 1:1",
			"2. Kolɛntö 1:1",
			"2Kolɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (dnj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (dnj)", () => {
		assert.equal(p.parse("Kolɔsö 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kolɔ 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (dnj)", () => {
		const samples = [
			"Kolɔsö 1:1",
			"Kolɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (dnj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (dnj)", () => {
		assert.equal(p.parse("Galatö 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (dnj)", () => {
		const samples = [
			"Galatö 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (dnj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (dnj)", () => {
		assert.equal(p.parse("Efɛzö 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efɛ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (dnj)", () => {
		const samples = [
			"Efɛzö 1:1",
			"Efɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (dnj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (dnj)", () => {
		assert.equal(p.parse("Filipö 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fili 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (dnj)", () => {
		const samples = [
			"Filipö 1:1",
			"Fili 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (dnj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (dnj)", () => {
		assert.equal(p.parse("1 Tesalɔnikö 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesalɔnikö 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Tes 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (dnj)", () => {
		const samples = [
			"1 Tesalɔnikö 1:1",
			"1. Tesalɔnikö 1:1",
			"1Tes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (dnj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (dnj)", () => {
		assert.equal(p.parse("2 Tesalɔnikö 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesalɔnikö 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tes 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (dnj)", () => {
		const samples = [
			"2 Tesalɔnikö 1:1",
			"2 Tes 1:1",
			"2. Tesalɔnikö 1:1",
			"2. Tes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (dnj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (dnj)", () => {
		assert.equal(p.parse("1 Timote 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timote 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (dnj)", () => {
		const samples = [
			"1 Timote 1:1",
			"1 Tim 1:1",
			"1. Timote 1:1",
			"1. Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (dnj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (dnj)", () => {
		assert.equal(p.parse("2 Timote 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timote 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (dnj)", () => {
		const samples = [
			"2 Timote 1:1",
			"2 Tim 1:1",
			"2. Timote 1:1",
			"2. Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (dnj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (dnj)", () => {
		assert.equal(p.parse("Titö 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (dnj)", () => {
		const samples = [
			"Titö 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (dnj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (dnj)", () => {
		assert.equal(p.parse("Filemɔ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("File 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (dnj)", () => {
		const samples = [
			"Filemɔ 1:1",
			"File 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (dnj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (dnj)", () => {
		assert.equal(p.parse("Eblö 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ebl 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (dnj)", () => {
		const samples = [
			"Eblö 1:1",
			"Ebl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (dnj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (dnj)", () => {
		assert.equal(p.parse("Zakö 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Zak 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (dnj)", () => {
		const samples = [
			"Zakö 1:1",
			"Zak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (dnj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (dnj)", () => {
		assert.equal(p.parse("1 Piɛɛ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Piɛ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Piɛɛ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Piɛ 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (dnj)", () => {
		const samples = [
			"1 Piɛɛ 1:1",
			"1 Piɛ 1:1",
			"1. Piɛɛ 1:1",
			"1. Piɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (dnj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (dnj)", () => {
		assert.equal(p.parse("2 Piɛɛ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Piɛ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Piɛɛ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Piɛ 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (dnj)", () => {
		const samples = [
			"2 Piɛɛ 1:1",
			"2 Piɛ 1:1",
			"2. Piɛɛ 1:1",
			"2. Piɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (dnj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (dnj)", () => {
		assert.equal(p.parse("Zudë 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (dnj)", () => {
		const samples = [
			"Zudë 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (dnj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (dnj)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Zan - 3 Zan").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Zan – 3 Zan").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Zan — 3 Zan").osis(), "1John.1-3John.1");
	});
});
