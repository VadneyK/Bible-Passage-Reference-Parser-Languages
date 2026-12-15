import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/xrb.js";

describe("Localized book Rev (xrb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (xrb)", () => {
		assert.equal(p.parse("Kayar 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (xrb)", () => {
		const samples = [
			"Kayar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (xrb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (xrb)", () => {
		assert.equal(p.parse("Matɛhɛ 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (xrb)", () => {
		const samples = [
			"Matɛhɛ 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (xrb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (xrb)", () => {
		assert.equal(p.parse("Marɛkɛ 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mar 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (xrb)", () => {
		const samples = [
			"Marɛkɛ 1:1",
			"Mar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (xrb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (xrb)", () => {
		assert.equal(p.parse("Luke 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (xrb)", () => {
		const samples = [
			"Luke 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (xrb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (xrb)", () => {
		assert.equal(p.parse("Nsãn saba cir 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (xrb)", () => {
		const samples = [
			"Nsãn saba cir 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (xrb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (xrb)", () => {
		assert.equal(p.parse("Nsãn saba syãŋ wuhu 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (xrb)", () => {
		const samples = [
			"Nsãn saba syãŋ wuhu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (xrb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (xrb)", () => {
		assert.equal(p.parse("Nsãn saba tãã wuhu 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (xrb)", () => {
		const samples = [
			"Nsãn saba tãã wuhu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (xrb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (xrb)", () => {
		assert.equal(p.parse("Nsãn 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (xrb)", () => {
		const samples = [
			"Nsãn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (xrb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (xrb)", () => {
		assert.equal(p.parse("Yesu tẽnlɛhɛ tẽŋ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Tẽnl 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (xrb)", () => {
		const samples = [
			"Yesu tẽnlɛhɛ tẽŋ 1:1",
			"Tẽnl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (xrb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (xrb)", () => {
		assert.equal(p.parse("Wormefa 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (xrb)", () => {
		const samples = [
			"Wormefa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (xrb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (xrb)", () => {
		assert.equal(p.parse("Kɔrntifa cir 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kɔr 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (xrb)", () => {
		const samples = [
			"Kɔrntifa cir 1:1",
			"1 Kɔr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (xrb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (xrb)", () => {
		assert.equal(p.parse("Kɔrntifa saba syãŋ wuhu 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kɔr 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (xrb)", () => {
		const samples = [
			"Kɔrntifa saba syãŋ wuhu 1:1",
			"2 Kɔr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (xrb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (xrb)", () => {
		assert.equal(p.parse("Kolosyifa 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (xrb)", () => {
		const samples = [
			"Kolosyifa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (xrb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (xrb)", () => {
		assert.equal(p.parse("Galasyifa 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (xrb)", () => {
		const samples = [
			"Galasyifa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (xrb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (xrb)", () => {
		assert.equal(p.parse("Yefɛsyifa 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (xrb)", () => {
		const samples = [
			"Yefɛsyifa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (xrb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (xrb)", () => {
		assert.equal(p.parse("Filipefa 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (xrb)", () => {
		const samples = [
			"Filipefa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (xrb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (xrb)", () => {
		assert.equal(p.parse("Tesalonifa saba cir 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (xrb)", () => {
		const samples = [
			"Tesalonifa saba cir 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (xrb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (xrb)", () => {
		assert.equal(p.parse("Tesalonifa saba syãŋ wuhu 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (xrb)", () => {
		const samples = [
			"Tesalonifa saba syãŋ wuhu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (xrb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (xrb)", () => {
		assert.equal(p.parse("Timuti saba cir 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (xrb)", () => {
		const samples = [
			"Timuti saba cir 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (xrb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (xrb)", () => {
		assert.equal(p.parse("Timuti saba syãŋ wuhu 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (xrb)", () => {
		const samples = [
			"Timuti saba syãŋ wuhu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (xrb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (xrb)", () => {
		assert.equal(p.parse("Tyite 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (xrb)", () => {
		const samples = [
			"Tyite 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (xrb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (xrb)", () => {
		assert.equal(p.parse("Filemu 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (xrb)", () => {
		const samples = [
			"Filemu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (xrb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (xrb)", () => {
		assert.equal(p.parse("Yebɛrɛfa 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (xrb)", () => {
		const samples = [
			"Yebɛrɛfa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (xrb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (xrb)", () => {
		assert.equal(p.parse("Syake 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (xrb)", () => {
		const samples = [
			"Syake 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (xrb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (xrb)", () => {
		assert.equal(p.parse("Pyar saba cir 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (xrb)", () => {
		const samples = [
			"Pyar saba cir 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (xrb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (xrb)", () => {
		assert.equal(p.parse("Pyar saba syãŋ wuhu 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Pyar syãŋ wuhu 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (xrb)", () => {
		const samples = [
			"Pyar saba syãŋ wuhu 1:1",
			"Pyar syãŋ wuhu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (xrb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (xrb)", () => {
		assert.equal(p.parse("Yudi saba 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Judi 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (xrb)", () => {
		const samples = [
			"Yudi saba 1:1",
			"Judi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (xrb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (xrb)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Nsãn saba cir - Nsãn saba tãã wuhu").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Nsãn saba cir – Nsãn saba tãã wuhu").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Nsãn saba cir — Nsãn saba tãã wuhu").osis(), "1John.1-3John.1");
	});
});
