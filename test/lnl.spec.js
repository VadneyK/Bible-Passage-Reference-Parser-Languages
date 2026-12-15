import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/lnl.js";

describe("Localized book Rev (lnl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (lnl)", () => {
		assert.equal(p.parse("Apökälîbïchi 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Apk 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (lnl)", () => {
		const samples = [
			"Apökälîbïchi 1:1",
			"Apk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (lnl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (lnl)", () => {
		assert.equal(p.parse("Matiyə̈ 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (lnl)", () => {
		const samples = [
			"Matiyə̈ 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (lnl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (lnl)", () => {
		assert.equal(p.parse("Mâreke 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mar 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (lnl)", () => {
		const samples = [
			"Mâreke 1:1",
			"Mar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (lnl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (lnl)", () => {
		assert.equal(p.parse("Lûke 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (lnl)", () => {
		const samples = [
			"Lûke 1:1",
			"Luk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (lnl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (lnl)", () => {
		assert.equal(p.parse("Vötaâ Jâan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Jan 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (lnl)", () => {
		const samples = [
			"Vötaâ Jâan 1:1",
			"3 Jan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (lnl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (lnl)", () => {
		assert.equal(p.parse("1 Jâan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Jan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jâan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Dokʉ̈ Jâan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Dokʉ̈ Jan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Dokʉ̈. Jâan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Dokʉ̈. Jan 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (lnl)", () => {
		const samples = [
			"1 Jâan 1:1",
			"1 Jan 1:1",
			"1. Jâan 1:1",
			"1. Jan 1:1",
			"Dokʉ̈ Jâan 1:1",
			"Dokʉ̈ Jan 1:1",
			"Dokʉ̈. Jâan 1:1",
			"Dokʉ̈. Jan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (lnl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (lnl)", () => {
		assert.equal(p.parse("2 Jâan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Jan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jâan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Bïchuû Jâan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Bïchuû Jan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Bïchuû. Jâan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Bïchuû. Jan 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (lnl)", () => {
		const samples = [
			"2 Jâan 1:1",
			"2 Jan 1:1",
			"2. Jâan 1:1",
			"2. Jan 1:1",
			"Bïchuû Jâan 1:1",
			"Bïchuû Jan 1:1",
			"Bïchuû. Jâan 1:1",
			"Bïchuû. Jan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (lnl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (lnl)", () => {
		assert.equal(p.parse("Jâan 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jan 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (lnl)", () => {
		const samples = [
			"Jâan 1:1",
			"Jan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (lnl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (lnl)", () => {
		assert.equal(p.parse("Abadjângele 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Abdj 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (lnl)", () => {
		const samples = [
			"Abadjângele 1:1",
			"Abdj 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (lnl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (lnl)", () => {
		assert.equal(p.parse("Rômo 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (lnl)", () => {
		const samples = [
			"Rômo 1:1",
			"Rom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (lnl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (lnl)", () => {
		assert.equal(p.parse("1 Körɛ̂nte 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Körɛ̂nte 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Dokʉ̈ Körɛ̂nte 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Dokʉ̈ Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Dokʉ̈. Körɛ̂nte 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Dokʉ̈. Kor 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (lnl)", () => {
		const samples = [
			"1 Körɛ̂nte 1:1",
			"1 Kor 1:1",
			"1. Körɛ̂nte 1:1",
			"1. Kor 1:1",
			"Dokʉ̈ Körɛ̂nte 1:1",
			"Dokʉ̈ Kor 1:1",
			"Dokʉ̈. Körɛ̂nte 1:1",
			"Dokʉ̈. Kor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (lnl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (lnl)", () => {
		assert.equal(p.parse("2 Körɛ̂nte 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Körɛ̂nte 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Bïchuû Körɛ̂nte 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Bïchuû Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Bïchuû. Körɛ̂nte 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Bïchuû. Kor 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (lnl)", () => {
		const samples = [
			"2 Körɛ̂nte 1:1",
			"2 Kor 1:1",
			"2. Körɛ̂nte 1:1",
			"2. Kor 1:1",
			"Bïchuû Körɛ̂nte 1:1",
			"Bïchuû Kor 1:1",
			"Bïchuû. Körɛ̂nte 1:1",
			"Bïchuû. Kor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (lnl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (lnl)", () => {
		assert.equal(p.parse("Kölôse 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (lnl)", () => {
		const samples = [
			"Kölôse 1:1",
			"Kol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (lnl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (lnl)", () => {
		assert.equal(p.parse("Gälâte 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (lnl)", () => {
		const samples = [
			"Gälâte 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (lnl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (lnl)", () => {
		assert.equal(p.parse("Ëfêze 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efe 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (lnl)", () => {
		const samples = [
			"Ëfêze 1:1",
			"Efe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (lnl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (lnl)", () => {
		assert.equal(p.parse("Fïlîpe 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Flp 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (lnl)", () => {
		const samples = [
			"Fïlîpe 1:1",
			"Flp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (lnl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (lnl)", () => {
		assert.equal(p.parse("1 Tësälönîke 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tësälönîke 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Dokʉ̈ Tësälönîke 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Dokʉ̈ Tes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Dokʉ̈. Tësälönîke 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Dokʉ̈. Tes 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (lnl)", () => {
		const samples = [
			"1 Tësälönîke 1:1",
			"1 Tes 1:1",
			"1. Tësälönîke 1:1",
			"1. Tes 1:1",
			"Dokʉ̈ Tësälönîke 1:1",
			"Dokʉ̈ Tes 1:1",
			"Dokʉ̈. Tësälönîke 1:1",
			"Dokʉ̈. Tes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (lnl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (lnl)", () => {
		assert.equal(p.parse("2 Tësälönîke 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tësälönîke 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Bïchuû Tësälönîke 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Bïchuû Tes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Bïchuû. Tësälönîke 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Bïchuû. Tes 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (lnl)", () => {
		const samples = [
			"2 Tësälönîke 1:1",
			"2 Tes 1:1",
			"2. Tësälönîke 1:1",
			"2. Tes 1:1",
			"Bïchuû Tësälönîke 1:1",
			"Bïchuû Tes 1:1",
			"Bïchuû. Tësälönîke 1:1",
			"Bïchuû. Tes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (lnl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (lnl)", () => {
		assert.equal(p.parse("1 Timotë 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timotë 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Dokʉ̈ Timotë 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Dokʉ̈ Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Dokʉ̈. Timotë 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Dokʉ̈. Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (lnl)", () => {
		const samples = [
			"1 Timotë 1:1",
			"1 Tim 1:1",
			"1. Timotë 1:1",
			"1. Tim 1:1",
			"Dokʉ̈ Timotë 1:1",
			"Dokʉ̈ Tim 1:1",
			"Dokʉ̈. Timotë 1:1",
			"Dokʉ̈. Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (lnl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (lnl)", () => {
		assert.equal(p.parse("2 Timotë 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timotë 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Bïchuû Timotë 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Bïchuû Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Bïchuû. Timotë 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Bïchuû. Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (lnl)", () => {
		const samples = [
			"2 Timotë 1:1",
			"2 Tim 1:1",
			"2. Timotë 1:1",
			"2. Tim 1:1",
			"Bïchuû Timotë 1:1",
			"Bïchuû Tim 1:1",
			"Bïchuû. Timotë 1:1",
			"Bïchuû. Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (lnl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (lnl)", () => {
		assert.equal(p.parse("Tîte 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (lnl)", () => {
		const samples = [
			"Tîte 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (lnl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (lnl)", () => {
		assert.equal(p.parse("Filemön 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Flm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (lnl)", () => {
		const samples = [
			"Filemön 1:1",
			"Flm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (lnl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (lnl)", () => {
		assert.equal(p.parse("Aheborö 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("aHe 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (lnl)", () => {
		const samples = [
			"Aheborö 1:1",
			"aHe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (lnl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (lnl)", () => {
		assert.equal(p.parse("Jâke 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jak 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (lnl)", () => {
		const samples = [
			"Jâke 1:1",
			"Jak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (lnl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (lnl)", () => {
		assert.equal(p.parse("1 Pîêre 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pie 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pîêre 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pie 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Dokʉ̈ Pîêre 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Dokʉ̈ Pie 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Dokʉ̈. Pîêre 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Dokʉ̈. Pie 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (lnl)", () => {
		const samples = [
			"1 Pîêre 1:1",
			"1 Pie 1:1",
			"1. Pîêre 1:1",
			"1. Pie 1:1",
			"Dokʉ̈ Pîêre 1:1",
			"Dokʉ̈ Pie 1:1",
			"Dokʉ̈. Pîêre 1:1",
			"Dokʉ̈. Pie 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (lnl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (lnl)", () => {
		assert.equal(p.parse("2 Pîêre 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pie 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pîêre 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pie 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Bïchuû Pîêre 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Bïchuû Pie 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Bïchuû. Pîêre 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Bïchuû. Pie 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (lnl)", () => {
		const samples = [
			"2 Pîêre 1:1",
			"2 Pie 1:1",
			"2. Pîêre 1:1",
			"2. Pie 1:1",
			"Bïchuû Pîêre 1:1",
			"Bïchuû Pie 1:1",
			"Bïchuû. Pîêre 1:1",
			"Bïchuû. Pie 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (lnl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (lnl)", () => {
		assert.equal(p.parse("Jûde 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jud 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (lnl)", () => {
		const samples = [
			"Jûde 1:1",
			"Jud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (lnl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (lnl)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jâan - Vötaâ Jâan").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jâan – Vötaâ Jâan").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jâan — Vötaâ Jâan").osis(), "1John.1-3John.1");
	});
});
