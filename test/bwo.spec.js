import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/bwo.js";

describe("Localized book Rev (bwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (bwo)", () => {
		assert.equal(p.parse("Yohans Bek'o 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Bek'. 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (bwo)", () => {
		const samples = [
			"Yohans Bek'o 1:1",
			"Bek'. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (bwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (bwo)", () => {
		assert.equal(p.parse("Matiwos Dooshishiyo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat. 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (bwo)", () => {
		const samples = [
			"Matiwos Dooshishiyo 1:1",
			"Mat. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (bwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (bwo)", () => {
		assert.equal(p.parse("Mark'os Dooshishiyo 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mar. 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (bwo)", () => {
		const samples = [
			"Mark'os Dooshishiyo 1:1",
			"Mar. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (bwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (bwo)", () => {
		assert.equal(p.parse("Luk'as Dooshishiyo 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk'. 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (bwo)", () => {
		const samples = [
			"Luk'as Dooshishiyo 1:1",
			"Luk'. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (bwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (bwo)", () => {
		assert.equal(p.parse("Yohans Dooshishiyo 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yoh. 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (bwo)", () => {
		const samples = [
			"Yohans Dooshishiyo 1:1",
			"Yoh. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (bwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (bwo)", () => {
		assert.equal(p.parse("1 Yohans 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yoh. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yohans 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yoh. 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (bwo)", () => {
		const samples = [
			"1 Yohans 1:1",
			"1 Yoh. 1:1",
			"1. Yohans 1:1",
			"1. Yoh. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (bwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (bwo)", () => {
		assert.equal(p.parse("2 Yohans 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yoh. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yohans 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yoh. 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (bwo)", () => {
		const samples = [
			"2 Yohans 1:1",
			"2 Yoh. 1:1",
			"2. Yohans 1:1",
			"2. Yoh. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (bwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (bwo)", () => {
		assert.equal(p.parse("3 Yohans 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yoh. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yohans 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yoh. 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (bwo)", () => {
		const samples = [
			"3 Yohans 1:1",
			"3 Yoh. 1:1",
			"3. Yohans 1:1",
			"3. Yoh. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (bwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (bwo)", () => {
		assert.equal(p.parse("Woshetswotsi 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Wosh. 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (bwo)", () => {
		const samples = [
			"Woshetswotsi 1:1",
			"Wosh. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (bwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (bwo)", () => {
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (bwo)", () => {
		const samples = [
			"Rom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (bwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (bwo)", () => {
		assert.equal(p.parse("1 K'orontos 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 K'or. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. K'orontos 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. K'or. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (bwo)", () => {
		const samples = [
			"1 K'orontos 1:1",
			"1 K'or. 1:1",
			"1. K'orontos 1:1",
			"1. K'or. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (bwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (bwo)", () => {
		assert.equal(p.parse("2 K'orontos 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 K'or. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. K'orontos 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. K'or. 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (bwo)", () => {
		const samples = [
			"2 K'orontos 1:1",
			"2 K'or. 1:1",
			"2. K'orontos 1:1",
			"2. K'or. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (bwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (bwo)", () => {
		assert.equal(p.parse("K'olasiyas 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("K'ol. 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (bwo)", () => {
		const samples = [
			"K'olasiyas 1:1",
			"K'ol. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (bwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (bwo)", () => {
		assert.equal(p.parse("Gelati 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gel. 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (bwo)", () => {
		const samples = [
			"Gelati 1:1",
			"Gel. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (bwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (bwo)", () => {
		assert.equal(p.parse("Efeson 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efe. 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (bwo)", () => {
		const samples = [
			"Efeson 1:1",
			"Efe. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (bwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (bwo)", () => {
		assert.equal(p.parse("Filp'siyos 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filp. 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (bwo)", () => {
		const samples = [
			"Filp'siyos 1:1",
			"Filp. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (bwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (bwo)", () => {
		assert.equal(p.parse("1 Teselonk'e 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tes. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Teselonk'e 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tes. 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (bwo)", () => {
		const samples = [
			"1 Teselonk'e 1:1",
			"1 Tes. 1:1",
			"1. Teselonk'e 1:1",
			"1. Tes. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (bwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (bwo)", () => {
		assert.equal(p.parse("2 Teselonk'e 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tes. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Teselonk'e 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tes. 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (bwo)", () => {
		const samples = [
			"2 Teselonk'e 1:1",
			"2 Tes. 1:1",
			"2. Teselonk'e 1:1",
			"2. Tes. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (bwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (bwo)", () => {
		assert.equal(p.parse("1 T'imotiwos 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 T'im. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. T'imotiwos 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. T'im. 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (bwo)", () => {
		const samples = [
			"1 T'imotiwos 1:1",
			"1 T'im. 1:1",
			"1. T'imotiwos 1:1",
			"1. T'im. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (bwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (bwo)", () => {
		assert.equal(p.parse("2 T'imotiwos 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 T'im. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. T'imotiwos 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. T'im. 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (bwo)", () => {
		const samples = [
			"2 T'imotiwos 1:1",
			"2 T'im. 1:1",
			"2. T'imotiwos 1:1",
			"2. T'im. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (bwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (bwo)", () => {
		assert.equal(p.parse("Tito 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (bwo)", () => {
		const samples = [
			"Tito 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (bwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (bwo)", () => {
		assert.equal(p.parse("Filimon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Film. 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (bwo)", () => {
		const samples = [
			"Filimon 1:1",
			"Film. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (bwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (bwo)", () => {
		assert.equal(p.parse("Ibrawiyots 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ibr. 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (bwo)", () => {
		const samples = [
			"Ibrawiyots 1:1",
			"Ibr. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (bwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (bwo)", () => {
		assert.equal(p.parse("Yak'ob 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yak'. 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (bwo)", () => {
		const samples = [
			"Yak'ob 1:1",
			"Yak'. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (bwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (bwo)", () => {
		assert.equal(p.parse("1 P'et'ros 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 P'et'. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. P'et'ros 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. P'et'. 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (bwo)", () => {
		const samples = [
			"1 P'et'ros 1:1",
			"1 P'et'. 1:1",
			"1. P'et'ros 1:1",
			"1. P'et'. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (bwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (bwo)", () => {
		assert.equal(p.parse("2 P'et'ros 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 P'et'. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. P'et'ros 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. P'et'. 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (bwo)", () => {
		const samples = [
			"2 P'et'ros 1:1",
			"2 P'et'. 1:1",
			"2. P'et'ros 1:1",
			"2. P'et'. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (bwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (bwo)", () => {
		assert.equal(p.parse("Yhu. 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yhud 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (bwo)", () => {
		const samples = [
			"Yhu. 1:1",
			"Yhud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (bwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (bwo)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yohans - 3 Yohans").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yohans – 3 Yohans").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yohans — 3 Yohans").osis(), "1John.1-3John.1");
	});
});
