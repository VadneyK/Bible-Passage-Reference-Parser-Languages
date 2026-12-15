import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/daf.js";

describe("Localized book Rev (daf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (daf)", () => {
		assert.equal(p.parse("‑Dhɛkpaɔ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("‑Dhɛkp 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (daf)", () => {
		const samples = [
			"‑Dhɛkpaɔ 1:1",
			"‑Dhɛkp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (daf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (daf)", () => {
		assert.equal(p.parse("Matiö 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (daf)", () => {
		const samples = [
			"Matiö 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (daf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (daf)", () => {
		assert.equal(p.parse("Makö 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mak 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (daf)", () => {
		const samples = [
			"Makö 1:1",
			"Mak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (daf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (daf)", () => {
		assert.equal(p.parse("Dhukö 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Dhu 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (daf)", () => {
		const samples = [
			"Dhukö 1:1",
			"Dhu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (daf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (daf)", () => {
		assert.equal(p.parse("1 Zan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Zan 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (daf)", () => {
		const samples = [
			"1 Zan 1:1",
			"1. Zan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (daf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (daf)", () => {
		assert.equal(p.parse("2 Zan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Zan 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (daf)", () => {
		const samples = [
			"2 Zan 1:1",
			"2. Zan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (daf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (daf)", () => {
		assert.equal(p.parse("3 Zan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Zan 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (daf)", () => {
		const samples = [
			"3 Zan 1:1",
			"3. Zan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (daf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (daf)", () => {
		assert.equal(p.parse("Zan 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (daf)", () => {
		const samples = [
			"Zan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (daf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (daf)", () => {
		assert.equal(p.parse("Këwɔn ‑nu 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (daf)", () => {
		const samples = [
			"Këwɔn ‑nu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (daf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (daf)", () => {
		assert.equal(p.parse("Wlɔmö 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Wlɔ 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (daf)", () => {
		const samples = [
			"Wlɔmö 1:1",
			"Wlɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (daf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (daf)", () => {
		assert.equal(p.parse("1 Kodhɛngtö 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kod 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kodhɛngtö 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kod 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (daf)", () => {
		const samples = [
			"1 Kodhɛngtö 1:1",
			"1 Kod 1:1",
			"1. Kodhɛngtö 1:1",
			"1. Kod 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (daf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (daf)", () => {
		assert.equal(p.parse("2 Kodhɛngtö 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kod 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kodhɛngtö 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kod 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (daf)", () => {
		const samples = [
			"2 Kodhɛngtö 1:1",
			"2 Kod 1:1",
			"2. Kodhɛngtö 1:1",
			"2. Kod 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (daf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (daf)", () => {
		assert.equal(p.parse("Kodhɔsö 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kod 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (daf)", () => {
		const samples = [
			"Kodhɔsö 1:1",
			"Kod 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (daf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (daf)", () => {
		assert.equal(p.parse("Gadhatö 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gad 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (daf)", () => {
		const samples = [
			"Gadhatö 1:1",
			"Gad 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (daf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (daf)", () => {
		assert.equal(p.parse("Efɛzö 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efɛ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (daf)", () => {
		const samples = [
			"Efɛzö 1:1",
			"Efɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (daf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (daf)", () => {
		assert.equal(p.parse("Fidhipö 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fid 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (daf)", () => {
		const samples = [
			"Fidhipö 1:1",
			"Fid 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (daf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (daf)", () => {
		assert.equal(p.parse("1 Tesadhonikö 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesadhonikö 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tes 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (daf)", () => {
		const samples = [
			"1 Tesadhonikö 1:1",
			"1 Tes 1:1",
			"1. Tesadhonikö 1:1",
			"1. Tes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (daf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (daf)", () => {
		assert.equal(p.parse("2 Tesadhonikö 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesadhonikö 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tes 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (daf)", () => {
		const samples = [
			"2 Tesadhonikö 1:1",
			"2 Tes 1:1",
			"2. Tesadhonikö 1:1",
			"2. Tes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (daf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (daf)", () => {
		assert.equal(p.parse("1 Timote 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timote 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (daf)", () => {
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
describe("Localized book 2Tim (daf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (daf)", () => {
		assert.equal(p.parse("2 Timote 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timote 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (daf)", () => {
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
describe("Localized book Titus (daf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (daf)", () => {
		assert.equal(p.parse("Titö 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (daf)", () => {
		const samples = [
			"Titö 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (daf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (daf)", () => {
		assert.equal(p.parse("Fidhemɔ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Fidm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (daf)", () => {
		const samples = [
			"Fidhemɔ 1:1",
			"Fidm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (daf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (daf)", () => {
		assert.equal(p.parse("Eblö 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ebl 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (daf)", () => {
		const samples = [
			"Eblö 1:1",
			"Ebl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (daf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (daf)", () => {
		assert.equal(p.parse("Zakö 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Zak 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (daf)", () => {
		const samples = [
			"Zakö 1:1",
			"Zak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (daf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (daf)", () => {
		assert.equal(p.parse("1 Piɛdhö 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Piɛ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Piɛdhö 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Piɛ 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (daf)", () => {
		const samples = [
			"1 Piɛdhö 1:1",
			"1 Piɛ 1:1",
			"1. Piɛdhö 1:1",
			"1. Piɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (daf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (daf)", () => {
		assert.equal(p.parse("2 Piɛdhö 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Piɛ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Piɛdhö 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Piɛ 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (daf)", () => {
		const samples = [
			"2 Piɛdhö 1:1",
			"2 Piɛ 1:1",
			"2. Piɛdhö 1:1",
			"2. Piɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (daf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (daf)", () => {
		assert.equal(p.parse("Zudë 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Zud 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (daf)", () => {
		const samples = [
			"Zudë 1:1",
			"Zud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (daf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (daf)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Zan - 3 Zan").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Zan – 3 Zan").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Zan — 3 Zan").osis(), "1John.1-3John.1");
	});
});
