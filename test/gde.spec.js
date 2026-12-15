import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/gde.js";

describe("Localized book Rev (gde)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (gde)", () => {
		assert.equal(p.parse("Səniinə 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (gde)", () => {
		const samples = [
			"Səniinə 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (gde)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (gde)", () => {
		assert.equal(p.parse("Ruuta 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Ruu 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (gde)", () => {
		const samples = [
			"Ruuta 1:1",
			"Ruu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (gde)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (gde)", () => {
		assert.equal(p.parse("Mat. 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mata 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (gde)", () => {
		const samples = [
			"Mat. 1:1",
			"Mata 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (gde)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (gde)", () => {
		assert.equal(p.parse("Marəkusə 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mar. 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (gde)", () => {
		const samples = [
			"Marəkusə 1:1",
			"Mar. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (gde)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (gde)", () => {
		assert.equal(p.parse("Luka 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (gde)", () => {
		const samples = [
			"Luka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (gde)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (gde)", () => {
		assert.equal(p.parse("1 Yoohana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yooh. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yoohana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yooh. 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (gde)", () => {
		const samples = [
			"1 Yoohana 1:1",
			"1 Yooh. 1:1",
			"1. Yoohana 1:1",
			"1. Yooh. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (gde)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (gde)", () => {
		assert.equal(p.parse("2 Yoohana 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yooh. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yoohana 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yooh. 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (gde)", () => {
		const samples = [
			"2 Yoohana 1:1",
			"2 Yooh. 1:1",
			"2. Yoohana 1:1",
			"2. Yooh. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (gde)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (gde)", () => {
		assert.equal(p.parse("3 Yoohana 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yooh. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yoohana 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yooh. 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (gde)", () => {
		const samples = [
			"3 Yoohana 1:1",
			"3 Yooh. 1:1",
			"3. Yoohana 1:1",
			"3. Yooh. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (gde)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (gde)", () => {
		assert.equal(p.parse("Yoohana 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yooh. 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (gde)", () => {
		const samples = [
			"Yoohana 1:1",
			"Yooh. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (gde)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (gde)", () => {
		assert.equal(p.parse("Slənə 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (gde)", () => {
		const samples = [
			"Slənə 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (gde)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (gde)", () => {
		assert.equal(p.parse("Rooma 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (gde)", () => {
		const samples = [
			"Rooma 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (gde)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (gde)", () => {
		assert.equal(p.parse("1 Koorintiya 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Koor. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Koorintiya 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Koor. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (gde)", () => {
		const samples = [
			"1 Koorintiya 1:1",
			"1 Koor. 1:1",
			"1. Koorintiya 1:1",
			"1. Koor. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (gde)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (gde)", () => {
		assert.equal(p.parse("2 Koorintiya 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Koor. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Koorintiya 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Koor. 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (gde)", () => {
		const samples = [
			"2 Koorintiya 1:1",
			"2 Koor. 1:1",
			"2. Koorintiya 1:1",
			"2. Koor. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (gde)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (gde)", () => {
		assert.equal(p.parse("Kwalasiya 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kwal. 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (gde)", () => {
		const samples = [
			"Kwalasiya 1:1",
			"Kwal. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (gde)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (gde)", () => {
		assert.equal(p.parse("Galatiya 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal. 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (gde)", () => {
		const samples = [
			"Galatiya 1:1",
			"Gal. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (gde)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (gde)", () => {
		assert.equal(p.parse("Afisa 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Af. 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (gde)", () => {
		const samples = [
			"Afisa 1:1",
			"Af. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (gde)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (gde)", () => {
		assert.equal(p.parse("Filipi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fil. 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (gde)", () => {
		const samples = [
			"Filipi 1:1",
			"Fil. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (gde)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (gde)", () => {
		assert.equal(p.parse("1 Teesaloonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tees. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Teesaloonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tees. 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (gde)", () => {
		const samples = [
			"1 Teesaloonika 1:1",
			"1 Tees. 1:1",
			"1. Teesaloonika 1:1",
			"1. Tees. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (gde)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (gde)", () => {
		assert.equal(p.parse("2 Teesaloonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tees. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Teesaloonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tees. 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (gde)", () => {
		const samples = [
			"2 Teesaloonika 1:1",
			"2 Tees. 1:1",
			"2. Teesaloonika 1:1",
			"2. Tees. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (gde)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (gde)", () => {
		assert.equal(p.parse("1 Timooti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timooti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim. 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (gde)", () => {
		const samples = [
			"1 Timooti 1:1",
			"1 Tim. 1:1",
			"1. Timooti 1:1",
			"1. Tim. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (gde)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (gde)", () => {
		assert.equal(p.parse("2 Timooti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timooti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim. 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (gde)", () => {
		const samples = [
			"2 Timooti 1:1",
			"2 Tim. 1:1",
			"2. Timooti 1:1",
			"2. Tim. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (gde)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (gde)", () => {
		assert.equal(p.parse("Titusə 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit. 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (gde)", () => {
		const samples = [
			"Titusə 1:1",
			"Tit. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (gde)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (gde)", () => {
		assert.equal(p.parse("Filimanə 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filim. 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (gde)", () => {
		const samples = [
			"Filimanə 1:1",
			"Filim. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (gde)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (gde)", () => {
		assert.equal(p.parse("Ibəraaniya 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ibər. 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (gde)", () => {
		const samples = [
			"Ibəraaniya 1:1",
			"Ibər. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (gde)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (gde)", () => {
		assert.equal(p.parse("Yakubu 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yak. 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (gde)", () => {
		const samples = [
			"Yakubu 1:1",
			"Yak. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (gde)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (gde)", () => {
		assert.equal(p.parse("1 Piita 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Piita 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (gde)", () => {
		const samples = [
			"1 Piita 1:1",
			"1. Piita 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (gde)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (gde)", () => {
		assert.equal(p.parse("2 Piita 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Piita 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (gde)", () => {
		const samples = [
			"2 Piita 1:1",
			"2. Piita 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (gde)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (gde)", () => {
		assert.equal(p.parse("Yahuda 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yahu. 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (gde)", () => {
		const samples = [
			"Yahuda 1:1",
			"Yahu. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (gde)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (gde)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yoohana - 3 Yoohana").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yoohana – 3 Yoohana").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yoohana — 3 Yoohana").osis(), "1John.1-3John.1");
	});
});
