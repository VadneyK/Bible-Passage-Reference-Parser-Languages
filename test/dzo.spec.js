import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/dzo.js";

describe("Localized book Rev (dzo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (dzo)", () => {
		assert.equal(p.parse("མཐོང་སྣང་ལེའུ་ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (dzo)", () => {
		const samples = [
			"མཐོང་སྣང་ལེའུ་ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (dzo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (dzo)", () => {
		assert.equal(p.parse("མེ་ཐིའུ་ལེའུ་ 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (dzo)", () => {
		const samples = [
			"མེ་ཐིའུ་ལེའུ་ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (dzo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (dzo)", () => {
		assert.equal(p.parse("མཱར་ཀུ་ལེའུ་ 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (dzo)", () => {
		const samples = [
			"མཱར་ཀུ་ལེའུ་ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (dzo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (dzo)", () => {
		assert.equal(p.parse("ལུ་ཀ་ལེའུ་ 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (dzo)", () => {
		const samples = [
			"ལུ་ཀ་ལེའུ་ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (dzo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (dzo)", () => {
		assert.equal(p.parse("ཡོ་ཧ་ནཱན་དང་པ་ལེའུ་ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (dzo)", () => {
		const samples = [
			"ཡོ་ཧ་ནཱན་དང་པ་ལེའུ་ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (dzo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (dzo)", () => {
		assert.equal(p.parse("ཡོ་ཧ་ནཱན་གཉིས་པ་ལེའུ་ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (dzo)", () => {
		const samples = [
			"ཡོ་ཧ་ནཱན་གཉིས་པ་ལེའུ་ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (dzo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (dzo)", () => {
		assert.equal(p.parse("ཡོ་ཧ་ནཱན་གསུམ་པ་ལེའུ་ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (dzo)", () => {
		const samples = [
			"ཡོ་ཧ་ནཱན་གསུམ་པ་ལེའུ་ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (dzo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (dzo)", () => {
		assert.equal(p.parse("ཡོ་ཧ་ནཱན་ལེའུ་ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (dzo)", () => {
		const samples = [
			"ཡོ་ཧ་ནཱན་ལེའུ་ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (dzo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (dzo)", () => {
		assert.equal(p.parse("མཛད་པ་ལེའུ་ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (dzo)", () => {
		const samples = [
			"མཛད་པ་ལེའུ་ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (dzo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (dzo)", () => {
		assert.equal(p.parse("རོམ་མི་ལེའུ་ 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (dzo)", () => {
		const samples = [
			"རོམ་མི་ལེའུ་ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (dzo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (dzo)", () => {
		assert.equal(p.parse("ཀོ་རཱིན་ཐི་དང་པ་ལེའུ་ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (dzo)", () => {
		const samples = [
			"ཀོ་རཱིན་ཐི་དང་པ་ལེའུ་ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (dzo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (dzo)", () => {
		assert.equal(p.parse("ཀོ་རཱིན་ཐི་གཉིས་པ་ལེའུ་ 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (dzo)", () => {
		const samples = [
			"ཀོ་རཱིན་ཐི་གཉིས་པ་ལེའུ་ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (dzo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (dzo)", () => {
		assert.equal(p.parse("ཀོ་ལོ་སི་ལེའུ་ 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (dzo)", () => {
		const samples = [
			"ཀོ་ལོ་སི་ལེའུ་ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (dzo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (dzo)", () => {
		assert.equal(p.parse("ག་ལ་ཏི་ལེའུ་ 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (dzo)", () => {
		const samples = [
			"ག་ལ་ཏི་ལེའུ་ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (dzo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (dzo)", () => {
		assert.equal(p.parse("ཨི་ཕི་སིཔ་ལེའུ་ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (dzo)", () => {
		const samples = [
			"ཨི་ཕི་སིཔ་ལེའུ་ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (dzo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (dzo)", () => {
		assert.equal(p.parse("ཕི་ལི་པི་ལེའུ་ 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (dzo)", () => {
		const samples = [
			"ཕི་ལི་པི་ལེའུ་ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (dzo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (dzo)", () => {
		assert.equal(p.parse("ཐེ་ས་ལོ་ནི་ཀ་དང་པ་ལེའུ་ 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (dzo)", () => {
		const samples = [
			"ཐེ་ས་ལོ་ནི་ཀ་དང་པ་ལེའུ་ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (dzo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (dzo)", () => {
		assert.equal(p.parse("ཐེ་ས་ལོ་ནི་ཀ་གཉིས་པ་ལེའུ་ 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (dzo)", () => {
		const samples = [
			"ཐེ་ས་ལོ་ནི་ཀ་གཉིས་པ་ལེའུ་ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (dzo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (dzo)", () => {
		assert.equal(p.parse("ཏི་མོ་ཐི་དང་པ་ལེའུ་ 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (dzo)", () => {
		const samples = [
			"ཏི་མོ་ཐི་དང་པ་ལེའུ་ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (dzo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (dzo)", () => {
		assert.equal(p.parse("ཏི་མོ་ཐི་གཉིས་པ་ལེའུ་ 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (dzo)", () => {
		const samples = [
			"ཏི་མོ་ཐི་གཉིས་པ་ལེའུ་ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (dzo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (dzo)", () => {
		assert.equal(p.parse("ཏི་ཏུས་ལེའུ་ 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (dzo)", () => {
		const samples = [
			"ཏི་ཏུས་ལེའུ་ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (dzo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (dzo)", () => {
		assert.equal(p.parse("ཕི་ལེ་མཱོན་ལེའུ་ 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (dzo)", () => {
		const samples = [
			"ཕི་ལེ་མཱོན་ལེའུ་ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (dzo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (dzo)", () => {
		assert.equal(p.parse("ཧིབ་རུ་ལེའུ་ 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (dzo)", () => {
		const samples = [
			"ཧིབ་རུ་ལེའུ་ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (dzo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (dzo)", () => {
		assert.equal(p.parse("ཡ་ཀོབ་ལེའུ་ 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (dzo)", () => {
		const samples = [
			"ཡ་ཀོབ་ལེའུ་ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (dzo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (dzo)", () => {
		assert.equal(p.parse("པེ་ཏྲོ་དང་པ་ལེའུ་ 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (dzo)", () => {
		const samples = [
			"པེ་ཏྲོ་དང་པ་ལེའུ་ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (dzo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (dzo)", () => {
		assert.equal(p.parse("པེ་ཏྲོ་གཉིས་པ་ལེའུ་ 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (dzo)", () => {
		const samples = [
			"པེ་ཏྲོ་གཉིས་པ་ལེའུ་ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (dzo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (dzo)", () => {
		assert.equal(p.parse("ཡུ་དཱས་ལེའུ་ 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (dzo)", () => {
		const samples = [
			"ཡུ་དཱས་ལེའུ་ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (dzo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (dzo)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("ཡོ་ཧ་ནཱན་དང་པ་ལེའུ་ - ཡོ་ཧ་ནཱན་གསུམ་པ་ལེའུ་").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("ཡོ་ཧ་ནཱན་དང་པ་ལེའུ་ – ཡོ་ཧ་ནཱན་གསུམ་པ་ལེའུ་").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("ཡོ་ཧ་ནཱན་དང་པ་ལེའུ་ — ཡོ་ཧ་ནཱན་གསུམ་པ་ལེའུ་").osis(), "1John.1-3John.1");
	});
});
