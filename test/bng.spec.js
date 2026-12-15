import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/bng.js";

describe("Localized book Rev (bng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (bng)", () => {
		assert.equal(p.parse("Ilevudwě 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ilev 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (bng)", () => {
		const samples = [
			"Ilevudwě 1:1",
			"Ilev 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (bng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (bng)", () => {
		assert.equal(p.parse("Matyiu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (bng)", () => {
		const samples = [
			"Matyiu 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (bng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (bng)", () => {
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (bng)", () => {
		const samples = [
			"Mark 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (bng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (bng)", () => {
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (bng)", () => {
		const samples = [
			"Luk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (bng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (bng)", () => {
		assert.equal(p.parse("III. Jâni 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Jân 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (bng)", () => {
		const samples = [
			"III. Jâni 1:1",
			"3 Jân 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (bng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (bng)", () => {
		assert.equal(p.parse("1 Jâni 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Jân 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jâni 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jân 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Jâni 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Jân 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (bng)", () => {
		const samples = [
			"1 Jâni 1:1",
			"1 Jân 1:1",
			"1. Jâni 1:1",
			"1. Jân 1:1",
			"I. Jâni 1:1",
			"I. Jân 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (bng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (bng)", () => {
		assert.equal(p.parse("2 Jâni 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Jân 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jâni 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jân 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Jâni 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Jân 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (bng)", () => {
		const samples = [
			"2 Jâni 1:1",
			"2 Jân 1:1",
			"2. Jâni 1:1",
			"2. Jân 1:1",
			"II. Jâni 1:1",
			"II. Jân 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (bng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (bng)", () => {
		assert.equal(p.parse("Jân 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (bng)", () => {
		const samples = [
			"Jân 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (bng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (bng)", () => {
		assert.equal(p.parse("Behadi 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (bng)", () => {
		const samples = [
			"Behadi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (bng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (bng)", () => {
		assert.equal(p.parse("Roma 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (bng)", () => {
		const samples = [
			"Roma 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (bng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (bng)", () => {
		assert.equal(p.parse("1 Kâriniti 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kâr 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kâriniti 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kâr 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Kâriniti 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Kâr 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (bng)", () => {
		const samples = [
			"1 Kâriniti 1:1",
			"1 Kâr 1:1",
			"1. Kâriniti 1:1",
			"1. Kâr 1:1",
			"I. Kâriniti 1:1",
			"I. Kâr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (bng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (bng)", () => {
		assert.equal(p.parse("2 Kâriniti 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kâr 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kâriniti 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kâr 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Kâriniti 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Kâr 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (bng)", () => {
		const samples = [
			"2 Kâriniti 1:1",
			"2 Kâr 1:1",
			"2. Kâriniti 1:1",
			"2. Kâr 1:1",
			"II. Kâriniti 1:1",
			"II. Kâr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (bng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (bng)", () => {
		assert.equal(p.parse("Kalâsi 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kal 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (bng)", () => {
		const samples = [
			"Kalâsi 1:1",
			"Kal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (bng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (bng)", () => {
		assert.equal(p.parse("Geletiya 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gelet 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (bng)", () => {
		const samples = [
			"Geletiya 1:1",
			"Gelet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (bng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (bng)", () => {
		assert.equal(p.parse("Efisu 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (bng)", () => {
		const samples = [
			"Efisu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (bng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (bng)", () => {
		assert.equal(p.parse("Filipai 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filip 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (bng)", () => {
		const samples = [
			"Filipai 1:1",
			"Filip 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (bng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (bng)", () => {
		assert.equal(p.parse("1 Těsilonaika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Těs 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Těsilonaika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Těs 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Těsilonaika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Těs 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (bng)", () => {
		const samples = [
			"1 Těsilonaika 1:1",
			"1 Těs 1:1",
			"1. Těsilonaika 1:1",
			"1. Těs 1:1",
			"I. Těsilonaika 1:1",
			"I. Těs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (bng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (bng)", () => {
		assert.equal(p.parse("2 Těsilonaika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Těs 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Těsilonaika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Těs 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Těsilonaika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Těs 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (bng)", () => {
		const samples = [
			"2 Těsilonaika 1:1",
			"2 Těs 1:1",
			"2. Těsilonaika 1:1",
			"2. Těs 1:1",
			"II. Těsilonaika 1:1",
			"II. Těs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (bng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (bng)", () => {
		assert.equal(p.parse("1 Timote 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timote 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Timote 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (bng)", () => {
		const samples = [
			"1 Timote 1:1",
			"1 Tim 1:1",
			"1. Timote 1:1",
			"1. Tim 1:1",
			"I. Timote 1:1",
			"I. Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (bng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (bng)", () => {
		assert.equal(p.parse("2 Timote 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timote 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Timote 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (bng)", () => {
		const samples = [
			"2 Timote 1:1",
			"2 Tim 1:1",
			"2. Timote 1:1",
			"2. Tim 1:1",
			"II. Timote 1:1",
			"II. Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (bng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (bng)", () => {
		assert.equal(p.parse("Titu 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (bng)", () => {
		const samples = [
			"Titu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (bng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (bng)", () => {
		assert.equal(p.parse("Filimâni 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filim 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (bng)", () => {
		const samples = [
			"Filimâni 1:1",
			"Filim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (bng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (bng)", () => {
		assert.equal(p.parse("Hibru 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (bng)", () => {
		const samples = [
			"Hibru 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (bng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (bng)", () => {
		assert.equal(p.parse("Jemisi 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (bng)", () => {
		const samples = [
			"Jemisi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (bng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (bng)", () => {
		assert.equal(p.parse("1 Pitě 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pit 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pitě 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pit 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Pitě 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Pit 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (bng)", () => {
		const samples = [
			"1 Pitě 1:1",
			"1 Pit 1:1",
			"1. Pitě 1:1",
			"1. Pit 1:1",
			"I. Pitě 1:1",
			"I. Pit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (bng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (bng)", () => {
		assert.equal(p.parse("2 Pitě 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pit 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pitě 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pit 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Pitě 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Pit 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (bng)", () => {
		const samples = [
			"2 Pitě 1:1",
			"2 Pit 1:1",
			"2. Pitě 1:1",
			"2. Pit 1:1",
			"II. Pitě 1:1",
			"II. Pit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (bng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (bng)", () => {
		assert.equal(p.parse("Judi 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (bng)", () => {
		const samples = [
			"Judi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (bng)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (bng)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jâni - III. Jâni").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jâni – III. Jâni").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jâni — III. Jâni").osis(), "1John.1-3John.1");
	});
});
