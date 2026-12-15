import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/kze.js";

describe("Localized book Rev (kze)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (kze)", () => {
		assert.equal(p.parse("paárurain-kwasai 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("paá 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (kze)", () => {
		const samples = [
			"paárurain-kwasai 1:1",
			"paá 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (kze)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (kze)", () => {
		assert.equal(p.parse("Mátíyu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mt 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (kze)", () => {
		const samples = [
			"Mátíyu 1:1",
			"Mt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (kze)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (kze)", () => {
		assert.equal(p.parse("Mááka 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mk 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (kze)", () => {
		const samples = [
			"Mááka 1:1",
			"Mk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (kze)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (kze)", () => {
		assert.equal(p.parse("Árúku 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Árú 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (kze)", () => {
		const samples = [
			"Árúku 1:1",
			"Árú 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (kze)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (kze)", () => {
		assert.equal(p.parse("1Yó 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yóni 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yóni 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (kze)", () => {
		const samples = [
			"1Yó 1:1",
			"1 Yóni 1:1",
			"1. Yóni 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (kze)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (kze)", () => {
		assert.equal(p.parse("2Yó 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yóni 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yóni 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (kze)", () => {
		const samples = [
			"2Yó 1:1",
			"2 Yóni 1:1",
			"2. Yóni 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (kze)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (kze)", () => {
		assert.equal(p.parse("3 Yóni 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Yó 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (kze)", () => {
		const samples = [
			"3 Yóni 1:1",
			"3Yó 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (kze)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (kze)", () => {
		assert.equal(p.parse("Yóni 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yó 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (kze)", () => {
		const samples = [
			"Yóni 1:1",
			"Yó 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (kze)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (kze)", () => {
		assert.equal(p.parse("aantá-kwaasi 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("aan 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (kze)", () => {
		const samples = [
			"aantá-kwaasi 1:1",
			"aan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (kze)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (kze)", () => {
		assert.equal(p.parse("Árómáa 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Áró 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (kze)", () => {
		const samples = [
			"Árómáa 1:1",
			"Áró 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (kze)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (kze)", () => {
		assert.equal(p.parse("1 Kórínti 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kórínti 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Kó 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (kze)", () => {
		const samples = [
			"1 Kórínti 1:1",
			"1. Kórínti 1:1",
			"1Kó 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (kze)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (kze)", () => {
		assert.equal(p.parse("2 Kórínti 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kórínti 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Kó 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (kze)", () => {
		const samples = [
			"2 Kórínti 1:1",
			"2. Kórínti 1:1",
			"2Kó 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (kze)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (kze)", () => {
		assert.equal(p.parse("Kórósi 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kór 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (kze)", () => {
		const samples = [
			"Kórósi 1:1",
			"Kór 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (kze)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (kze)", () => {
		assert.equal(p.parse("Kárésiya 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Kár 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (kze)", () => {
		const samples = [
			"Kárésiya 1:1",
			"Kár 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (kze)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (kze)", () => {
		assert.equal(p.parse("Évésasi 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Év 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (kze)", () => {
		const samples = [
			"Évésasi 1:1",
			"Év 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (kze)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (kze)", () => {
		assert.equal(p.parse("Vírípai 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Vrp 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (kze)", () => {
		const samples = [
			"Vírípai 1:1",
			"Vrp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (kze)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (kze)", () => {
		assert.equal(p.parse("1 Tésárónaika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tésárónaika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Té 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (kze)", () => {
		const samples = [
			"1 Tésárónaika 1:1",
			"1. Tésárónaika 1:1",
			"1Té 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (kze)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (kze)", () => {
		assert.equal(p.parse("2 Tésárónaika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tésárónaika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Té 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (kze)", () => {
		const samples = [
			"2 Tésárónaika 1:1",
			"2. Tésárónaika 1:1",
			"2Té 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (kze)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (kze)", () => {
		assert.equal(p.parse("1 Tímóti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tímóti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tí 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (kze)", () => {
		const samples = [
			"1 Tímóti 1:1",
			"1. Tímóti 1:1",
			"1Tí 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (kze)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (kze)", () => {
		assert.equal(p.parse("2 Tímóti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tímóti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tí 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (kze)", () => {
		const samples = [
			"2 Tímóti 1:1",
			"2. Tímóti 1:1",
			"2Tí 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (kze)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (kze)", () => {
		assert.equal(p.parse("Táítási 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tái 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (kze)", () => {
		const samples = [
			"Táítási 1:1",
			"Tái 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (kze)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (kze)", () => {
		assert.equal(p.parse("Vírímóni 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Vrm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (kze)", () => {
		const samples = [
			"Vírímóni 1:1",
			"Vrm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (kze)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (kze)", () => {
		assert.equal(p.parse("Ípíru 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Íp 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (kze)", () => {
		const samples = [
			"Ípíru 1:1",
			"Íp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (kze)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (kze)", () => {
		assert.equal(p.parse("Yémési 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yém 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (kze)", () => {
		const samples = [
			"Yémési 1:1",
			"Yém 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (kze)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (kze)", () => {
		assert.equal(p.parse("1 Pítaa 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pítaa 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pí 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (kze)", () => {
		const samples = [
			"1 Pítaa 1:1",
			"1. Pítaa 1:1",
			"1Pí 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (kze)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (kze)", () => {
		assert.equal(p.parse("2 Pítaa 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pítaa 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pí 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (kze)", () => {
		const samples = [
			"2 Pítaa 1:1",
			"2. Pítaa 1:1",
			"2Pí 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (kze)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (kze)", () => {
		assert.equal(p.parse("Yúte 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yút 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (kze)", () => {
		const samples = [
			"Yúte 1:1",
			"Yút 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (kze)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (kze)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yó - 3 Yóni").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yó – 3 Yóni").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yó — 3 Yóni").osis(), "1John.1-3John.1");
	});
});
