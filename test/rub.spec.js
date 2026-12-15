import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/rub.js";

describe("Localized book Rev (rub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (rub)", () => {
		assert.equal(p.parse("Kuwonekerwa 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Kuw 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (rub)", () => {
		const samples = [
			"Kuwonekerwa 1:1",
			"Kuw 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (rub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (rub)", () => {
		assert.equal(p.parse("Matayo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (rub)", () => {
		const samples = [
			"Matayo 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (rub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (rub)", () => {
		assert.equal(p.parse("Mari̱ko 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mar 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (rub)", () => {
		const samples = [
			"Mari̱ko 1:1",
			"Mar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (rub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (rub)", () => {
		assert.equal(p.parse("Lu̱u̱ka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lu̱k 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (rub)", () => {
		const samples = [
			"Lu̱u̱ka 1:1",
			"Lu̱k 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (rub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (rub)", () => {
		assert.equal(p.parse("1Yo 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yohaana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yohaana 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (rub)", () => {
		const samples = [
			"1Yo 1:1",
			"1 Yohaana 1:1",
			"1. Yohaana 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (rub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (rub)", () => {
		assert.equal(p.parse("2Yo 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yohaana 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yohaana 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (rub)", () => {
		const samples = [
			"2Yo 1:1",
			"2 Yohaana 1:1",
			"2. Yohaana 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (rub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (rub)", () => {
		assert.equal(p.parse("3 Yohaana 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Yo 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (rub)", () => {
		const samples = [
			"3 Yohaana 1:1",
			"3Yo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (rub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (rub)", () => {
		assert.equal(p.parse("Yohaana 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yoh 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (rub)", () => {
		const samples = [
			"Yohaana 1:1",
			"Yoh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (rub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (rub)", () => {
		assert.equal(p.parse("Bikorwa 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Bik 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (rub)", () => {
		const samples = [
			"Bikorwa 1:1",
			"Bik 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (rub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (rub)", () => {
		assert.equal(p.parse("Baru̱u̱mi̱ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Bar 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (rub)", () => {
		const samples = [
			"Baru̱u̱mi̱ 1:1",
			"Bar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (rub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (rub)", () => {
		assert.equal(p.parse("1 Bakoli̱nso 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Bakoli̱nso 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Ko 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (rub)", () => {
		const samples = [
			"1 Bakoli̱nso 1:1",
			"1. Bakoli̱nso 1:1",
			"1Ko 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (rub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (rub)", () => {
		assert.equal(p.parse("2 Bakoli̱nso 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Bakoli̱nso 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Ko 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (rub)", () => {
		const samples = [
			"2 Bakoli̱nso 1:1",
			"2. Bakoli̱nso 1:1",
			"2Ko 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (rub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (rub)", () => {
		assert.equal(p.parse("Bakolosaayi 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Bak 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (rub)", () => {
		const samples = [
			"Bakolosaayi 1:1",
			"Bak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (rub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (rub)", () => {
		assert.equal(p.parse("Bagalati̱ya 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Bag 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (rub)", () => {
		const samples = [
			"Bagalati̱ya 1:1",
			"Bag 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (rub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (rub)", () => {
		assert.equal(p.parse("Beefeeso 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Bef 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (rub)", () => {
		const samples = [
			"Beefeeso 1:1",
			"Bef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (rub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (rub)", () => {
		assert.equal(p.parse("Bafi̱ri̱pi̱ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Baf 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (rub)", () => {
		const samples = [
			"Bafi̱ri̱pi̱ 1:1",
			"Baf 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (rub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (rub)", () => {
		assert.equal(p.parse("1 Basosolonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Basosolonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1So 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (rub)", () => {
		const samples = [
			"1 Basosolonika 1:1",
			"1. Basosolonika 1:1",
			"1So 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (rub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (rub)", () => {
		assert.equal(p.parse("2 Basosolonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Basosolonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2So 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (rub)", () => {
		const samples = [
			"2 Basosolonika 1:1",
			"2. Basosolonika 1:1",
			"2So 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (rub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (rub)", () => {
		assert.equal(p.parse("1 Ti̱mi̱teo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Ti̱mi̱teo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Ti̱ 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (rub)", () => {
		const samples = [
			"1 Ti̱mi̱teo 1:1",
			"1. Ti̱mi̱teo 1:1",
			"1Ti̱ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (rub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (rub)", () => {
		assert.equal(p.parse("2 Ti̱mi̱teo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Ti̱mi̱teo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Ti̱ 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (rub)", () => {
		const samples = [
			"2 Ti̱mi̱teo 1:1",
			"2. Ti̱mi̱teo 1:1",
			"2Ti̱ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (rub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (rub)", () => {
		assert.equal(p.parse("Ti̱to 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Ti̱t 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (rub)", () => {
		const samples = [
			"Ti̱to 1:1",
			"Ti̱t 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (rub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (rub)", () => {
		assert.equal(p.parse("Fi̱ri̱mooni̱ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Fi̱r 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (rub)", () => {
		const samples = [
			"Fi̱ri̱mooni̱ 1:1",
			"Fi̱r 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (rub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (rub)", () => {
		assert.equal(p.parse("Bahebburania 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Bah 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (rub)", () => {
		const samples = [
			"Bahebburania 1:1",
			"Bah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (rub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (rub)", () => {
		assert.equal(p.parse("Yakobbo 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yak 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (rub)", () => {
		const samples = [
			"Yakobbo 1:1",
			"Yak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (rub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (rub)", () => {
		assert.equal(p.parse("1 Peeteru 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Peeteru 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pe 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (rub)", () => {
		const samples = [
			"1 Peeteru 1:1",
			"1. Peeteru 1:1",
			"1Pe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (rub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (rub)", () => {
		assert.equal(p.parse("2 Peeteru 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Peeteru 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pe 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (rub)", () => {
		const samples = [
			"2 Peeteru 1:1",
			"2. Peeteru 1:1",
			"2Pe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (rub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (rub)", () => {
		assert.equal(p.parse("Yu̱da 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yu̱d 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (rub)", () => {
		const samples = [
			"Yu̱da 1:1",
			"Yu̱d 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (rub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (rub)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yo - 3 Yohaana").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yo – 3 Yohaana").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yo — 3 Yohaana").osis(), "1John.1-3John.1");
	});
});
