import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/agq.js";

describe("Localized book Rev (agq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (agq)", () => {
		assert.equal(p.parse("Edêe Fughu 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Edê 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (agq)", () => {
		const samples = [
			"Edêe Fughu 1:1",
			"Edê 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (agq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (agq)", () => {
		assert.equal(p.parse("Matìo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (agq)", () => {
		const samples = [
			"Matìo 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (agq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (agq)", () => {
		assert.equal(p.parse("Mâk 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (agq)", () => {
		const samples = [
			"Mâk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (agq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (agq)", () => {
		assert.equal(p.parse("Lûk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (agq)", () => {
		const samples = [
			"Lûk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (agq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (agq)", () => {
		assert.equal(p.parse("1Dz 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Dzɔ̌n 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Dzɔ̌n 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (agq)", () => {
		const samples = [
			"1Dz 1:1",
			"1 Dzɔ̌n 1:1",
			"1. Dzɔ̌n 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (agq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (agq)", () => {
		assert.equal(p.parse("2Dz 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Dzɔ̌n 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Dzɔ̌n 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (agq)", () => {
		const samples = [
			"2Dz 1:1",
			"2 Dzɔ̌n 1:1",
			"2. Dzɔ̌n 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (agq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (agq)", () => {
		assert.equal(p.parse("3 Dzɔ̌n 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Dz 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (agq)", () => {
		const samples = [
			"3 Dzɔ̌n 1:1",
			"3Dz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (agq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (agq)", () => {
		assert.equal(p.parse("Dzɔ̌n 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Dzn 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (agq)", () => {
		const samples = [
			"Dzɔ̌n 1:1",
			"Dzn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (agq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (agq)", () => {
		assert.equal(p.parse("Kə̀fwàʼ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Kfw 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (agq)", () => {
		const samples = [
			"Kə̀fwàʼ 1:1",
			"Kfw 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (agq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (agq)", () => {
		assert.equal(p.parse("Lumà 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Lum 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (agq)", () => {
		const samples = [
			"Lumà 1:1",
			"Lum 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (agq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (agq)", () => {
		assert.equal(p.parse("1 Kòlentìan 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kòlentìan 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Kò 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (agq)", () => {
		const samples = [
			"1 Kòlentìan 1:1",
			"1. Kòlentìan 1:1",
			"1Kò 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (agq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (agq)", () => {
		assert.equal(p.parse("2 Kòlentìan 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kòlentìan 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Kò 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (agq)", () => {
		const samples = [
			"2 Kòlentìan 1:1",
			"2. Kòlentìan 1:1",
			"2Kò 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (agq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (agq)", () => {
		assert.equal(p.parse("Kòloshìan 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kòl 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (agq)", () => {
		const samples = [
			"Kòloshìan 1:1",
			"Kòl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (agq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (agq)", () => {
		assert.equal(p.parse("Gàlashìan 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gàl 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (agq)", () => {
		const samples = [
			"Gàlashìan 1:1",
			"Gàl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (agq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (agq)", () => {
		assert.equal(p.parse("Efɛsùs 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efs 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (agq)", () => {
		const samples = [
			"Efɛsùs 1:1",
			"Efs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (agq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (agq)", () => {
		assert.equal(p.parse("Fèlepìan 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fèl 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (agq)", () => {
		const samples = [
			"Fèlepìan 1:1",
			"Fèl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (agq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (agq)", () => {
		assert.equal(p.parse("1 Tɛ̀sàlonìan 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tɛ̀sàlonìan 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Tɛ̀ 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (agq)", () => {
		const samples = [
			"1 Tɛ̀sàlonìan 1:1",
			"1. Tɛ̀sàlonìan 1:1",
			"1Tɛ̀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (agq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (agq)", () => {
		assert.equal(p.parse("2 Tɛ̀sàlonìan 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tɛ̀sàlonìan 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Tɛ̀ 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (agq)", () => {
		const samples = [
			"2 Tɛ̀sàlonìan 1:1",
			"2. Tɛ̀sàlonìan 1:1",
			"2Tɛ̀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (agq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (agq)", () => {
		assert.equal(p.parse("1 Timotì 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timotì 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Ti 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (agq)", () => {
		const samples = [
			"1 Timotì 1:1",
			"1. Timotì 1:1",
			"1Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (agq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (agq)", () => {
		assert.equal(p.parse("2 Timotì 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timotì 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Ti 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (agq)", () => {
		const samples = [
			"2 Timotì 1:1",
			"2. Timotì 1:1",
			"2Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (agq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (agq)", () => {
		assert.equal(p.parse("Taetùs 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tae 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (agq)", () => {
		const samples = [
			"Taetùs 1:1",
			"Tae 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (agq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (agq)", () => {
		assert.equal(p.parse("Filemùn 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Fil 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (agq)", () => {
		const samples = [
			"Filemùn 1:1",
			"Fil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (agq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (agq)", () => {
		assert.equal(p.parse("Hibùlù 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hib 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (agq)", () => {
		const samples = [
			"Hibùlù 1:1",
			"Hib 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (agq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (agq)", () => {
		assert.equal(p.parse("Dzɛ̂ms 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Dzm 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (agq)", () => {
		const samples = [
			"Dzɛ̂ms 1:1",
			"Dzm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (agq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (agq)", () => {
		assert.equal(p.parse("1 Pità 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pità 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pi 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (agq)", () => {
		const samples = [
			"1 Pità 1:1",
			"1. Pità 1:1",
			"1Pi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (agq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (agq)", () => {
		assert.equal(p.parse("2 Pità 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pità 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pi 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (agq)", () => {
		const samples = [
			"2 Pità 1:1",
			"2. Pità 1:1",
			"2Pi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (agq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (agq)", () => {
		assert.equal(p.parse("Dzûd 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Dzd 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (agq)", () => {
		const samples = [
			"Dzûd 1:1",
			"Dzd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (agq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (agq)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Dz - 3 Dzɔ̌n").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Dz – 3 Dzɔ̌n").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Dz — 3 Dzɔ̌n").osis(), "1John.1-3John.1");
	});
});
