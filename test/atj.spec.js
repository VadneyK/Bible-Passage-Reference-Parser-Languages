import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/atj.js";

describe("Localized book Rev (atj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (atj)", () => {
		assert.equal(p.parse("Ka ki ici wapatahakaniwitc Jean 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (atj)", () => {
		const samples = [
			"Ka ki ici wapatahakaniwitc Jean 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (atj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (atj)", () => {
		assert.equal(p.parse("Matio 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (atj)", () => {
		const samples = [
			"Matio 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (atj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (atj)", () => {
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (atj)", () => {
		const samples = [
			"Mark 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (atj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (atj)", () => {
		assert.equal(p.parse("Luc 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (atj)", () => {
		const samples = [
			"Luc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (atj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (atj)", () => {
		assert.equal(p.parse("1 Jean 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jean 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (atj)", () => {
		const samples = [
			"1 Jean 1:1",
			"1. Jean 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (atj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (atj)", () => {
		assert.equal(p.parse("2 Jean 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jean 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (atj)", () => {
		const samples = [
			"2 Jean 1:1",
			"2. Jean 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (atj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (atj)", () => {
		assert.equal(p.parse("3 Jean 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Jean 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (atj)", () => {
		const samples = [
			"3 Jean 1:1",
			"3. Jean 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (atj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (atj)", () => {
		assert.equal(p.parse("Jean 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (atj)", () => {
		const samples = [
			"Jean 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (atj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (atj)", () => {
		assert.equal(p.parse("Ka ki aitotiskeritci Cecoc otarotakana 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (atj)", () => {
		const samples = [
			"Ka ki aitotiskeritci Cecoc otarotakana 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (atj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (atj)", () => {
		assert.equal(p.parse("Rome iriniwok 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (atj)", () => {
		const samples = [
			"Rome iriniwok 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (atj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (atj)", () => {
		assert.equal(p.parse("1 Corinthe iriniwok 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Corinthe iriniwok 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (atj)", () => {
		const samples = [
			"1 Corinthe iriniwok 1:1",
			"1. Corinthe iriniwok 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (atj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (atj)", () => {
		assert.equal(p.parse("2 Corinthe iriniwok 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Corinthe iriniwok 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (atj)", () => {
		const samples = [
			"2 Corinthe iriniwok 1:1",
			"2. Corinthe iriniwok 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (atj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (atj)", () => {
		assert.equal(p.parse("Colosse iriniwok 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (atj)", () => {
		const samples = [
			"Colosse iriniwok 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (atj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (atj)", () => {
		assert.equal(p.parse("Galatie iriniwok 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (atj)", () => {
		const samples = [
			"Galatie iriniwok 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (atj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (atj)", () => {
		assert.equal(p.parse("Éphèse iriniwok 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (atj)", () => {
		const samples = [
			"Éphèse iriniwok 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (atj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (atj)", () => {
		assert.equal(p.parse("Pirip iriniwok 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (atj)", () => {
		const samples = [
			"Pirip iriniwok 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (atj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (atj)", () => {
		assert.equal(p.parse("1 Thessalonique irinowok 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Thessalonique irinowok 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (atj)", () => {
		const samples = [
			"1 Thessalonique irinowok 1:1",
			"1. Thessalonique irinowok 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (atj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (atj)", () => {
		assert.equal(p.parse("2 Thessalonique iriniwok 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Thessalonique iriniwok 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (atj)", () => {
		const samples = [
			"2 Thessalonique iriniwok 1:1",
			"2. Thessalonique iriniwok 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (atj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (atj)", () => {
		assert.equal(p.parse("1 Timothée 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timothée 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (atj)", () => {
		const samples = [
			"1 Timothée 1:1",
			"1. Timothée 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (atj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (atj)", () => {
		assert.equal(p.parse("2 Timothée 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timothée 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (atj)", () => {
		const samples = [
			"2 Timothée 1:1",
			"2. Timothée 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (atj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (atj)", () => {
		assert.equal(p.parse("Tite 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (atj)", () => {
		const samples = [
			"Tite 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (atj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (atj)", () => {
		assert.equal(p.parse("Philémon 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (atj)", () => {
		const samples = [
			"Philémon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (atj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (atj)", () => {
		assert.equal(p.parse("Hébreux iriniwok 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (atj)", () => {
		const samples = [
			"Hébreux iriniwok 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (atj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (atj)", () => {
		assert.equal(p.parse("Cak 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (atj)", () => {
		const samples = [
			"Cak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (atj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (atj)", () => {
		assert.equal(p.parse("1 Pien 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pien 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (atj)", () => {
		const samples = [
			"1 Pien 1:1",
			"1. Pien 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (atj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (atj)", () => {
		assert.equal(p.parse("2 Pien 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pien 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (atj)", () => {
		const samples = [
			"2 Pien 1:1",
			"2. Pien 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (atj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (atj)", () => {
		assert.equal(p.parse("Jude 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (atj)", () => {
		const samples = [
			"Jude 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (atj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (atj)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jean - 3 Jean").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jean – 3 Jean").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jean — 3 Jean").osis(), "1John.1-3John.1");
	});
});
