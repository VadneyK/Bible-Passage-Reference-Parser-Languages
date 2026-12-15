import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/beh.js";

describe("Localized book Gen (beh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (beh)", () => {
		assert.equal(p.parse("Genèse. 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Genèse 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (beh)", () => {
		const samples = [
			"Genèse. 1:1",
			"Genèse 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (beh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (beh)", () => {
		assert.equal(p.parse("Apocalypse. 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Apocalypse 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (beh)", () => {
		const samples = [
			"Apocalypse. 1:1",
			"Apocalypse 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (beh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (beh)", () => {
		assert.equal(p.parse("Matthieu. 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matthieu 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (beh)", () => {
		const samples = [
			"Matthieu. 1:1",
			"Matthieu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (beh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (beh)", () => {
		assert.equal(p.parse("Marc. 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Marc 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (beh)", () => {
		const samples = [
			"Marc. 1:1",
			"Marc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (beh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (beh)", () => {
		assert.equal(p.parse("Luc. 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luc 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (beh)", () => {
		const samples = [
			"Luc. 1:1",
			"Luc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (beh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (beh)", () => {
		assert.equal(p.parse("1 Jean. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Jean 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jean. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jean 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (beh)", () => {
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
describe("Localized book 2John (beh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (beh)", () => {
		assert.equal(p.parse("2 Jean. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Jean 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jean. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jean 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (beh)", () => {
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
describe("Localized book 3John (beh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (beh)", () => {
		assert.equal(p.parse("3 Jean. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Jean 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Jean. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Jean 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (beh)", () => {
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
describe("Localized book John (beh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (beh)", () => {
		assert.equal(p.parse("Jean. 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jean 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (beh)", () => {
		const samples = [
			"Jean. 1:1",
			"Jean 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (beh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (beh)", () => {
		assert.equal(p.parse("Actes. 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Actes 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (beh)", () => {
		const samples = [
			"Actes. 1:1",
			"Actes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (beh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (beh)", () => {
		assert.equal(p.parse("Romains. 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Romains 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (beh)", () => {
		const samples = [
			"Romains. 1:1",
			"Romains 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (beh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (beh)", () => {
		assert.equal(p.parse("1 Corinthiens. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Corinthiens 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Corinthiens. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Corinthiens 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (beh)", () => {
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
describe("Localized book 2Cor (beh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (beh)", () => {
		assert.equal(p.parse("2 Corinthiens. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Corinthiens 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Corinthiens. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Corinthiens 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (beh)", () => {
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
describe("Localized book Col (beh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (beh)", () => {
		assert.equal(p.parse("Colossiens. 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Colossiens 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (beh)", () => {
		const samples = [
			"Colossiens. 1:1",
			"Colossiens 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (beh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (beh)", () => {
		assert.equal(p.parse("Galates. 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Galates 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (beh)", () => {
		const samples = [
			"Galates. 1:1",
			"Galates 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (beh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (beh)", () => {
		assert.equal(p.parse("Éphésiens. 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Éphésiens 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (beh)", () => {
		const samples = [
			"Éphésiens. 1:1",
			"Éphésiens 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (beh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (beh)", () => {
		assert.equal(p.parse("Philippiens. 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Philippiens 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (beh)", () => {
		const samples = [
			"Philippiens. 1:1",
			"Philippiens 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (beh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (beh)", () => {
		assert.equal(p.parse("1 Thessaloniciens. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Thessaloniciens 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Thessaloniciens. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Thessaloniciens 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (beh)", () => {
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
describe("Localized book 2Thess (beh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (beh)", () => {
		assert.equal(p.parse("2 Thessaloniciens. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Thessaloniciens 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Thessaloniciens. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Thessaloniciens 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (beh)", () => {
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
describe("Localized book 1Tim (beh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (beh)", () => {
		assert.equal(p.parse("1 Timothée. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timothée 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timothée. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timothée 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (beh)", () => {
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
describe("Localized book 2Tim (beh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (beh)", () => {
		assert.equal(p.parse("2 Timothée. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timothée 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timothée. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timothée 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (beh)", () => {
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
describe("Localized book Titus (beh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (beh)", () => {
		assert.equal(p.parse("Tite. 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tite 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (beh)", () => {
		const samples = [
			"Tite. 1:1",
			"Tite 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (beh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (beh)", () => {
		assert.equal(p.parse("Philémon. 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Philémon 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (beh)", () => {
		const samples = [
			"Philémon. 1:1",
			"Philémon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (beh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (beh)", () => {
		assert.equal(p.parse("Hébreux. 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hébreux 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (beh)", () => {
		const samples = [
			"Hébreux. 1:1",
			"Hébreux 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (beh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (beh)", () => {
		assert.equal(p.parse("Jacques. 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jacques 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (beh)", () => {
		const samples = [
			"Jacques. 1:1",
			"Jacques 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (beh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (beh)", () => {
		assert.equal(p.parse("1 Pierre. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pierre 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pierre. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pierre 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (beh)", () => {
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
describe("Localized book 2Pet (beh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (beh)", () => {
		assert.equal(p.parse("2 Pierre. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pierre 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pierre. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pierre 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (beh)", () => {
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
describe("Localized book Jude (beh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (beh)", () => {
		assert.equal(p.parse("Jude. 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jude 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (beh)", () => {
		const samples = [
			"Jude. 1:1",
			"Jude 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (beh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (beh)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jean. - 3 Jean.").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jean. – 3 Jean.").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jean. — 3 Jean.").osis(), "1John.1-3John.1");
	});
});
