import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/geb.js";

describe("Localized book Rev (geb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (geb)", () => {
		assert.equal(p.parse("Vhagi Buni 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Vb 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (geb)", () => {
		const samples = [
			"Vhagi Buni 1:1",
			"Vb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (geb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (geb)", () => {
		assert.equal(p.parse("Matiu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mt 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (geb)", () => {
		const samples = [
			"Matiu 1:1",
			"Mt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (geb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (geb)", () => {
		assert.equal(p.parse("Mak 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mk 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (geb)", () => {
		const samples = [
			"Mak 1:1",
			"Mk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (geb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (geb)", () => {
		assert.equal(p.parse("Ruk 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Ru 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (geb)", () => {
		const samples = [
			"Ruk 1:1",
			"Ru 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (geb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (geb)", () => {
		assert.equal(p.parse("1 Zon 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Zo 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Zon 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Zo 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (geb)", () => {
		const samples = [
			"1 Zon 1:1",
			"1 Zo 1:1",
			"1. Zon 1:1",
			"1. Zo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (geb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (geb)", () => {
		assert.equal(p.parse("2 Zon 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Zo 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Zon 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Zo 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (geb)", () => {
		const samples = [
			"2 Zon 1:1",
			"2 Zo 1:1",
			"2. Zon 1:1",
			"2. Zo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (geb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (geb)", () => {
		assert.equal(p.parse("3 Zon 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Zo 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Zon 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Zo 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (geb)", () => {
		const samples = [
			"3 Zon 1:1",
			"3 Zo 1:1",
			"3. Zon 1:1",
			"3. Zo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (geb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (geb)", () => {
		assert.equal(p.parse("Zon 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Zo 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (geb)", () => {
		const samples = [
			"Zon 1:1",
			"Zo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (geb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (geb)", () => {
		assert.equal(p.parse("Farasegi Gumgi 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Fg 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (geb)", () => {
		const samples = [
			"Farasegi Gumgi 1:1",
			"Fg 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (geb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (geb)", () => {
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Ro 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (geb)", () => {
		const samples = [
			"Rom 1:1",
			"Ro 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (geb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (geb)", () => {
		assert.equal(p.parse("1 Korin 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Ko 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korin 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Ko 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (geb)", () => {
		const samples = [
			"1 Korin 1:1",
			"1 Ko 1:1",
			"1. Korin 1:1",
			"1. Ko 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (geb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (geb)", () => {
		assert.equal(p.parse("2 Korin 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Ko 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korin 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Ko 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (geb)", () => {
		const samples = [
			"2 Korin 1:1",
			"2 Ko 1:1",
			"2. Korin 1:1",
			"2. Ko 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (geb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (geb)", () => {
		assert.equal(p.parse("Korosi 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kor 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (geb)", () => {
		const samples = [
			"Korosi 1:1",
			"Kor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (geb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (geb)", () => {
		assert.equal(p.parse("Garesia 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Ga 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (geb)", () => {
		const samples = [
			"Garesia 1:1",
			"Ga 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (geb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (geb)", () => {
		assert.equal(p.parse("Efesus 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ef 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (geb)", () => {
		const samples = [
			"Efesus 1:1",
			"Ef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (geb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (geb)", () => {
		assert.equal(p.parse("Firipai 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fi 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (geb)", () => {
		const samples = [
			"Firipai 1:1",
			"Fi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (geb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (geb)", () => {
		assert.equal(p.parse("1 Tesaronaika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Te 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesaronaika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Te 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (geb)", () => {
		const samples = [
			"1 Tesaronaika 1:1",
			"1 Te 1:1",
			"1. Tesaronaika 1:1",
			"1. Te 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (geb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (geb)", () => {
		assert.equal(p.parse("2 Tesaronaika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Te 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesaronaika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Te 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (geb)", () => {
		const samples = [
			"2 Tesaronaika 1:1",
			"2 Te 1:1",
			"2. Tesaronaika 1:1",
			"2. Te 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (geb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (geb)", () => {
		assert.equal(p.parse("1 Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 T 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. T 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (geb)", () => {
		const samples = [
			"1 Timoti 1:1",
			"1 T 1:1",
			"1. Timoti 1:1",
			"1. T 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (geb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (geb)", () => {
		assert.equal(p.parse("2 Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 T 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. T 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (geb)", () => {
		const samples = [
			"2 Timoti 1:1",
			"2 T 1:1",
			"2. Timoti 1:1",
			"2. T 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (geb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (geb)", () => {
		assert.equal(p.parse("Taitus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Ta 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (geb)", () => {
		const samples = [
			"Taitus 1:1",
			"Ta 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (geb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (geb)", () => {
		assert.equal(p.parse("Firemon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Fm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (geb)", () => {
		const samples = [
			"Firemon 1:1",
			"Fm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (geb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (geb)", () => {
		assert.equal(p.parse("Hibru 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hi 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (geb)", () => {
		const samples = [
			"Hibru 1:1",
			"Hi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (geb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (geb)", () => {
		assert.equal(p.parse("Zems 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Ze 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (geb)", () => {
		const samples = [
			"Zems 1:1",
			"Ze 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (geb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (geb)", () => {
		assert.equal(p.parse("1 Pita 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pi 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pita 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pi 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (geb)", () => {
		const samples = [
			"1 Pita 1:1",
			"1 Pi 1:1",
			"1. Pita 1:1",
			"1. Pi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (geb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (geb)", () => {
		assert.equal(p.parse("2 Pita 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pi 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pita 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pi 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (geb)", () => {
		const samples = [
			"2 Pita 1:1",
			"2 Pi 1:1",
			"2. Pita 1:1",
			"2. Pi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (geb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (geb)", () => {
		assert.equal(p.parse("Zut 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Zu 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (geb)", () => {
		const samples = [
			"Zut 1:1",
			"Zu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (geb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (geb)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Zon - 3 Zon").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Zon – 3 Zon").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Zon — 3 Zon").osis(), "1John.1-3John.1");
	});
});
