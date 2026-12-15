import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/dre.js";

describe("Localized book Rev (dre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (dre)", () => {
		assert.equal(p.parse("མངོན་པ། 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (dre)", () => {
		const samples = [
			"མངོན་པ། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (dre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (dre)", () => {
		assert.equal(p.parse("མད་ཐཱ། 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (dre)", () => {
		const samples = [
			"མད་ཐཱ། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (dre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (dre)", () => {
		assert.equal(p.parse("མར་ཀུ། 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (dre)", () => {
		const samples = [
			"མར་ཀུ། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (dre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (dre)", () => {
		assert.equal(p.parse("ལུ་ཀཱ། 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (dre)", () => {
		const samples = [
			"ལུ་ཀཱ། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (dre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (dre)", () => {
		assert.equal(p.parse("ཡོ་ཧ་ནན་དང་པོ། 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (dre)", () => {
		const samples = [
			"ཡོ་ཧ་ནན་དང་པོ། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (dre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (dre)", () => {
		assert.equal(p.parse("ཡོ་ཧ་ནན་གཉིས་པ​། 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("ཡོ་ཧ་ནན་གཉིས་པ། 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (dre)", () => {
		const samples = [
			"ཡོ་ཧ་ནན་གཉིས་པ​། 1:1",
			"ཡོ་ཧ་ནན་གཉིས་པ། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (dre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (dre)", () => {
		assert.equal(p.parse("ཡོ་ཧ་ནན་​གསུམ་པ། 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("ཡོ་ཧ་ནན་གསུམ་པ། 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (dre)", () => {
		const samples = [
			"ཡོ་ཧ་ནན་​གསུམ་པ། 1:1",
			"ཡོ་ཧ་ནན་གསུམ་པ། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (dre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (dre)", () => {
		assert.equal(p.parse("ཡོ་ཧ་ནན། 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (dre)", () => {
		const samples = [
			"ཡོ་ཧ་ནན། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (dre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (dre)", () => {
		assert.equal(p.parse("མཛད་པ། 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (dre)", () => {
		const samples = [
			"མཛད་པ། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (dre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (dre)", () => {
		assert.equal(p.parse("རོ་མཱ་པ། 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (dre)", () => {
		const samples = [
			"རོ་མཱ་པ། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (dre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (dre)", () => {
		assert.equal(p.parse("ཀོ་རིན་ཐུ་པ་དང་པོ། 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (dre)", () => {
		const samples = [
			"ཀོ་རིན་ཐུ་པ་དང་པོ། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (dre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (dre)", () => {
		assert.equal(p.parse("ཀོ་རིན་ཐུ་པ་གཉིས་པ། 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (dre)", () => {
		const samples = [
			"ཀོ་རིན་ཐུ་པ་གཉིས་པ། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (dre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (dre)", () => {
		assert.equal(p.parse("ཀོ་ལོ་སཱ་པ། 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (dre)", () => {
		const samples = [
			"ཀོ་ལོ་སཱ་པ། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (dre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (dre)", () => {
		assert.equal(p.parse("ག་ལད་ཡཱ་པ། 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (dre)", () => {
		const samples = [
			"ག་ལད་ཡཱ་པ། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (dre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (dre)", () => {
		assert.equal(p.parse("ཨེ་ཕེ་སི་པ། 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (dre)", () => {
		const samples = [
			"ཨེ་ཕེ་སི་པ། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (dre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (dre)", () => {
		assert.equal(p.parse("ཕི་ལིབ་པི་པ། 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (dre)", () => {
		const samples = [
			"ཕི་ལིབ་པི་པ། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (dre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (dre)", () => {
		assert.equal(p.parse("ཐེ་ས་ལོ་ནི་ཀེ་​དང་པོ། 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("ཐེ་ས་ལོ་ནི་ཀེ་དང་པོ། 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (dre)", () => {
		const samples = [
			"ཐེ་ས་ལོ་ནི་ཀེ་​དང་པོ། 1:1",
			"ཐེ་ས་ལོ་ནི་ཀེ་དང་པོ། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (dre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (dre)", () => {
		assert.equal(p.parse("ཐེ་ས་ལོ་ནི་ཀེ་​གཉིས་པ། 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("ཐེ་ས་ལོ་ནི་ཀེ་གཉིས་པ། 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (dre)", () => {
		const samples = [
			"ཐེ་ས་ལོ་ནི་ཀེ་​གཉིས་པ། 1:1",
			"ཐེ་ས་ལོ་ནི་ཀེ་གཉིས་པ། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (dre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (dre)", () => {
		assert.equal(p.parse("ཐི་མོ་ཐེ་དང་པོ། 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (dre)", () => {
		const samples = [
			"ཐི་མོ་ཐེ་དང་པོ། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (dre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (dre)", () => {
		assert.equal(p.parse("ཐི་མོ་ཐེ་གཉིས་པ། 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (dre)", () => {
		const samples = [
			"ཐི་མོ་ཐེ་གཉིས་པ། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (dre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (dre)", () => {
		assert.equal(p.parse("ཐེ་ཏོ། 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (dre)", () => {
		const samples = [
			"ཐེ་ཏོ། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (dre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (dre)", () => {
		assert.equal(p.parse("ཕི་ལེ་མོན། 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (dre)", () => {
		const samples = [
			"ཕི་ལེ་མོན། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (dre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (dre)", () => {
		assert.equal(p.parse("ཨིབ་རི་པ། 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (dre)", () => {
		const samples = [
			"ཨིབ་རི་པ། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (dre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (dre)", () => {
		assert.equal(p.parse("ཡ་ཀོབ། 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (dre)", () => {
		const samples = [
			"ཡ་ཀོབ། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (dre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (dre)", () => {
		assert.equal(p.parse("པེ་ཏྲོ་དང་པོ། 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (dre)", () => {
		const samples = [
			"པེ་ཏྲོ་དང་པོ། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (dre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (dre)", () => {
		assert.equal(p.parse("པེ་ཏྲོ་གཉིས་པ། 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (dre)", () => {
		const samples = [
			"པེ་ཏྲོ་གཉིས་པ། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (dre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (dre)", () => {
		assert.equal(p.parse("ཡ་ཧུ་དཱ། 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (dre)", () => {
		const samples = [
			"ཡ་ཧུ་དཱ། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (dre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (dre)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("ཡོ་ཧ་ནན་དང་པོ། - ཡོ་ཧ་ནན་​གསུམ་པ།").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("ཡོ་ཧ་ནན་དང་པོ། – ཡོ་ཧ་ནན་​གསུམ་པ།").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("ཡོ་ཧ་ནན་དང་པོ། — ཡོ་ཧ་ནན་​གསུམ་པ།").osis(), "1John.1-3John.1");
	});
});
