import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/mfq.js";

describe("Localized book Rev (mfq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (mfq)", () => {
		assert.equal(p.parse("Fiitu 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Fit 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (mfq)", () => {
		const samples = [
			"Fiitu 1:1",
			"Fit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (mfq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (mfq)", () => {
		assert.equal(p.parse("Mɑɑtieo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mɑt 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (mfq)", () => {
		const samples = [
			"Mɑɑtieo 1:1",
			"Mɑt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (mfq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (mfq)", () => {
		assert.equal(p.parse("Mɑɑlk 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mɑlk 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (mfq)", () => {
		const samples = [
			"Mɑɑlk 1:1",
			"Mɑlk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (mfq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (mfq)", () => {
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (mfq)", () => {
		const samples = [
			"Luk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (mfq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (mfq)", () => {
		assert.equal(p.parse("1 Sɑn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Sɑn 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (mfq)", () => {
		const samples = [
			"1 Sɑn 1:1",
			"1. Sɑn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (mfq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (mfq)", () => {
		assert.equal(p.parse("2 Sɑn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Sɑn 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (mfq)", () => {
		const samples = [
			"2 Sɑn 1:1",
			"2. Sɑn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (mfq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (mfq)", () => {
		assert.equal(p.parse("3 Sɑn 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Sɑn 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (mfq)", () => {
		const samples = [
			"3 Sɑn 1:1",
			"3. Sɑn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (mfq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (mfq)", () => {
		assert.equal(p.parse("Sɑn 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (mfq)", () => {
		const samples = [
			"Sɑn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (mfq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (mfq)", () => {
		assert.equal(p.parse("Tuonɑ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Tuo 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (mfq)", () => {
		const samples = [
			"Tuonɑ 1:1",
			"Tuo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (mfq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (mfq)", () => {
		assert.equal(p.parse("Luonmtieb 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Luo 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (mfq)", () => {
		const samples = [
			"Luonmtieb 1:1",
			"Luo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (mfq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (mfq)", () => {
		assert.equal(p.parse("1 Kuolent-tieb 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kol 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kuolent-tieb 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kol 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (mfq)", () => {
		const samples = [
			"1 Kuolent-tieb 1:1",
			"1 Kol 1:1",
			"1. Kuolent-tieb 1:1",
			"1. Kol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (mfq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (mfq)", () => {
		assert.equal(p.parse("2 Kuolent-tieb 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kol 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kuolent-tieb 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kol 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (mfq)", () => {
		const samples = [
			"2 Kuolent-tieb 1:1",
			"2 Kol 1:1",
			"2. Kuolent-tieb 1:1",
			"2. Kol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (mfq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (mfq)", () => {
		assert.equal(p.parse("Kuoluostieb 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kuo 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (mfq)", () => {
		const samples = [
			"Kuoluostieb 1:1",
			"Kuo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (mfq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (mfq)", () => {
		assert.equal(p.parse("Gɑɑlɑɑt-tieb 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gɑl 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (mfq)", () => {
		const samples = [
			"Gɑɑlɑɑt-tieb 1:1",
			"Gɑl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (mfq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (mfq)", () => {
		assert.equal(p.parse("Efestieb 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efe 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (mfq)", () => {
		const samples = [
			"Efestieb 1:1",
			"Efe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (mfq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (mfq)", () => {
		assert.equal(p.parse("Fiiliiptieb 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fil 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (mfq)", () => {
		const samples = [
			"Fiiliiptieb 1:1",
			"Fil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (mfq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (mfq)", () => {
		assert.equal(p.parse("1 Tesɑɑluoniiktieb 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesɑɑluoniiktieb 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tes 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (mfq)", () => {
		const samples = [
			"1 Tesɑɑluoniiktieb 1:1",
			"1 Tes 1:1",
			"1. Tesɑɑluoniiktieb 1:1",
			"1. Tes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (mfq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (mfq)", () => {
		assert.equal(p.parse("2 Tesɑɑluoniiktieb 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesɑɑluoniiktieb 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tes 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (mfq)", () => {
		const samples = [
			"2 Tesɑɑluoniiktieb 1:1",
			"2 Tes 1:1",
			"2. Tesɑɑluoniiktieb 1:1",
			"2. Tes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (mfq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (mfq)", () => {
		assert.equal(p.parse("1 Tiimuote 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tiimuote 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (mfq)", () => {
		const samples = [
			"1 Tiimuote 1:1",
			"1 Tim 1:1",
			"1. Tiimuote 1:1",
			"1. Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (mfq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (mfq)", () => {
		assert.equal(p.parse("2 Tiimuote 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tiimuote 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (mfq)", () => {
		const samples = [
			"2 Tiimuote 1:1",
			"2 Tim 1:1",
			"2. Tiimuote 1:1",
			"2. Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (mfq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (mfq)", () => {
		assert.equal(p.parse("Tiit 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (mfq)", () => {
		const samples = [
			"Tiit 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (mfq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (mfq)", () => {
		assert.equal(p.parse("Fiilemɔn 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("File 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (mfq)", () => {
		const samples = [
			"Fiilemɔn 1:1",
			"File 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (mfq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (mfq)", () => {
		assert.equal(p.parse("Hebluonbɑ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (mfq)", () => {
		const samples = [
			"Hebluonbɑ 1:1",
			"Heb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (mfq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (mfq)", () => {
		assert.equal(p.parse("Sɑɑk 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Sɑk 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (mfq)", () => {
		const samples = [
			"Sɑɑk 1:1",
			"Sɑk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (mfq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (mfq)", () => {
		assert.equal(p.parse("1 Piɑl 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pil 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Piɑl 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pil 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (mfq)", () => {
		const samples = [
			"1 Piɑl 1:1",
			"1 Pil 1:1",
			"1. Piɑl 1:1",
			"1. Pil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (mfq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (mfq)", () => {
		assert.equal(p.parse("2 Piɑl 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pil 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Piɑl 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pil 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (mfq)", () => {
		const samples = [
			"2 Piɑl 1:1",
			"2 Pil 1:1",
			"2. Piɑl 1:1",
			"2. Pil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (mfq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (mfq)", () => {
		assert.equal(p.parse("Suud 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Sud 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (mfq)", () => {
		const samples = [
			"Suud 1:1",
			"Sud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (mfq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (mfq)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Sɑn - 3 Sɑn").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Sɑn – 3 Sɑn").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Sɑn — 3 Sɑn").osis(), "1John.1-3John.1");
	});
});
