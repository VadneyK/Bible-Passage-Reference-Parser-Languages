import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/gwr.js";

describe("Localized book Gen (gwr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (gwr)", () => {
		assert.equal(p.parse("Entandiika 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Nta 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (gwr)", () => {
		const samples = [
			"Entandiika 1:1",
			"Nta 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (gwr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (gwr)", () => {
		assert.equal(p.parse("Okuzwa 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Kuz 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (gwr)", () => {
		const samples = [
			"Okuzwa 1:1",
			"Kuz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (gwr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (gwr)", () => {
		assert.equal(p.parse("Abaleevi 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lee 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (gwr)", () => {
		const samples = [
			"Abaleevi 1:1",
			"Lee 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (gwr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (gwr)", () => {
		assert.equal(p.parse("Okubala 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Kub 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (gwr)", () => {
		const samples = [
			"Okubala 1:1",
			"Kub 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (gwr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (gwr)", () => {
		assert.equal(p.parse("Kubiikula 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Bil 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (gwr)", () => {
		const samples = [
			"Kubiikula 1:1",
			"Bil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (gwr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (gwr)", () => {
		assert.equal(p.parse("Amateeka 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Ama 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (gwr)", () => {
		const samples = [
			"Amateeka 1:1",
			"Ama 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (gwr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (gwr)", () => {
		assert.equal(p.parse("Yoswa 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Yos 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (gwr)", () => {
		const samples = [
			"Yoswa 1:1",
			"Yos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (gwr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (gwr)", () => {
		assert.equal(p.parse("Abalamuzi 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Bal 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (gwr)", () => {
		const samples = [
			"Abalamuzi 1:1",
			"Bal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (gwr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (gwr)", () => {
		assert.equal(p.parse("Luusi 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Lus 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (gwr)", () => {
		const samples = [
			"Luusi 1:1",
			"Lus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (gwr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (gwr)", () => {
		assert.equal(p.parse("1 Samwiri 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samwiri 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sa 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (gwr)", () => {
		const samples = [
			"1 Samwiri 1:1",
			"1. Samwiri 1:1",
			"1Sa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (gwr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (gwr)", () => {
		assert.equal(p.parse("2 Samwiri 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samwiri 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sa 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (gwr)", () => {
		const samples = [
			"2 Samwiri 1:1",
			"2. Samwiri 1:1",
			"2Sa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (gwr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (gwr)", () => {
		assert.equal(p.parse("Eseza 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Esz 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (gwr)", () => {
		const samples = [
			"Eseza 1:1",
			"Esz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (gwr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (gwr)", () => {
		assert.equal(p.parse("Ezabbuli 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Zab 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (gwr)", () => {
		const samples = [
			"Ezabbuli 1:1",
			"Zab 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (gwr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (gwr)", () => {
		assert.equal(p.parse("Engero 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Nge 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (gwr)", () => {
		const samples = [
			"Engero 1:1",
			"Nge 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (gwr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (gwr)", () => {
		assert.equal(p.parse("Yona 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Yon 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (gwr)", () => {
		const samples = [
			"Yona 1:1",
			"Yon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (gwr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (gwr)", () => {
		assert.equal(p.parse("Matayo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (gwr)", () => {
		const samples = [
			"Matayo 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (gwr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (gwr)", () => {
		assert.equal(p.parse("Maako 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mak 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (gwr)", () => {
		const samples = [
			"Maako 1:1",
			"Mak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (gwr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (gwr)", () => {
		assert.equal(p.parse("Luuka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (gwr)", () => {
		const samples = [
			"Luuka 1:1",
			"Luk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (gwr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (gwr)", () => {
		assert.equal(p.parse("1Yo 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yokaana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yokaana 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (gwr)", () => {
		const samples = [
			"1Yo 1:1",
			"1 Yokaana 1:1",
			"1. Yokaana 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (gwr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (gwr)", () => {
		assert.equal(p.parse("2Yo 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yokaana 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yokaana 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (gwr)", () => {
		const samples = [
			"2Yo 1:1",
			"2 Yokaana 1:1",
			"2. Yokaana 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (gwr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (gwr)", () => {
		assert.equal(p.parse("3 Yokaana 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Yo 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (gwr)", () => {
		const samples = [
			"3 Yokaana 1:1",
			"3Yo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (gwr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (gwr)", () => {
		assert.equal(p.parse("Yokaana 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yok 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (gwr)", () => {
		const samples = [
			"Yokaana 1:1",
			"Yok 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (gwr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (gwr)", () => {
		assert.equal(p.parse("Bikole 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Bik 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (gwr)", () => {
		const samples = [
			"Bikole 1:1",
			"Bik 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (gwr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (gwr)", () => {
		assert.equal(p.parse("Abʼe Looma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Lom 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (gwr)", () => {
		const samples = [
			"Abʼe Looma 1:1",
			"Lom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (gwr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (gwr)", () => {
		assert.equal(p.parse("1 Abʼe Kolinso 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Abʼe Kolinso 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Ko 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (gwr)", () => {
		const samples = [
			"1 Abʼe Kolinso 1:1",
			"1. Abʼe Kolinso 1:1",
			"1Ko 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (gwr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (gwr)", () => {
		assert.equal(p.parse("2 Abʼe Kolinso 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Abʼe Kolinso 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Ko 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (gwr)", () => {
		const samples = [
			"2 Abʼe Kolinso 1:1",
			"2. Abʼe Kolinso 1:1",
			"2Ko 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (gwr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (gwr)", () => {
		assert.equal(p.parse("Abʼe Kolose 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Bak 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (gwr)", () => {
		const samples = [
			"Abʼe Kolose 1:1",
			"Bak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (gwr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (gwr)", () => {
		assert.equal(p.parse("Abʼe Galatiya 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Bag 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (gwr)", () => {
		const samples = [
			"Abʼe Galatiya 1:1",
			"Bag 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (gwr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (gwr)", () => {
		assert.equal(p.parse("AbʼEfeeso 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Bef 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (gwr)", () => {
		const samples = [
			"AbʼEfeeso 1:1",
			"Bef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (gwr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (gwr)", () => {
		assert.equal(p.parse("Abʼe Firipi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Baf 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (gwr)", () => {
		const samples = [
			"Abʼe Firipi 1:1",
			"Baf 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (gwr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (gwr)", () => {
		assert.equal(p.parse("1 Abʼe Sesalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Abʼe Sesalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Se 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (gwr)", () => {
		const samples = [
			"1 Abʼe Sesalonika 1:1",
			"1. Abʼe Sesalonika 1:1",
			"1Se 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (gwr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (gwr)", () => {
		assert.equal(p.parse("2 Abʼe Sesalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Abʼe Sesalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Se 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (gwr)", () => {
		const samples = [
			"2 Abʼe Sesalonika 1:1",
			"2. Abʼe Sesalonika 1:1",
			"2Se 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (gwr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (gwr)", () => {
		assert.equal(p.parse("1 Temuseewo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Temuseewo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Te 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (gwr)", () => {
		const samples = [
			"1 Temuseewo 1:1",
			"1. Temuseewo 1:1",
			"1Te 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (gwr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (gwr)", () => {
		assert.equal(p.parse("2 Temuseewo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Temuseewo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Te 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (gwr)", () => {
		const samples = [
			"2 Temuseewo 1:1",
			"2. Temuseewo 1:1",
			"2Te 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (gwr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (gwr)", () => {
		assert.equal(p.parse("Tito 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (gwr)", () => {
		const samples = [
			"Tito 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (gwr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (gwr)", () => {
		assert.equal(p.parse("Firimooni 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Fir 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (gwr)", () => {
		const samples = [
			"Firimooni 1:1",
			"Fir 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (gwr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (gwr)", () => {
		assert.equal(p.parse("AbʼEbbulaniya 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Beb 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (gwr)", () => {
		const samples = [
			"AbʼEbbulaniya 1:1",
			"Beb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (gwr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (gwr)", () => {
		assert.equal(p.parse("Yaakobbo 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yak 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (gwr)", () => {
		const samples = [
			"Yaakobbo 1:1",
			"Yak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (gwr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (gwr)", () => {
		assert.equal(p.parse("1 Peetero 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Peetero 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pe 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (gwr)", () => {
		const samples = [
			"1 Peetero 1:1",
			"1. Peetero 1:1",
			"1Pe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (gwr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (gwr)", () => {
		assert.equal(p.parse("2 Peetero 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Peetero 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pe 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (gwr)", () => {
		const samples = [
			"2 Peetero 1:1",
			"2. Peetero 1:1",
			"2Pe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (gwr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (gwr)", () => {
		assert.equal(p.parse("Yuda 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yud 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (gwr)", () => {
		const samples = [
			"Yuda 1:1",
			"Yud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (gwr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (gwr)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yo - 3 Yokaana").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yo – 3 Yokaana").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yo — 3 Yokaana").osis(), "1John.1-3John.1");
	});
});
