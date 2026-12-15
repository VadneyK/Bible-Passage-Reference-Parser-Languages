import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/bet.js";

describe("Localized book Rev (bet)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (bet)", () => {
		assert.equal(p.parse("'Ylimötulanɩlii 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("'Ylimö 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (bet)", () => {
		const samples = [
			"'Ylimötulanɩlii 1:1",
			"'Ylimö 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (bet)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (bet)", () => {
		assert.equal(p.parse("Matie 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (bet)", () => {
		const samples = [
			"Matie 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (bet)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (bet)", () => {
		assert.equal(p.parse("Maakö 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (bet)", () => {
		const samples = [
			"Maakö 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (bet)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (bet)", () => {
		assert.equal(p.parse("Lwiikö 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lwii 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (bet)", () => {
		const samples = [
			"Lwiikö 1:1",
			"Lwii 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (bet)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (bet)", () => {
		assert.equal(p.parse("1 Zaa 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Zaa 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (bet)", () => {
		const samples = [
			"1 Zaa 1:1",
			"1. Zaa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (bet)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (bet)", () => {
		assert.equal(p.parse("2 Zaa 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Zaa 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (bet)", () => {
		const samples = [
			"2 Zaa 1:1",
			"2. Zaa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (bet)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (bet)", () => {
		assert.equal(p.parse("3 Zaa 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Zaa 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (bet)", () => {
		const samples = [
			"3 Zaa 1:1",
			"3. Zaa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (bet)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (bet)", () => {
		assert.equal(p.parse("Zaa 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (bet)", () => {
		const samples = [
			"Zaa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (bet)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (bet)", () => {
		assert.equal(p.parse("Nʋnʋlii 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Nʋnʋ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (bet)", () => {
		const samples = [
			"Nʋnʋlii 1:1",
			"Nʋnʋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (bet)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (bet)", () => {
		assert.equal(p.parse("Ghlɔɔmö a ‑nʋa 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Ghlɔ 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (bet)", () => {
		const samples = [
			"Ghlɔɔmö a ‑nʋa 1:1",
			"Ghlɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (bet)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (bet)", () => {
		assert.equal(p.parse("1 Kolɛɛtɩ a ‑nʋa 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kolɛ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kolɛɛtɩ a ‑nʋa 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kolɛ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (bet)", () => {
		const samples = [
			"1 Kolɛɛtɩ a ‑nʋa 1:1",
			"1 Kolɛ 1:1",
			"1. Kolɛɛtɩ a ‑nʋa 1:1",
			"1. Kolɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (bet)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (bet)", () => {
		assert.equal(p.parse("2 Kolɛɛtɩ a ‑nʋa 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kolɛ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kolɛɛtɩ a ‑nʋa 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kolɛ 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (bet)", () => {
		const samples = [
			"2 Kolɛɛtɩ a ‑nʋa 1:1",
			"2 Kolɛ 1:1",
			"2. Kolɛɛtɩ a ‑nʋa 1:1",
			"2. Kolɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (bet)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (bet)", () => {
		assert.equal(p.parse("Kolɔɔsɩ a ‑nʋa 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kolɔ 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (bet)", () => {
		const samples = [
			"Kolɔɔsɩ a ‑nʋa 1:1",
			"Kolɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (bet)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (bet)", () => {
		assert.equal(p.parse("Galatii a ‑nʋa 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gala 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (bet)", () => {
		const samples = [
			"Galatii a ‑nʋa 1:1",
			"Gala 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (bet)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (bet)", () => {
		assert.equal(p.parse("Efɛɛzɩ a ‑nʋa 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efɛ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (bet)", () => {
		const samples = [
			"Efɛɛzɩ a ‑nʋa 1:1",
			"Efɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (bet)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (bet)", () => {
		assert.equal(p.parse("Filiipö a ‑nʋa 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fili 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (bet)", () => {
		const samples = [
			"Filiipö a ‑nʋa 1:1",
			"Fili 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (bet)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (bet)", () => {
		assert.equal(p.parse("1 Tesaloniikö a ‑nʋa 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tesa 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesaloniikö a ‑nʋa 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesa 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (bet)", () => {
		const samples = [
			"1 Tesaloniikö a ‑nʋa 1:1",
			"1 Tesa 1:1",
			"1. Tesaloniikö a ‑nʋa 1:1",
			"1. Tesa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (bet)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (bet)", () => {
		assert.equal(p.parse("2 Tesaloniikö a ‑nʋa 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tesa 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesaloniikö a ‑nʋa 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesa 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (bet)", () => {
		const samples = [
			"2 Tesaloniikö a ‑nʋa 1:1",
			"2 Tesa 1:1",
			"2. Tesaloniikö a ‑nʋa 1:1",
			"2. Tesa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (bet)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (bet)", () => {
		assert.equal(p.parse("1 Timotee 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timotee 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timo 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (bet)", () => {
		const samples = [
			"1 Timotee 1:1",
			"1 Timo 1:1",
			"1. Timotee 1:1",
			"1. Timo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (bet)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (bet)", () => {
		assert.equal(p.parse("2 Timotee 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timotee 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timo 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (bet)", () => {
		const samples = [
			"2 Timotee 1:1",
			"2 Timo 1:1",
			"2. Timotee 1:1",
			"2. Timo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (bet)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (bet)", () => {
		assert.equal(p.parse("Tiitɩ 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (bet)", () => {
		const samples = [
			"Tiitɩ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (bet)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (bet)", () => {
		assert.equal(p.parse("Filemɔɔ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("File 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (bet)", () => {
		const samples = [
			"Filemɔɔ 1:1",
			"File 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (bet)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (bet)", () => {
		assert.equal(p.parse("Ebleewaa 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Eblee 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (bet)", () => {
		const samples = [
			"Ebleewaa 1:1",
			"Eblee 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (bet)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (bet)", () => {
		assert.equal(p.parse("Zaakö 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (bet)", () => {
		const samples = [
			"Zaakö 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (bet)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (bet)", () => {
		assert.equal(p.parse("1 Piɛlɩ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Piɛ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Piɛlɩ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Piɛ 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (bet)", () => {
		const samples = [
			"1 Piɛlɩ 1:1",
			"1 Piɛ 1:1",
			"1. Piɛlɩ 1:1",
			"1. Piɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (bet)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (bet)", () => {
		assert.equal(p.parse("2 Piɛlɩ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Piɛ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Piɛlɩ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Piɛ 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (bet)", () => {
		const samples = [
			"2 Piɛlɩ 1:1",
			"2 Piɛ 1:1",
			"2. Piɛlɩ 1:1",
			"2. Piɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (bet)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (bet)", () => {
		assert.equal(p.parse("Zwiidɩ 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Zwii 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (bet)", () => {
		const samples = [
			"Zwiidɩ 1:1",
			"Zwii 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (bet)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (bet)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Zaa - 3 Zaa").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Zaa – 3 Zaa").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Zaa — 3 Zaa").osis(), "1John.1-3John.1");
	});
});
