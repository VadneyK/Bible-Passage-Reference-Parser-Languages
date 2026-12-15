import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/aeu.js";

describe("Localized book Gen (aeu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (aeu)", () => {
		assert.equal(p.parse("Genesis 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (aeu)", () => {
		const samples = [
			"Genesis 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (aeu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (aeu)", () => {
		assert.equal(p.parse("Phaodaiq 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Phd 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (aeu)", () => {
		const samples = [
			"Phaodaiq 1:1",
			"Phd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (aeu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (aeu)", () => {
		assert.equal(p.parse("Tsiqeeq 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (aeu)", () => {
		const samples = [
			"Tsiqeeq 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (aeu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (aeu)", () => {
		assert.equal(p.parse("Maqthaiq 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mth 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (aeu)", () => {
		const samples = [
			"Maqthaiq 1:1",
			"Mth 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (aeu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (aeu)", () => {
		assert.equal(p.parse("Maqkul 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mk 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (aeu)", () => {
		const samples = [
			"Maqkul 1:1",
			"Mk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (aeu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (aeu)", () => {
		assert.equal(p.parse("Lulkavq 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (aeu)", () => {
		const samples = [
			"Lulkavq 1:1",
			"Lk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (aeu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (aeu)", () => {
		assert.equal(p.parse("1 Yaolhaq 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yh 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yaolhaq 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yh 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (aeu)", () => {
		const samples = [
			"1 Yaolhaq 1:1",
			"1 Yh 1:1",
			"1. Yaolhaq 1:1",
			"1. Yh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (aeu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (aeu)", () => {
		assert.equal(p.parse("2 Yaolhaq 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yaolhaq 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yh 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (aeu)", () => {
		const samples = [
			"2 Yaolhaq 1:1",
			"2 Yh 1:1",
			"2. Yaolhaq 1:1",
			"2. Yh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (aeu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (aeu)", () => {
		assert.equal(p.parse("3 Yaolhaq 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yh 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yaolhaq 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yh 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (aeu)", () => {
		const samples = [
			"3 Yaolhaq 1:1",
			"3 Yh 1:1",
			"3. Yaolhaq 1:1",
			"3. Yh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (aeu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (aeu)", () => {
		assert.equal(p.parse("Yaolhaq 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yh 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (aeu)", () => {
		const samples = [
			"Yaolhaq 1:1",
			"Yh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (aeu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (aeu)", () => {
		assert.equal(p.parse("Gaqkhoel 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Gkh 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (aeu)", () => {
		const samples = [
			"Gaqkhoel 1:1",
			"Gkh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (aeu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (aeu)", () => {
		assert.equal(p.parse("Lolmav 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Lm 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (aeu)", () => {
		const samples = [
			"Lolmav 1:1",
			"Lm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (aeu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (aeu)", () => {
		assert.equal(p.parse("1 Gaolliqthu 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Glth 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Gaolliqthu 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Glth 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (aeu)", () => {
		const samples = [
			"1 Gaolliqthu 1:1",
			"1 Glth 1:1",
			"1. Gaolliqthu 1:1",
			"1. Glth 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (aeu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (aeu)", () => {
		assert.equal(p.parse("2 Gaolliqthu 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Glth 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Gaolliqthu 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Glth 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (aeu)", () => {
		const samples = [
			"2 Gaolliqthu 1:1",
			"2 Glth 1:1",
			"2. Gaolliqthu 1:1",
			"2. Glth 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (aeu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (aeu)", () => {
		assert.equal(p.parse("Gaollaolsail 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Gls 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (aeu)", () => {
		const samples = [
			"Gaollaolsail 1:1",
			"Gls 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (aeu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (aeu)", () => {
		assert.equal(p.parse("Gaqlaqtil 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Glt 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (aeu)", () => {
		const samples = [
			"Gaqlaqtil 1:1",
			"Glt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (aeu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (aeu)", () => {
		assert.equal(p.parse("Eilpheilsu 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Eiphs 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (aeu)", () => {
		const samples = [
			"Eilpheilsu 1:1",
			"Eiphs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (aeu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (aeu)", () => {
		assert.equal(p.parse("Pillilpiv 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Plp 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (aeu)", () => {
		const samples = [
			"Pillilpiv 1:1",
			"Plp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (aeu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (aeu)", () => {
		assert.equal(p.parse("1 Theilsaqlolni 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Thsln 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Theilsaqlolni 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Thsln 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (aeu)", () => {
		const samples = [
			"1 Theilsaqlolni 1:1",
			"1 Thsln 1:1",
			"1. Theilsaqlolni 1:1",
			"1. Thsln 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (aeu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (aeu)", () => {
		assert.equal(p.parse("2 Theilsaqlolni 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Thsln 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Theilsaqlolni 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Thsln 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (aeu)", () => {
		const samples = [
			"2 Theilsaqlolni 1:1",
			"2 Thsln 1:1",
			"2. Theilsaqlolni 1:1",
			"2. Thsln 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (aeu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (aeu)", () => {
		assert.equal(p.parse("1 Tilmolseiq 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tms 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tilmolseiq 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tms 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (aeu)", () => {
		const samples = [
			"1 Tilmolseiq 1:1",
			"1 Tms 1:1",
			"1. Tilmolseiq 1:1",
			"1. Tms 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (aeu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (aeu)", () => {
		assert.equal(p.parse("2 Tilmolseiq 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tms 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tilmolseiq 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tms 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (aeu)", () => {
		const samples = [
			"2 Tilmolseiq 1:1",
			"2 Tms 1:1",
			"2. Tilmolseiq 1:1",
			"2. Tms 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (aeu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (aeu)", () => {
		assert.equal(p.parse("Tiltuv 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tt 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (aeu)", () => {
		const samples = [
			"Tiltuv 1:1",
			"Tt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (aeu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (aeu)", () => {
		assert.equal(p.parse("Philleilmoq 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Plm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (aeu)", () => {
		const samples = [
			"Philleilmoq 1:1",
			"Plm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (aeu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (aeu)", () => {
		assert.equal(p.parse("Heiqbhail 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hbh 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (aeu)", () => {
		const samples = [
			"Heiqbhail 1:1",
			"Hbh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (aeu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (aeu)", () => {
		assert.equal(p.parse("Yaqkov 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yk 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (aeu)", () => {
		const samples = [
			"Yaqkov 1:1",
			"Yk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (aeu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (aeu)", () => {
		assert.equal(p.parse("1 Bheiqtuvluv 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Bhtl 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Bheiqtuvluv 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Bhtl 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (aeu)", () => {
		const samples = [
			"1 Bheiqtuvluv 1:1",
			"1 Bhtl 1:1",
			"1. Bheiqtuvluv 1:1",
			"1. Bhtl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (aeu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (aeu)", () => {
		assert.equal(p.parse("2 Bheiqtuvluv 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Bhtl 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Bheiqtuvluv 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Bhtl 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (aeu)", () => {
		const samples = [
			"2 Bheiqtuvluv 1:1",
			"2 Bhtl 1:1",
			"2. Bheiqtuvluv 1:1",
			"2. Bhtl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (aeu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (aeu)", () => {
		assert.equal(p.parse("Yuldav 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yd 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (aeu)", () => {
		const samples = [
			"Yuldav 1:1",
			"Yd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (aeu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (aeu)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yaolhaq - 3 Yaolhaq").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yaolhaq – 3 Yaolhaq").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yaolhaq — 3 Yaolhaq").osis(), "1John.1-3John.1");
	});
});
