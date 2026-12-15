import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/ife.js";

describe("Localized book Rev (ife)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (ife)", () => {
		assert.equal(p.parse("Ànyàŋà 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Àny 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (ife)", () => {
		const samples = [
			"Ànyàŋà 1:1",
			"Àny 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (ife)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (ife)", () => {
		assert.equal(p.parse("Màtéwò 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Màt 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (ife)", () => {
		const samples = [
			"Màtéwò 1:1",
			"Màt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (ife)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (ife)", () => {
		assert.equal(p.parse("Mákò 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mák 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (ife)", () => {
		const samples = [
			"Mákò 1:1",
			"Mák 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (ife)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (ife)", () => {
		assert.equal(p.parse("Lúkà 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lúk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (ife)", () => {
		const samples = [
			"Lúkà 1:1",
			"Lúk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (ife)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (ife)", () => {
		assert.equal(p.parse("1Yò 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yòhánà 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yòhánà 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (ife)", () => {
		const samples = [
			"1Yò 1:1",
			"1 Yòhánà 1:1",
			"1. Yòhánà 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (ife)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (ife)", () => {
		assert.equal(p.parse("2Yò 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yòhánà 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yòhánà 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (ife)", () => {
		const samples = [
			"2Yò 1:1",
			"2 Yòhánà 1:1",
			"2. Yòhánà 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (ife)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (ife)", () => {
		assert.equal(p.parse("3 Yòhánà 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Yò 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (ife)", () => {
		const samples = [
			"3 Yòhánà 1:1",
			"3Yò 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (ife)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (ife)", () => {
		assert.equal(p.parse("Yòhánà 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yòh 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (ife)", () => {
		const samples = [
			"Yòhánà 1:1",
			"Yòh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (ife)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (ife)", () => {
		assert.equal(p.parse("Itsɛ́ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Its 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (ife)", () => {
		const samples = [
			"Itsɛ́ 1:1",
			"Its 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (ife)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (ife)", () => {
		assert.equal(p.parse("Rómà ŋa 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Róm 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (ife)", () => {
		const samples = [
			"Rómà ŋa 1:1",
			"Róm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (ife)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (ife)", () => {
		assert.equal(p.parse("1 Kòríntì ŋa 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kòríntì ŋa 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Kò 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (ife)", () => {
		const samples = [
			"1 Kòríntì ŋa 1:1",
			"1. Kòríntì ŋa 1:1",
			"1Kò 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (ife)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (ife)", () => {
		assert.equal(p.parse("2 Kòríntì ŋa 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kòríntì ŋa 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Kò 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (ife)", () => {
		const samples = [
			"2 Kòríntì ŋa 1:1",
			"2. Kòríntì ŋa 1:1",
			"2Kò 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (ife)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (ife)", () => {
		assert.equal(p.parse("Kòlósì ŋa 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kòl 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (ife)", () => {
		const samples = [
			"Kòlósì ŋa 1:1",
			"Kòl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (ife)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (ife)", () => {
		assert.equal(p.parse("Gàlátì ŋa 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gàl 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (ife)", () => {
		const samples = [
			"Gàlátì ŋa 1:1",
			"Gàl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (ife)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (ife)", () => {
		assert.equal(p.parse("Èfɛ́sì ŋa 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Èfɛ́ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (ife)", () => {
		const samples = [
			"Èfɛ́sì ŋa 1:1",
			"Èfɛ́ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (ife)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (ife)", () => {
		assert.equal(p.parse("Fìlíkpò ŋa 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fìl 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (ife)", () => {
		const samples = [
			"Fìlíkpò ŋa 1:1",
			"Fìl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (ife)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (ife)", () => {
		assert.equal(p.parse("1 Tɛ̀sàlòníkì ŋa 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tɛ̀sàlòníkì ŋa 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Tɛ̀ 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (ife)", () => {
		const samples = [
			"1 Tɛ̀sàlòníkì ŋa 1:1",
			"1. Tɛ̀sàlòníkì ŋa 1:1",
			"1Tɛ̀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (ife)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (ife)", () => {
		assert.equal(p.parse("2 Tɛ̀sàlòníkì ŋa 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tɛ̀sàlòníkì ŋa 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Tɛ̀ 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (ife)", () => {
		const samples = [
			"2 Tɛ̀sàlòníkì ŋa 1:1",
			"2. Tɛ̀sàlòníkì ŋa 1:1",
			"2Tɛ̀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (ife)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (ife)", () => {
		assert.equal(p.parse("1 Tìmɔ̀té 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tìmɔ̀té 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tì 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (ife)", () => {
		const samples = [
			"1 Tìmɔ̀té 1:1",
			"1. Tìmɔ̀té 1:1",
			"1Tì 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (ife)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (ife)", () => {
		assert.equal(p.parse("2 Tìmɔ̀té 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tìmɔ̀té 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tì 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (ife)", () => {
		const samples = [
			"2 Tìmɔ̀té 1:1",
			"2. Tìmɔ̀té 1:1",
			"2Tì 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (ife)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (ife)", () => {
		assert.equal(p.parse("Títò 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tít 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (ife)", () => {
		const samples = [
			"Títò 1:1",
			"Tít 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (ife)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (ife)", () => {
		assert.equal(p.parse("Fìlèmɔ́nì 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Flm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (ife)", () => {
		const samples = [
			"Fìlèmɔ́nì 1:1",
			"Flm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (ife)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (ife)", () => {
		assert.equal(p.parse("Hèbérù ŋa 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hèb 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (ife)", () => {
		const samples = [
			"Hèbérù ŋa 1:1",
			"Hèb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (ife)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (ife)", () => {
		assert.equal(p.parse("Yàkúbù 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yàk 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (ife)", () => {
		const samples = [
			"Yàkúbù 1:1",
			"Yàk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (ife)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (ife)", () => {
		assert.equal(p.parse("1 Òkúta 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Òkúta 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Òk 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (ife)", () => {
		const samples = [
			"1 Òkúta 1:1",
			"1. Òkúta 1:1",
			"1Òk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (ife)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (ife)", () => {
		assert.equal(p.parse("2 Òkúta 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Òkúta 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Òk 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (ife)", () => {
		const samples = [
			"2 Òkúta 1:1",
			"2. Òkúta 1:1",
			"2Òk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (ife)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (ife)", () => {
		assert.equal(p.parse("Yúɖà 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yúɖ 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (ife)", () => {
		const samples = [
			"Yúɖà 1:1",
			"Yúɖ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (ife)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (ife)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yò - 3 Yòhánà").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yò – 3 Yòhánà").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yò — 3 Yòhánà").osis(), "1John.1-3John.1");
	});
});
