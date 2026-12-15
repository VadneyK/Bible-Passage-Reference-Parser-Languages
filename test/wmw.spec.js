import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/wmw.js";

describe("Localized book Gen (wmw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (wmw)", () => {
		assert.equal(p.parse("Mwanzo 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (wmw)", () => {
		const samples = [
			"Mwanzo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (wmw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (wmw)", () => {
		assert.equal(p.parse("Kulawa 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (wmw)", () => {
		const samples = [
			"Kulawa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (wmw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (wmw)", () => {
		assert.equal(p.parse("Ufunuri 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (wmw)", () => {
		const samples = [
			"Ufunuri 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (wmw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (wmw)", () => {
		assert.equal(p.parse("Kumbukumbu 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (wmw)", () => {
		const samples = [
			"Kumbukumbu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (wmw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (wmw)", () => {
		assert.equal(p.parse("Ruti 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (wmw)", () => {
		const samples = [
			"Ruti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (wmw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (wmw)", () => {
		assert.equal(p.parse("1 Samuweli 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuweli 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Samuweli 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (wmw)", () => {
		const samples = [
			"1 Samuweli 1:1",
			"1. Samuweli 1:1",
			"1Samuweli 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (wmw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (wmw)", () => {
		assert.equal(p.parse("2 Samuweli 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuweli 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Samuweli 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (wmw)", () => {
		const samples = [
			"2 Samuweli 1:1",
			"2. Samuweli 1:1",
			"2Samuweli 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (wmw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (wmw)", () => {
		assert.equal(p.parse("Zaburi 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (wmw)", () => {
		const samples = [
			"Zaburi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (wmw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (wmw)", () => {
		assert.equal(p.parse("Matwaya 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (wmw)", () => {
		const samples = [
			"Matwaya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (wmw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (wmw)", () => {
		assert.equal(p.parse("Maruku 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (wmw)", () => {
		const samples = [
			"Maruku 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (wmw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (wmw)", () => {
		assert.equal(p.parse("Luka 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (wmw)", () => {
		const samples = [
			"Luka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (wmw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (wmw)", () => {
		assert.equal(p.parse("1Yahaya 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yahaya 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yahaya 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (wmw)", () => {
		const samples = [
			"1Yahaya 1:1",
			"1 Yahaya 1:1",
			"1. Yahaya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (wmw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (wmw)", () => {
		assert.equal(p.parse("2Yahaya 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yahaya 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yahaya 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (wmw)", () => {
		const samples = [
			"2Yahaya 1:1",
			"2 Yahaya 1:1",
			"2. Yahaya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (wmw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (wmw)", () => {
		assert.equal(p.parse("3 Yahaya 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Yahaya 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (wmw)", () => {
		const samples = [
			"3 Yahaya 1:1",
			"3Yahaya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (wmw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (wmw)", () => {
		assert.equal(p.parse("Yahaya 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (wmw)", () => {
		const samples = [
			"Yahaya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (wmw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (wmw)", () => {
		assert.equal(p.parse("Vitendo 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (wmw)", () => {
		const samples = [
			"Vitendo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (wmw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (wmw)", () => {
		assert.equal(p.parse("waRoma 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (wmw)", () => {
		const samples = [
			"waRoma 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (wmw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (wmw)", () => {
		assert.equal(p.parse("1 waKorintiyu 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. waKorintiyu 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1waKorintiyu 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (wmw)", () => {
		const samples = [
			"1 waKorintiyu 1:1",
			"1. waKorintiyu 1:1",
			"1waKorintiyu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (wmw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (wmw)", () => {
		assert.equal(p.parse("2 waKorintiyu 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. waKorintiyu 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2waKorintiyu 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (wmw)", () => {
		const samples = [
			"2 waKorintiyu 1:1",
			"2. waKorintiyu 1:1",
			"2waKorintiyu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (wmw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (wmw)", () => {
		assert.equal(p.parse("waKolosayi 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (wmw)", () => {
		const samples = [
			"waKolosayi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (wmw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (wmw)", () => {
		assert.equal(p.parse("waGalata 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (wmw)", () => {
		const samples = [
			"waGalata 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (wmw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (wmw)", () => {
		assert.equal(p.parse("waEfezu 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (wmw)", () => {
		const samples = [
			"waEfezu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (wmw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (wmw)", () => {
		assert.equal(p.parse("waFilipi 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (wmw)", () => {
		const samples = [
			"waFilipi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (wmw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (wmw)", () => {
		assert.equal(p.parse("1 Watesalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Watesalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1waTesalonika 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (wmw)", () => {
		const samples = [
			"1 Watesalonika 1:1",
			"1. Watesalonika 1:1",
			"1waTesalonika 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (wmw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (wmw)", () => {
		assert.equal(p.parse("2 Watesalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Watesalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2waTesalonika 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (wmw)", () => {
		const samples = [
			"2 Watesalonika 1:1",
			"2. Watesalonika 1:1",
			"2waTesalonika 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (wmw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (wmw)", () => {
		assert.equal(p.parse("1 Timotiyu 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timotiyu 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Timotiyu 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (wmw)", () => {
		const samples = [
			"1 Timotiyu 1:1",
			"1. Timotiyu 1:1",
			"1Timotiyu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (wmw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (wmw)", () => {
		assert.equal(p.parse("2 Timotiyu 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timotiyu 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Timotiyu 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (wmw)", () => {
		const samples = [
			"2 Timotiyu 1:1",
			"2. Timotiyu 1:1",
			"2Timotiyu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (wmw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (wmw)", () => {
		assert.equal(p.parse("Titu 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (wmw)", () => {
		const samples = [
			"Titu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (wmw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (wmw)", () => {
		assert.equal(p.parse("Filemoni 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (wmw)", () => {
		const samples = [
			"Filemoni 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (wmw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (wmw)", () => {
		assert.equal(p.parse("Waebraniya 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (wmw)", () => {
		const samples = [
			"Waebraniya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (wmw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (wmw)", () => {
		assert.equal(p.parse("Yakobu 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (wmw)", () => {
		const samples = [
			"Yakobu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (wmw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (wmw)", () => {
		assert.equal(p.parse("1 Peduru 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Peduru 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Peduru 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (wmw)", () => {
		const samples = [
			"1 Peduru 1:1",
			"1. Peduru 1:1",
			"1Peduru 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (wmw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (wmw)", () => {
		assert.equal(p.parse("2 Peduru 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Peduru 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Peduru 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (wmw)", () => {
		const samples = [
			"2 Peduru 1:1",
			"2. Peduru 1:1",
			"2Peduru 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (wmw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (wmw)", () => {
		assert.equal(p.parse("Yuda 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (wmw)", () => {
		const samples = [
			"Yuda 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (wmw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (wmw)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yahaya - 3 Yahaya").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yahaya – 3 Yahaya").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yahaya — 3 Yahaya").osis(), "1John.1-3John.1");
	});
});
