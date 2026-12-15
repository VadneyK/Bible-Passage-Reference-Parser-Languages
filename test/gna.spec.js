import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/gna.js";

describe("Localized book Rev (gna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (gna)", () => {
		assert.equal(p.parse("Bʋka'ma 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Bʋk 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (gna)", () => {
		const samples = [
			"Bʋka'ma 1:1",
			"Bʋk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (gna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (gna)", () => {
		assert.equal(p.parse("Matíyé 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (gna)", () => {
		const samples = [
			"Matíyé 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (gna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (gna)", () => {
		assert.equal(p.parse("Márkɩ 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Már 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (gna)", () => {
		const samples = [
			"Márkɩ 1:1",
			"Már 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (gna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (gna)", () => {
		assert.equal(p.parse("Lúki 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lúk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (gna)", () => {
		const samples = [
			"Lúki 1:1",
			"Lúk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (gna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (gna)", () => {
		assert.equal(p.parse("1Jã́ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Jã́ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jã́ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (gna)", () => {
		const samples = [
			"1Jã́ 1:1",
			"1 Jã́ 1:1",
			"1. Jã́ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (gna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (gna)", () => {
		assert.equal(p.parse("2Jã́ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Jã́ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jã́ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (gna)", () => {
		const samples = [
			"2Jã́ 1:1",
			"2 Jã́ 1:1",
			"2. Jã́ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (gna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (gna)", () => {
		assert.equal(p.parse("3 Jã́ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Jã́ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (gna)", () => {
		const samples = [
			"3 Jã́ 1:1",
			"3Jã́ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (gna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (gna)", () => {
		assert.equal(p.parse("Jã́ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (gna)", () => {
		const samples = [
			"Jã́ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (gna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (gna)", () => {
		assert.equal(p.parse("Mɩ́déenɲe 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Mɩ́d 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (gna)", () => {
		const samples = [
			"Mɩ́déenɲe 1:1",
			"Mɩ́d 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (gna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (gna)", () => {
		assert.equal(p.parse("Ɔrɔ́mɩbɔ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Ɔrɔ́ 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (gna)", () => {
		const samples = [
			"Ɔrɔ́mɩbɔ 1:1",
			"Ɔrɔ́ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (gna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (gna)", () => {
		assert.equal(p.parse("1 Kóorɛ́ntɩbɛ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kóorɛ́ntɩbɛ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Kó 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (gna)", () => {
		const samples = [
			"1 Kóorɛ́ntɩbɛ 1:1",
			"1. Kóorɛ́ntɩbɛ 1:1",
			"1Kó 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (gna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (gna)", () => {
		assert.equal(p.parse("2 Kóorɛ́ntɩbɛ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kóorɛ́ntɩbɛ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Kó 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (gna)", () => {
		const samples = [
			"2 Kóorɛ́ntɩbɛ 1:1",
			"2. Kóorɛ́ntɩbɛ 1:1",
			"2Kó 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (gna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (gna)", () => {
		assert.equal(p.parse("Kɔ́lɔ́sɩbɔ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kɔ́l 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (gna)", () => {
		const samples = [
			"Kɔ́lɔ́sɩbɔ 1:1",
			"Kɔ́l 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (gna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (gna)", () => {
		assert.equal(p.parse("Gálásíbe 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gál 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (gna)", () => {
		const samples = [
			"Gálásíbe 1:1",
			"Gál 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (gna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (gna)", () => {
		assert.equal(p.parse("Éfɛ́zɩbɛ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Éfɛ́ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (gna)", () => {
		const samples = [
			"Éfɛ́zɩbɛ 1:1",
			"Éfɛ́ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (gna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (gna)", () => {
		assert.equal(p.parse("Filípibe 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Flp 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (gna)", () => {
		const samples = [
			"Filípibe 1:1",
			"Flp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (gna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (gna)", () => {
		assert.equal(p.parse("1 Tésálóníkibe 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tésálóníkibe 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Té 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (gna)", () => {
		const samples = [
			"1 Tésálóníkibe 1:1",
			"1. Tésálóníkibe 1:1",
			"1Té 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (gna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (gna)", () => {
		assert.equal(p.parse("2 Tésálóníkibe 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tésálóníkibe 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Té 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (gna)", () => {
		const samples = [
			"2 Tésálóníkibe 1:1",
			"2. Tésálóníkibe 1:1",
			"2Té 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (gna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (gna)", () => {
		assert.equal(p.parse("1 Tímóté 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tímóté 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tí 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (gna)", () => {
		const samples = [
			"1 Tímóté 1:1",
			"1. Tímóté 1:1",
			"1Tí 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (gna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (gna)", () => {
		assert.equal(p.parse("2 Tímóté 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tímóté 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tí 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (gna)", () => {
		const samples = [
			"2 Tímóté 1:1",
			"2. Tímóté 1:1",
			"2Tí 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (gna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (gna)", () => {
		assert.equal(p.parse("Títi 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tít 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (gna)", () => {
		const samples = [
			"Títi 1:1",
			"Tít 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (gna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (gna)", () => {
		assert.equal(p.parse("Fílémɔ́ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Flm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (gna)", () => {
		const samples = [
			"Fílémɔ́ 1:1",
			"Flm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (gna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (gna)", () => {
		assert.equal(p.parse("Eburubo 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ebu 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (gna)", () => {
		const samples = [
			"Eburubo 1:1",
			"Ebu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (gna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (gna)", () => {
		assert.equal(p.parse("Jákɩ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Ják 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (gna)", () => {
		const samples = [
			"Jákɩ 1:1",
			"Ják 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (gna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (gna)", () => {
		assert.equal(p.parse("1 Pɛ́ɛrɩ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pɛ́ɛrɩ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pɛ́ 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (gna)", () => {
		const samples = [
			"1 Pɛ́ɛrɩ 1:1",
			"1. Pɛ́ɛrɩ 1:1",
			"1Pɛ́ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (gna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (gna)", () => {
		assert.equal(p.parse("2 Pɛ́ɛrɩ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pɛ́ɛrɩ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pɛ́ 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (gna)", () => {
		const samples = [
			"2 Pɛ́ɛrɩ 1:1",
			"2. Pɛ́ɛrɩ 1:1",
			"2Pɛ́ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (gna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (gna)", () => {
		assert.equal(p.parse("Júdi 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Júd 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (gna)", () => {
		const samples = [
			"Júdi 1:1",
			"Júd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (gna)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (gna)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Jã́ - 3 Jã́").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Jã́ – 3 Jã́").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Jã́ — 3 Jã́").osis(), "1John.1-3John.1");
	});
});
