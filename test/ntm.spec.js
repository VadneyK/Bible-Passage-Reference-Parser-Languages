import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/ntm.js";

describe("Localized book Rev (ntm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (ntm)", () => {
		assert.equal(p.parse("Apocalypse. 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Apocalypse 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (ntm)", () => {
		const samples = [
			"Apocalypse. 1:1",
			"Apocalypse 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (ntm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (ntm)", () => {
		assert.equal(p.parse("Matthieu. 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matthieu 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (ntm)", () => {
		const samples = [
			"Matthieu. 1:1",
			"Matthieu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (ntm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (ntm)", () => {
		assert.equal(p.parse("Marc. 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Marc 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (ntm)", () => {
		const samples = [
			"Marc. 1:1",
			"Marc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (ntm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (ntm)", () => {
		assert.equal(p.parse("Luc. 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luc 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (ntm)", () => {
		const samples = [
			"Luc. 1:1",
			"Luc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (ntm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (ntm)", () => {
		assert.equal(p.parse("1 Jean. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Jean 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jean. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jean 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (ntm)", () => {
		const samples = [
			"1 Jean. 1:1",
			"1 Jean 1:1",
			"1. Jean. 1:1",
			"1. Jean 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (ntm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (ntm)", () => {
		assert.equal(p.parse("2 Jean. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Jean 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jean. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jean 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (ntm)", () => {
		const samples = [
			"2 Jean. 1:1",
			"2 Jean 1:1",
			"2. Jean. 1:1",
			"2. Jean 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (ntm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (ntm)", () => {
		assert.equal(p.parse("3 Jean. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Jean 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Jean. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Jean 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (ntm)", () => {
		const samples = [
			"3 Jean. 1:1",
			"3 Jean 1:1",
			"3. Jean. 1:1",
			"3. Jean 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (ntm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (ntm)", () => {
		assert.equal(p.parse("Jean. 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jean 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (ntm)", () => {
		const samples = [
			"Jean. 1:1",
			"Jean 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (ntm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (ntm)", () => {
		assert.equal(p.parse("Actes. 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Actes 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (ntm)", () => {
		const samples = [
			"Actes. 1:1",
			"Actes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (ntm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (ntm)", () => {
		assert.equal(p.parse("Romains. 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Romains 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (ntm)", () => {
		const samples = [
			"Romains. 1:1",
			"Romains 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (ntm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (ntm)", () => {
		assert.equal(p.parse("1 Corinthiens. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Corinthiens 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Corinthiens. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Corinthiens 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (ntm)", () => {
		const samples = [
			"1 Corinthiens. 1:1",
			"1 Corinthiens 1:1",
			"1. Corinthiens. 1:1",
			"1. Corinthiens 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (ntm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (ntm)", () => {
		assert.equal(p.parse("2 Corinthiens. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Corinthiens 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Corinthiens. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Corinthiens 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (ntm)", () => {
		const samples = [
			"2 Corinthiens. 1:1",
			"2 Corinthiens 1:1",
			"2. Corinthiens. 1:1",
			"2. Corinthiens 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (ntm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (ntm)", () => {
		assert.equal(p.parse("Colossiens. 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Colossiens 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (ntm)", () => {
		const samples = [
			"Colossiens. 1:1",
			"Colossiens 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (ntm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (ntm)", () => {
		assert.equal(p.parse("Galates. 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Galates 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (ntm)", () => {
		const samples = [
			"Galates. 1:1",
			"Galates 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (ntm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (ntm)", () => {
		assert.equal(p.parse("Éphésiens. 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Éphésiens 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (ntm)", () => {
		const samples = [
			"Éphésiens. 1:1",
			"Éphésiens 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (ntm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (ntm)", () => {
		assert.equal(p.parse("Philippiens. 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Philippiens 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (ntm)", () => {
		const samples = [
			"Philippiens. 1:1",
			"Philippiens 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (ntm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (ntm)", () => {
		assert.equal(p.parse("1 Thessaloniciens. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Thessaloniciens 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Thessaloniciens. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Thessaloniciens 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (ntm)", () => {
		const samples = [
			"1 Thessaloniciens. 1:1",
			"1 Thessaloniciens 1:1",
			"1. Thessaloniciens. 1:1",
			"1. Thessaloniciens 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (ntm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (ntm)", () => {
		assert.equal(p.parse("2 Thessaloniciens. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Thessaloniciens 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Thessaloniciens. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Thessaloniciens 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (ntm)", () => {
		const samples = [
			"2 Thessaloniciens. 1:1",
			"2 Thessaloniciens 1:1",
			"2. Thessaloniciens. 1:1",
			"2. Thessaloniciens 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (ntm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (ntm)", () => {
		assert.equal(p.parse("1 Timothée. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timothée 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timothée. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timothée 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (ntm)", () => {
		const samples = [
			"1 Timothée. 1:1",
			"1 Timothée 1:1",
			"1. Timothée. 1:1",
			"1. Timothée 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (ntm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (ntm)", () => {
		assert.equal(p.parse("2 Timothée. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timothée 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timothée. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timothée 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (ntm)", () => {
		const samples = [
			"2 Timothée. 1:1",
			"2 Timothée 1:1",
			"2. Timothée. 1:1",
			"2. Timothée 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (ntm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (ntm)", () => {
		assert.equal(p.parse("Tite. 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tite 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (ntm)", () => {
		const samples = [
			"Tite. 1:1",
			"Tite 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (ntm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (ntm)", () => {
		assert.equal(p.parse("Philémon. 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Philémon 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (ntm)", () => {
		const samples = [
			"Philémon. 1:1",
			"Philémon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (ntm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (ntm)", () => {
		assert.equal(p.parse("Hébreux. 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hébreux 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (ntm)", () => {
		const samples = [
			"Hébreux. 1:1",
			"Hébreux 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (ntm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (ntm)", () => {
		assert.equal(p.parse("Jacques. 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jacques 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (ntm)", () => {
		const samples = [
			"Jacques. 1:1",
			"Jacques 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (ntm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (ntm)", () => {
		assert.equal(p.parse("1 Pierre. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pierre 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pierre. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pierre 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (ntm)", () => {
		const samples = [
			"1 Pierre. 1:1",
			"1 Pierre 1:1",
			"1. Pierre. 1:1",
			"1. Pierre 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (ntm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (ntm)", () => {
		assert.equal(p.parse("2 Pierre. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pierre 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pierre. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pierre 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (ntm)", () => {
		const samples = [
			"2 Pierre. 1:1",
			"2 Pierre 1:1",
			"2. Pierre. 1:1",
			"2. Pierre 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (ntm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (ntm)", () => {
		assert.equal(p.parse("Jude. 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jude 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (ntm)", () => {
		const samples = [
			"Jude. 1:1",
			"Jude 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (ntm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (ntm)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jean. - 3 Jean.").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jean. – 3 Jean.").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jean. — 3 Jean.").osis(), "1John.1-3John.1");
	});
});
