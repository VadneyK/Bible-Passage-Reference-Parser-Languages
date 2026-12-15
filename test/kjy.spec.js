import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/kjy.js";

describe("Localized book Rev (kjy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (kjy)", () => {
		assert.equal(p.parse("Penameyaya ei 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (kjy)", () => {
		const samples = [
			"Penameyaya ei 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (kjy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (kjy)", () => {
		assert.equal(p.parse("Madiu 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (kjy)", () => {
		const samples = [
			"Madiu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (kjy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (kjy)", () => {
		assert.equal(p.parse("Maka 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (kjy)", () => {
		const samples = [
			"Maka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (kjy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (kjy)", () => {
		assert.equal(p.parse("Luka 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (kjy)", () => {
		const samples = [
			"Luka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (kjy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (kjy)", () => {
		assert.equal(p.parse("1 Dioni 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Dioni 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (kjy)", () => {
		const samples = [
			"1 Dioni 1:1",
			"1. Dioni 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (kjy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (kjy)", () => {
		assert.equal(p.parse("2 Dioni 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Dioni 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (kjy)", () => {
		const samples = [
			"2 Dioni 1:1",
			"2. Dioni 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (kjy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (kjy)", () => {
		assert.equal(p.parse("3 Dioni 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Dioni 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (kjy)", () => {
		const samples = [
			"3 Dioni 1:1",
			"3. Dioni 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (kjy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (kjy)", () => {
		assert.equal(p.parse("Dioni 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (kjy)", () => {
		const samples = [
			"Dioni 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (kjy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (kjy)", () => {
		assert.equal(p.parse("Aposolo 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (kjy)", () => {
		const samples = [
			"Aposolo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (kjy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (kjy)", () => {
		assert.equal(p.parse("Romo 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (kjy)", () => {
		const samples = [
			"Romo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (kjy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (kjy)", () => {
		assert.equal(p.parse("1 Korindi 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korindi 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (kjy)", () => {
		const samples = [
			"1 Korindi 1:1",
			"1. Korindi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (kjy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (kjy)", () => {
		assert.equal(p.parse("2 Korindi 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korindi 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (kjy)", () => {
		const samples = [
			"2 Korindi 1:1",
			"2. Korindi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (kjy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (kjy)", () => {
		assert.equal(p.parse("Kolosi 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (kjy)", () => {
		const samples = [
			"Kolosi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (kjy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (kjy)", () => {
		assert.equal(p.parse("Galaesia 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (kjy)", () => {
		const samples = [
			"Galaesia 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (kjy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (kjy)", () => {
		assert.equal(p.parse("Epesusi 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (kjy)", () => {
		const samples = [
			"Epesusi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (kjy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (kjy)", () => {
		assert.equal(p.parse("Pilipai 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (kjy)", () => {
		const samples = [
			"Pilipai 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (kjy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (kjy)", () => {
		assert.equal(p.parse("1 Desalonaika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Desalonaika 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (kjy)", () => {
		const samples = [
			"1 Desalonaika 1:1",
			"1. Desalonaika 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (kjy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (kjy)", () => {
		assert.equal(p.parse("2 Desalonaika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Desalonaika 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (kjy)", () => {
		const samples = [
			"2 Desalonaika 1:1",
			"2. Desalonaika 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (kjy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (kjy)", () => {
		assert.equal(p.parse("1 Dimodi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Dimodi 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (kjy)", () => {
		const samples = [
			"1 Dimodi 1:1",
			"1. Dimodi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (kjy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (kjy)", () => {
		assert.equal(p.parse("2 Dimodi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Dimodi 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (kjy)", () => {
		const samples = [
			"2 Dimodi 1:1",
			"2. Dimodi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (kjy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (kjy)", () => {
		assert.equal(p.parse("Daidasi 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (kjy)", () => {
		const samples = [
			"Daidasi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (kjy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (kjy)", () => {
		assert.equal(p.parse("Pailimoni 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (kjy)", () => {
		const samples = [
			"Pailimoni 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (kjy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (kjy)", () => {
		assert.equal(p.parse("Iburu 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (kjy)", () => {
		const samples = [
			"Iburu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (kjy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (kjy)", () => {
		assert.equal(p.parse("Dieimusi 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (kjy)", () => {
		const samples = [
			"Dieimusi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (kjy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (kjy)", () => {
		assert.equal(p.parse("1 Pida 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pida 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (kjy)", () => {
		const samples = [
			"1 Pida 1:1",
			"1. Pida 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (kjy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (kjy)", () => {
		assert.equal(p.parse("2 Pida 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pida 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (kjy)", () => {
		const samples = [
			"2 Pida 1:1",
			"2. Pida 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (kjy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (kjy)", () => {
		assert.equal(p.parse("Diudi 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (kjy)", () => {
		const samples = [
			"Diudi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (kjy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (kjy)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Dioni - 3 Dioni").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Dioni – 3 Dioni").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Dioni — 3 Dioni").osis(), "1John.1-3John.1");
	});
});
