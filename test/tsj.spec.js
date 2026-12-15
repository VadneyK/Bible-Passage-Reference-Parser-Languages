import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/tsj.js";

describe("Localized book Rev (tsj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (tsj)", () => {
		assert.equal(p.parse("མཇལ་ཁ། 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (tsj)", () => {
		const samples = [
			"མཇལ་ཁ། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (tsj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (tsj)", () => {
		assert.equal(p.parse("མ་ཏི། 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (tsj)", () => {
		const samples = [
			"མ་ཏི། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (tsj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (tsj)", () => {
		assert.equal(p.parse("མར་ཀུས། 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (tsj)", () => {
		const samples = [
			"མར་ཀུས། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (tsj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (tsj)", () => {
		assert.equal(p.parse("ལུ་ཀ། 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (tsj)", () => {
		const samples = [
			"ལུ་ཀ། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (tsj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (tsj)", () => {
		assert.equal(p.parse("དང་པ་ཡུ་ཧན་ན། 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (tsj)", () => {
		const samples = [
			"དང་པ་ཡུ་ཧན་ན། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (tsj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (tsj)", () => {
		assert.equal(p.parse("གཉིས་པ་ཡུ་ཧན་ན། 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (tsj)", () => {
		const samples = [
			"གཉིས་པ་ཡུ་ཧན་ན། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (tsj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (tsj)", () => {
		assert.equal(p.parse("གསུམ་པ་ ཡུ་ཧན་ན། 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (tsj)", () => {
		const samples = [
			"གསུམ་པ་ ཡུ་ཧན་ན། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (tsj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (tsj)", () => {
		assert.equal(p.parse("ཡུ་ཧན་ན། 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (tsj)", () => {
		const samples = [
			"ཡུ་ཧན་ན། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (tsj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (tsj)", () => {
		assert.equal(p.parse("མཛད༌པ། 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (tsj)", () => {
		const samples = [
			"མཛད༌པ། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (tsj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (tsj)", () => {
		assert.equal(p.parse("རོ་མི། 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (tsj)", () => {
		const samples = [
			"རོ་མི། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (tsj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (tsj)", () => {
		assert.equal(p.parse("དང་པ་ཀོ་རིན་ཐི། 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (tsj)", () => {
		const samples = [
			"དང་པ་ཀོ་རིན་ཐི། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (tsj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (tsj)", () => {
		assert.equal(p.parse("གཉིད་པ་ཀོ་རིན་ཐི། 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (tsj)", () => {
		const samples = [
			"གཉིད་པ་ཀོ་རིན་ཐི། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (tsj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (tsj)", () => {
		assert.equal(p.parse("ཀ་ལཱས་སི། 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (tsj)", () => {
		const samples = [
			"ཀ་ལཱས་སི། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (tsj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (tsj)", () => {
		assert.equal(p.parse("ག་ལ་ཏི། 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (tsj)", () => {
		const samples = [
			"ག་ལ་ཏི། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (tsj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (tsj)", () => {
		assert.equal(p.parse("ཨེ་ཕི་སི། 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (tsj)", () => {
		const samples = [
			"ཨེ་ཕི་སི། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (tsj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (tsj)", () => {
		assert.equal(p.parse("ཕི་ལིབ་པི། 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (tsj)", () => {
		const samples = [
			"ཕི་ལིབ་པི། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (tsj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (tsj)", () => {
		assert.equal(p.parse("དང་པ་ཐེ་ས་ལོ་ནི་ཀི། 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (tsj)", () => {
		const samples = [
			"དང་པ་ཐེ་ས་ལོ་ནི་ཀི། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (tsj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (tsj)", () => {
		assert.equal(p.parse("གཉིས་པ་ཐེ་ས་ལོ་ནི་ཀི། 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (tsj)", () => {
		const samples = [
			"གཉིས་པ་ཐེ་ས་ལོ་ནི་ཀི། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (tsj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (tsj)", () => {
		assert.equal(p.parse("དང་པ་ཏི་མོ་ཐི། 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (tsj)", () => {
		const samples = [
			"དང་པ་ཏི་མོ་ཐི། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (tsj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (tsj)", () => {
		assert.equal(p.parse("གཉིས་པ་ཏི་མོ་ཐི། 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (tsj)", () => {
		const samples = [
			"གཉིས་པ་ཏི་མོ་ཐི། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (tsj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (tsj)", () => {
		assert.equal(p.parse("ཏི་ཏཱས། 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (tsj)", () => {
		const samples = [
			"ཏི་ཏཱས། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (tsj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (tsj)", () => {
		assert.equal(p.parse("ཕི་ལེ་མོན། 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (tsj)", () => {
		const samples = [
			"ཕི་ལེ་མོན། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (tsj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (tsj)", () => {
		assert.equal(p.parse("ཧི་བུརུ། 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (tsj)", () => {
		const samples = [
			"ཧི་བུརུ། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (tsj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (tsj)", () => {
		assert.equal(p.parse("ཡ་ཀུབ། 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (tsj)", () => {
		const samples = [
			"ཡ་ཀུབ། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (tsj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (tsj)", () => {
		assert.equal(p.parse("དང་པ་པ་ཏྲུས། 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (tsj)", () => {
		const samples = [
			"དང་པ་པ་ཏྲུས། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (tsj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (tsj)", () => {
		assert.equal(p.parse("གཉིས་པ་པ་ཏྲུས། 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (tsj)", () => {
		const samples = [
			"གཉིས་པ་པ་ཏྲུས། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (tsj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (tsj)", () => {
		assert.equal(p.parse("ཡ་ཧུ་ད། 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (tsj)", () => {
		const samples = [
			"ཡ་ཧུ་ད། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (tsj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (tsj)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("དང་པ་ཡུ་ཧན་ན། - གསུམ་པ་ ཡུ་ཧན་ན།").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("དང་པ་ཡུ་ཧན་ན། – གསུམ་པ་ ཡུ་ཧན་ན།").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("དང་པ་ཡུ་ཧན་ན། — གསུམ་པ་ ཡུ་ཧན་ན།").osis(), "1John.1-3John.1");
	});
});
