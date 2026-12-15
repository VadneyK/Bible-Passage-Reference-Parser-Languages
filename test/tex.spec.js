import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/tex.js";

describe("Localized book Gen (tex)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (tex)", () => {
		assert.equal(p.parse("Kananet 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Kan 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (tex)", () => {
		const samples = [
			"Kananet 1:1",
			"Kan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (tex)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (tex)", () => {
		assert.equal(p.parse("Lu̱ge̱z 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Lu̱g 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (tex)", () => {
		const samples = [
			"Lu̱ge̱z 1:1",
			"Lu̱g 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (tex)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (tex)", () => {
		assert.equal(p.parse("O̱no̱zzo̱k 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("O̱no̱ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (tex)", () => {
		const samples = [
			"O̱no̱zzo̱k 1:1",
			"O̱no̱ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (tex)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (tex)", () => {
		assert.equal(p.parse("Ruz 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (tex)", () => {
		const samples = [
			"Ruz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (tex)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (tex)", () => {
		assert.equal(p.parse("Jonah 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jna 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (tex)", () => {
		const samples = [
			"Jonah 1:1",
			"Jna 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (tex)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (tex)", () => {
		assert.equal(p.parse("Ma̱te̱yo̱ 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Ma̱t 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (tex)", () => {
		const samples = [
			"Ma̱te̱yo̱ 1:1",
			"Ma̱t 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (tex)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (tex)", () => {
		assert.equal(p.parse("Marko 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mrk 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (tex)", () => {
		const samples = [
			"Marko 1:1",
			"Mrk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (tex)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (tex)", () => {
		assert.equal(p.parse("Lu̱ka̱ 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lu̱k 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (tex)", () => {
		const samples = [
			"Lu̱ka̱ 1:1",
			"Lu̱k 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (tex)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (tex)", () => {
		assert.equal(p.parse("1Jon 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Jon 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jon 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (tex)", () => {
		const samples = [
			"1Jon 1:1",
			"1 Jon 1:1",
			"1. Jon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (tex)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (tex)", () => {
		assert.equal(p.parse("2Jon 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Jon 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jon 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (tex)", () => {
		const samples = [
			"2Jon 1:1",
			"2 Jon 1:1",
			"2. Jon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (tex)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (tex)", () => {
		assert.equal(p.parse("3 Jon 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Jon 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (tex)", () => {
		const samples = [
			"3 Jon 1:1",
			"3Jon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (tex)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (tex)", () => {
		assert.equal(p.parse("Jon 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (tex)", () => {
		const samples = [
			"Jon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (tex)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (tex)", () => {
		assert.equal(p.parse("Buk wa To̱ni̱a̱u̱ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("To̱n 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (tex)", () => {
		const samples = [
			"Buk wa To̱ni̱a̱u̱ 1:1",
			"To̱n 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (tex)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (tex)", () => {
		assert.equal(p.parse("Roma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (tex)", () => {
		const samples = [
			"Roma 1:1",
			"Rom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (tex)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (tex)", () => {
		assert.equal(p.parse("1 Ko̱ri̱nto̱ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Ko̱ri̱nto̱ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Ko̱r 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (tex)", () => {
		const samples = [
			"1 Ko̱ri̱nto̱ 1:1",
			"1. Ko̱ri̱nto̱ 1:1",
			"1Ko̱r 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (tex)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (tex)", () => {
		assert.equal(p.parse("2 Ko̱ri̱nto̱ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Ko̱ri̱nto̱ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Ko̱r 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (tex)", () => {
		const samples = [
			"2 Ko̱ri̱nto̱ 1:1",
			"2. Ko̱ri̱nto̱ 1:1",
			"2Ko̱r 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (tex)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (tex)", () => {
		assert.equal(p.parse("Kolosiya 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (tex)", () => {
		const samples = [
			"Kolosiya 1:1",
			"Kol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (tex)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (tex)", () => {
		assert.equal(p.parse("Ga̱la̱ti̱a̱ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Ga̱l 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (tex)", () => {
		const samples = [
			"Ga̱la̱ti̱a̱ 1:1",
			"Ga̱l 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (tex)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (tex)", () => {
		assert.equal(p.parse("Evesos 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Eph 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (tex)", () => {
		const samples = [
			"Evesos 1:1",
			"Eph 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (tex)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (tex)", () => {
		assert.equal(p.parse("Vilipia 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Vlp 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (tex)", () => {
		const samples = [
			"Vilipia 1:1",
			"Vlp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (tex)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (tex)", () => {
		assert.equal(p.parse("1 Te̱se̱lo̱ni̱ka̱ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Te̱se̱lo̱ni̱ka̱ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Te̱s 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (tex)", () => {
		const samples = [
			"1 Te̱se̱lo̱ni̱ka̱ 1:1",
			"1. Te̱se̱lo̱ni̱ka̱ 1:1",
			"1Te̱s 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (tex)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (tex)", () => {
		assert.equal(p.parse("2 Te̱se̱lo̱ni̱ka̱ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Te̱se̱lo̱ni̱ka̱ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Te̱s 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (tex)", () => {
		const samples = [
			"2 Te̱se̱lo̱ni̱ka̱ 1:1",
			"2. Te̱se̱lo̱ni̱ka̱ 1:1",
			"2Te̱s 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (tex)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (tex)", () => {
		assert.equal(p.parse("1 Ti̱mo̱te̱yo̱ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Ti̱mo̱te̱yo̱ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Ti̱m 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (tex)", () => {
		const samples = [
			"1 Ti̱mo̱te̱yo̱ 1:1",
			"1. Ti̱mo̱te̱yo̱ 1:1",
			"1Ti̱m 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (tex)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (tex)", () => {
		assert.equal(p.parse("2 Ti̱mo̱te̱yo̱ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Ti̱mo̱te̱yo̱ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Ti̱m 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (tex)", () => {
		const samples = [
			"2 Ti̱mo̱te̱yo̱ 1:1",
			"2. Ti̱mo̱te̱yo̱ 1:1",
			"2Ti̱m 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (tex)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (tex)", () => {
		assert.equal(p.parse("Ti̱to̱ 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Ti̱t 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (tex)", () => {
		const samples = [
			"Ti̱to̱ 1:1",
			"Ti̱t 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (tex)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (tex)", () => {
		assert.equal(p.parse("Vilomene 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Vlm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (tex)", () => {
		const samples = [
			"Vilomene 1:1",
			"Vlm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (tex)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (tex)", () => {
		assert.equal(p.parse("I̱bu̱ru̱ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("I̱bu̱ 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (tex)", () => {
		const samples = [
			"I̱bu̱ru̱ 1:1",
			"I̱bu̱ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (tex)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (tex)", () => {
		assert.equal(p.parse("Je̱mi̱s 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Je̱m 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (tex)", () => {
		const samples = [
			"Je̱mi̱s 1:1",
			"Je̱m 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (tex)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (tex)", () => {
		assert.equal(p.parse("1 Peturu 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Peturu 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pet 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (tex)", () => {
		const samples = [
			"1 Peturu 1:1",
			"1. Peturu 1:1",
			"1Pet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (tex)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (tex)", () => {
		assert.equal(p.parse("2 Peturu 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Peturu 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pet 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (tex)", () => {
		const samples = [
			"2 Peturu 1:1",
			"2. Peturu 1:1",
			"2Pet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (tex)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (tex)", () => {
		assert.equal(p.parse("Ju̱da̱ 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Ju̱d 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (tex)", () => {
		const samples = [
			"Ju̱da̱ 1:1",
			"Ju̱d 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (tex)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (tex)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Jon - 3 Jon").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Jon – 3 Jon").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Jon — 3 Jon").osis(), "1John.1-3John.1");
	});
});
