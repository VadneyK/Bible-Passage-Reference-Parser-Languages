import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/tsv.js";

describe("Localized book Rev (tsv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (tsv)", () => {
		assert.equal(p.parse("Gétsutsuéô 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (tsv)", () => {
		const samples = [
			"Gétsutsuéô 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (tsv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (tsv)", () => {
		assert.equal(p.parse("Matthieu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matt. 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (tsv)", () => {
		const samples = [
			"Matthieu 1:1",
			"Matt. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (tsv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (tsv)", () => {
		assert.equal(p.parse("Marc 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (tsv)", () => {
		const samples = [
			"Marc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (tsv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (tsv)", () => {
		assert.equal(p.parse("Luc 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (tsv)", () => {
		const samples = [
			"Luc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (tsv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (tsv)", () => {
		assert.equal(p.parse("III Jean 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Jean 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (tsv)", () => {
		const samples = [
			"III Jean 1:1",
			"3 Jean 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (tsv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (tsv)", () => {
		assert.equal(p.parse("1 Jean 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jean 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Jean 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Jean 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (tsv)", () => {
		const samples = [
			"1 Jean 1:1",
			"1. Jean 1:1",
			"I Jean 1:1",
			"I. Jean 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (tsv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (tsv)", () => {
		assert.equal(p.parse("2 Jean 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jean 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Jean 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Jean 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (tsv)", () => {
		const samples = [
			"2 Jean 1:1",
			"2. Jean 1:1",
			"II Jean 1:1",
			"II. Jean 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (tsv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (tsv)", () => {
		assert.equal(p.parse("Jean 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (tsv)", () => {
		const samples = [
			"Jean 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (tsv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (tsv)", () => {
		assert.equal(p.parse("Mayanzame 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (tsv)", () => {
		const samples = [
			"Mayanzame 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (tsv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (tsv)", () => {
		assert.equal(p.parse("Romains 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (tsv)", () => {
		const samples = [
			"Romains 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (tsv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (tsv)", () => {
		assert.equal(p.parse("1 Corinthiens 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Corinthiens 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Corinthiens 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Corinthiens 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (tsv)", () => {
		const samples = [
			"1 Corinthiens 1:1",
			"1. Corinthiens 1:1",
			"I Corinthiens 1:1",
			"I. Corinthiens 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (tsv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (tsv)", () => {
		assert.equal(p.parse("2 Corinthiens 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Corinthiens 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Corinthiens 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Corinthiens 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (tsv)", () => {
		const samples = [
			"2 Corinthiens 1:1",
			"2. Corinthiens 1:1",
			"II Corinthiens 1:1",
			"II. Corinthiens 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (tsv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (tsv)", () => {
		assert.equal(p.parse("Colosses 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Col 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (tsv)", () => {
		const samples = [
			"Colosses 1:1",
			"Col 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (tsv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (tsv)", () => {
		assert.equal(p.parse("Galatie 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (tsv)", () => {
		const samples = [
			"Galatie 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (tsv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (tsv)", () => {
		assert.equal(p.parse("Ephésiens 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (tsv)", () => {
		const samples = [
			"Ephésiens 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (tsv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (tsv)", () => {
		assert.equal(p.parse("Philippiens 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (tsv)", () => {
		const samples = [
			"Philippiens 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (tsv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (tsv)", () => {
		assert.equal(p.parse("1 Thessaloniciens 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Thessaloniciens 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Thessaloniciens 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Thessaloniciens 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (tsv)", () => {
		const samples = [
			"1 Thessaloniciens 1:1",
			"1. Thessaloniciens 1:1",
			"I Thessaloniciens 1:1",
			"I. Thessaloniciens 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (tsv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (tsv)", () => {
		assert.equal(p.parse("2 Thessaloniciens 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Thessaloniciens 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Thessaloniciens 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Thessaloniciens 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (tsv)", () => {
		const samples = [
			"2 Thessaloniciens 1:1",
			"2. Thessaloniciens 1:1",
			"II Thessaloniciens 1:1",
			"II. Thessaloniciens 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (tsv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (tsv)", () => {
		assert.equal(p.parse("1 Timothée 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timothée 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Timothée 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Timothée 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (tsv)", () => {
		const samples = [
			"1 Timothée 1:1",
			"1. Timothée 1:1",
			"I Timothée 1:1",
			"I. Timothée 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (tsv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (tsv)", () => {
		assert.equal(p.parse("2 Timothée 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timothée 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Timothée 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Timothée 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (tsv)", () => {
		const samples = [
			"2 Timothée 1:1",
			"2. Timothée 1:1",
			"II Timothée 1:1",
			"II. Timothée 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (tsv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (tsv)", () => {
		assert.equal(p.parse("Tite 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (tsv)", () => {
		const samples = [
			"Tite 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (tsv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (tsv)", () => {
		assert.equal(p.parse("Philémon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Philém 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (tsv)", () => {
		const samples = [
			"Philémon 1:1",
			"Philém 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (tsv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (tsv)", () => {
		assert.equal(p.parse("Hébreux 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (tsv)", () => {
		const samples = [
			"Hébreux 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (tsv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (tsv)", () => {
		assert.equal(p.parse("Jacques 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (tsv)", () => {
		const samples = [
			"Jacques 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (tsv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (tsv)", () => {
		assert.equal(p.parse("1 Pierre 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pierre 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Pierre 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Pierre 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (tsv)", () => {
		const samples = [
			"1 Pierre 1:1",
			"1. Pierre 1:1",
			"I Pierre 1:1",
			"I. Pierre 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (tsv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (tsv)", () => {
		assert.equal(p.parse("2 Pierre 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pierre 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Pierre 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Pierre 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (tsv)", () => {
		const samples = [
			"2 Pierre 1:1",
			"2. Pierre 1:1",
			"II Pierre 1:1",
			"II. Pierre 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (tsv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (tsv)", () => {
		assert.equal(p.parse("Jude 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (tsv)", () => {
		const samples = [
			"Jude 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (tsv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (tsv)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jean - III Jean").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jean – III Jean").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jean — III Jean").osis(), "1John.1-3John.1");
	});
});
