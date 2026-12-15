import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/bsc.js";

describe("Localized book Gen (bsc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (bsc)", () => {
		assert.equal(p.parse("Añanar 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Añr 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (bsc)", () => {
		const samples = [
			"Añanar 1:1",
			"Añr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (bsc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (bsc)", () => {
		assert.equal(p.parse("Andoɗakel 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Adk 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (bsc)", () => {
		const samples = [
			"Andoɗakel 1:1",
			"Adk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (bsc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (bsc)", () => {
		assert.equal(p.parse("Maco 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mac 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (bsc)", () => {
		const samples = [
			"Maco 1:1",
			"Mac 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (bsc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (bsc)", () => {
		assert.equal(p.parse("Marëk 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mrk 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (bsc)", () => {
		const samples = [
			"Marëk 1:1",
			"Mrk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (bsc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (bsc)", () => {
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (bsc)", () => {
		const samples = [
			"Luk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (bsc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (bsc)", () => {
		assert.equal(p.parse("1Ŝa 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Ŝaŋ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Ŝaŋ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (bsc)", () => {
		const samples = [
			"1Ŝa 1:1",
			"1 Ŝaŋ 1:1",
			"1. Ŝaŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (bsc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (bsc)", () => {
		assert.equal(p.parse("2Ŝa 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Ŝaŋ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Ŝaŋ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (bsc)", () => {
		const samples = [
			"2Ŝa 1:1",
			"2 Ŝaŋ 1:1",
			"2. Ŝaŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (bsc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (bsc)", () => {
		assert.equal(p.parse("3 Ŝaŋ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Ŝa 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (bsc)", () => {
		const samples = [
			"3 Ŝaŋ 1:1",
			"3Ŝa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (bsc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (bsc)", () => {
		assert.equal(p.parse("Ŝaŋ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (bsc)", () => {
		const samples = [
			"Ŝaŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (bsc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (bsc)", () => {
		assert.equal(p.parse("Ɓandixa 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Ɓan 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (bsc)", () => {
		const samples = [
			"Ɓandixa 1:1",
			"Ɓan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (bsc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (bsc)", () => {
		assert.equal(p.parse("Ɓërom 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Ɓrm 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (bsc)", () => {
		const samples = [
			"Ɓërom 1:1",
			"Ɓrm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (bsc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (bsc)", () => {
		assert.equal(p.parse("1 Ɓëkoreŋët 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Ɓëkoreŋët 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Ɓk 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (bsc)", () => {
		const samples = [
			"1 Ɓëkoreŋët 1:1",
			"1. Ɓëkoreŋët 1:1",
			"1Ɓk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (bsc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (bsc)", () => {
		assert.equal(p.parse("2 Ɓëkoreŋët 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Ɓëkoreŋët 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Ɓk 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (bsc)", () => {
		const samples = [
			"2 Ɓëkoreŋët 1:1",
			"2. Ɓëkoreŋët 1:1",
			"2Ɓk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (bsc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (bsc)", () => {
		assert.equal(p.parse("Ɓëkolos 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Ɓks 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (bsc)", () => {
		const samples = [
			"Ɓëkolos 1:1",
			"Ɓks 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (bsc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (bsc)", () => {
		assert.equal(p.parse("Ɓëgalat 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Ɓgt 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (bsc)", () => {
		const samples = [
			"Ɓëgalat 1:1",
			"Ɓgt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (bsc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (bsc)", () => {
		assert.equal(p.parse("Ɓëhefes 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ɓfs 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (bsc)", () => {
		const samples = [
			"Ɓëhefes 1:1",
			"Ɓfs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (bsc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (bsc)", () => {
		assert.equal(p.parse("Ɓëfilip 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Ɓfp 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (bsc)", () => {
		const samples = [
			"Ɓëfilip 1:1",
			"Ɓfp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (bsc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (bsc)", () => {
		assert.equal(p.parse("1 Ɓëtesalonik 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Ɓëtesalonik 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Ɓt 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (bsc)", () => {
		const samples = [
			"1 Ɓëtesalonik 1:1",
			"1. Ɓëtesalonik 1:1",
			"1Ɓt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (bsc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (bsc)", () => {
		assert.equal(p.parse("2 Ɓëtesalonik 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Ɓëtesalonik 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Ɓt 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (bsc)", () => {
		const samples = [
			"2 Ɓëtesalonik 1:1",
			"2. Ɓëtesalonik 1:1",
			"2Ɓt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (bsc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (bsc)", () => {
		assert.equal(p.parse("1 Timote 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timote 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tm 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (bsc)", () => {
		const samples = [
			"1 Timote 1:1",
			"1. Timote 1:1",
			"1Tm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (bsc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (bsc)", () => {
		assert.equal(p.parse("2 Timote 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timote 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tm 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (bsc)", () => {
		const samples = [
			"2 Timote 1:1",
			"2. Timote 1:1",
			"2Tm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (bsc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (bsc)", () => {
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (bsc)", () => {
		const samples = [
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (bsc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (bsc)", () => {
		assert.equal(p.parse("Filemoŋ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Flm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (bsc)", () => {
		const samples = [
			"Filemoŋ 1:1",
			"Flm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (bsc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (bsc)", () => {
		assert.equal(p.parse("Ɓëŝëwif 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ɓŝf 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (bsc)", () => {
		const samples = [
			"Ɓëŝëwif 1:1",
			"Ɓŝf 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (bsc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (bsc)", () => {
		assert.equal(p.parse("Ŝak 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (bsc)", () => {
		const samples = [
			"Ŝak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (bsc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (bsc)", () => {
		assert.equal(p.parse("1 Piyer 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Piyer 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Py 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (bsc)", () => {
		const samples = [
			"1 Piyer 1:1",
			"1. Piyer 1:1",
			"1Py 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (bsc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (bsc)", () => {
		assert.equal(p.parse("2 Piyer 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Piyer 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Py 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (bsc)", () => {
		const samples = [
			"2 Piyer 1:1",
			"2. Piyer 1:1",
			"2Py 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (bsc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (bsc)", () => {
		assert.equal(p.parse("Yud 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (bsc)", () => {
		const samples = [
			"Yud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (bsc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (bsc)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Ŝa - 3 Ŝaŋ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Ŝa – 3 Ŝaŋ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Ŝa — 3 Ŝaŋ").osis(), "1John.1-3John.1");
	});
});
