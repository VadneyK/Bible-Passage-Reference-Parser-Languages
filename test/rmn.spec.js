import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/rmn.js";

describe("Localized book Gen (rmn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (rmn)", () => {
		assert.equal(p.parse("Кердипэ 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Крд 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (rmn)", () => {
		const samples = [
			"Кердипэ 1:1",
			"Крд 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (rmn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (rmn)", () => {
		assert.equal(p.parse("Otkrivenje 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Phućardipe 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Phuć 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Otk 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (rmn)", () => {
		const samples = [
			"Otkrivenje 1:1",
			"Phućardipe 1:1",
			"Phuć 1:1",
			"Otk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (rmn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (rmn)", () => {
		assert.equal(p.parse("Руфь 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (rmn)", () => {
		const samples = [
			"Руфь 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (rmn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (rmn)", () => {
		assert.equal(p.parse("Иона 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (rmn)", () => {
		const samples = [
			"Иона 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (rmn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (rmn)", () => {
		assert.equal(p.parse("Evangelium e Matejestar 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mateje 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matej 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mt 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (rmn)", () => {
		const samples = [
			"Evangelium e Matejestar 1:1",
			"Mateje 1:1",
			"Matej 1:1",
			"Mt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (rmn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (rmn)", () => {
		assert.equal(p.parse("Evangelium e Markostar 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Marko 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mk 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (rmn)", () => {
		const samples = [
			"Evangelium e Markostar 1:1",
			"Marko 1:1",
			"Mk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (rmn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (rmn)", () => {
		assert.equal(p.parse("Evangelium e Lukastar 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lukahtar 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lukéstar 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Лука 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lk 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Лк 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (rmn)", () => {
		const samples = [
			"Evangelium e Lukastar 1:1",
			"Lukahtar 1:1",
			"Lukéstar 1:1",
			"Luka 1:1",
			"Лука 1:1",
			"Luk 1:1",
			"Lk 1:1",
			"Лк 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (rmn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (rmn)", () => {
		assert.equal(p.parse("Trito e Jovanesiri 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Jovanesko 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Jovan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Jn 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Jn 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (rmn)", () => {
		const samples = [
			"Trito e Jovanesiri 1:1",
			"3. Jovanesko 1:1",
			"3. Jovan 1:1",
			"3. Jn 1:1",
			"3 Jn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (rmn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (rmn)", () => {
		assert.equal(p.parse("1 e Jovanesiri 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Jovanesko 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Jovan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Jn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. e Jovanesiri 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jovanesko 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jovan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Angluni e Jovanesiri 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Angluni Jovanesko 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Angluni Jovan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Angluni Jn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Angluni. e Jovanesiri 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Angluni. Jovanesko 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Angluni. Jovan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Angluni. Jn 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (rmn)", () => {
		const samples = [
			"1 e Jovanesiri 1:1",
			"1 Jovanesko 1:1",
			"1 Jovan 1:1",
			"1 Jn 1:1",
			"1. e Jovanesiri 1:1",
			"1. Jovanesko 1:1",
			"1. Jovan 1:1",
			"1. Jn 1:1",
			"Angluni e Jovanesiri 1:1",
			"Angluni Jovanesko 1:1",
			"Angluni Jovan 1:1",
			"Angluni Jn 1:1",
			"Angluni. e Jovanesiri 1:1",
			"Angluni. Jovanesko 1:1",
			"Angluni. Jovan 1:1",
			"Angluni. Jn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (rmn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (rmn)", () => {
		assert.equal(p.parse("2 e Jovanesiri 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Jovanesko 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Jovan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Jn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. e Jovanesiri 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jovanesko 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jovan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Dujto e Jovanesiri 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Dujto Jovanesko 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Dujto Jovan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Dujto Jn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Dujto. e Jovanesiri 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Dujto. Jovanesko 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Dujto. Jovan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Dujto. Jn 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (rmn)", () => {
		const samples = [
			"2 e Jovanesiri 1:1",
			"2 Jovanesko 1:1",
			"2 Jovan 1:1",
			"2 Jn 1:1",
			"2. e Jovanesiri 1:1",
			"2. Jovanesko 1:1",
			"2. Jovan 1:1",
			"2. Jn 1:1",
			"Dujto e Jovanesiri 1:1",
			"Dujto Jovanesko 1:1",
			"Dujto Jovan 1:1",
			"Dujto Jn 1:1",
			"Dujto. e Jovanesiri 1:1",
			"Dujto. Jovanesko 1:1",
			"Dujto. Jovan 1:1",
			"Dujto. Jn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (rmn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (rmn)", () => {
		assert.equal(p.parse("Evangelium e Jovanostar 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jovane 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jovano 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jovan 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jn 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (rmn)", () => {
		const samples = [
			"Evangelium e Jovanostar 1:1",
			"Jovane 1:1",
			"Jovano 1:1",
			"Jovan 1:1",
			"Jn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (rmn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (rmn)", () => {
		assert.equal(p.parse("Ćerdipna e apostolengere 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Delja 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Buća 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Ćeap 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Dela 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Дила 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Dap 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Дл 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (rmn)", () => {
		const samples = [
			"Ćerdipna e apostolengere 1:1",
			"Delja 1:1",
			"Buća 1:1",
			"Ćeap 1:1",
			"Dela 1:1",
			"Дила 1:1",
			"Dap 1:1",
			"Дл 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (rmn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (rmn)", () => {
		assert.equal(p.parse("Rimljanenđe 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rimljanenge 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rim 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (rmn)", () => {
		const samples = [
			"Rimljanenđe 1:1",
			"Rimljanenge 1:1",
			"Rim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (rmn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (rmn)", () => {
		assert.equal(p.parse("1 e Korinćanjenge 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Korinćanenđe 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. e Korinćanjenge 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korinćanenđe 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Angluni e Korinćanjenge 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Angluni Korinćanenđe 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Angluni Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Angluni. e Korinćanjenge 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Angluni. Korinćanenđe 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Angluni. Kor 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (rmn)", () => {
		const samples = [
			"1 e Korinćanjenge 1:1",
			"1 Korinćanenđe 1:1",
			"1 Kor 1:1",
			"1. e Korinćanjenge 1:1",
			"1. Korinćanenđe 1:1",
			"1. Kor 1:1",
			"Angluni e Korinćanjenge 1:1",
			"Angluni Korinćanenđe 1:1",
			"Angluni Kor 1:1",
			"Angluni. e Korinćanjenge 1:1",
			"Angluni. Korinćanenđe 1:1",
			"Angluni. Kor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (rmn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (rmn)", () => {
		assert.equal(p.parse("2 Korinćanjenge 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Korinćanenđe 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korinćanjenge 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korinćanenđe 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Dujto Korinćanjenge 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Dujto Korinćanenđe 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Dujto Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Dujto. Korinćanjenge 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Dujto. Korinćanenđe 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Dujto. Kor 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (rmn)", () => {
		const samples = [
			"2 Korinćanjenge 1:1",
			"2 Korinćanenđe 1:1",
			"2 Kor 1:1",
			"2. Korinćanjenge 1:1",
			"2. Korinćanenđe 1:1",
			"2. Kor 1:1",
			"Dujto Korinćanjenge 1:1",
			"Dujto Korinćanenđe 1:1",
			"Dujto Kor 1:1",
			"Dujto. Korinćanjenge 1:1",
			"Dujto. Korinćanenđe 1:1",
			"Dujto. Kor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (rmn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (rmn)", () => {
		assert.equal(p.parse("E Kološanenge 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kološanurenđe 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kološanenđe 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (rmn)", () => {
		const samples = [
			"E Kološanenge 1:1",
			"Kološanurenđe 1:1",
			"Kološanenđe 1:1",
			"Kol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (rmn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (rmn)", () => {
		assert.equal(p.parse("Galaćanurenđe 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("E Galatenge 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Galaćanenđe 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Galatenđe 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (rmn)", () => {
		const samples = [
			"Galaćanurenđe 1:1",
			"E Galatenge 1:1",
			"Galaćanenđe 1:1",
			"Galatenđe 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (rmn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (rmn)", () => {
		assert.equal(p.parse("Efesconenge 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efescurenđe 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efežanenđe 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ef 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (rmn)", () => {
		const samples = [
			"Efesconenge 1:1",
			"Efescurenđe 1:1",
			"Efežanenđe 1:1",
			"Ef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (rmn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (rmn)", () => {
		assert.equal(p.parse("E Filipljanenge 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filipljanenđe 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fil 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Flp 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (rmn)", () => {
		const samples = [
			"E Filipljanenge 1:1",
			"Filipljanenđe 1:1",
			"Fil 1:1",
			"Flp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (rmn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (rmn)", () => {
		assert.equal(p.parse("1 e Solunjamnenge 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Solunjanenđe 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Sol 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. e Solunjamnenge 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Solunjanenđe 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Sol 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Angluni e Solunjamnenge 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Angluni Solunjanenđe 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Angluni Sol 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Angluni. e Solunjamnenge 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Angluni. Solunjanenđe 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Angluni. Sol 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (rmn)", () => {
		const samples = [
			"1 e Solunjamnenge 1:1",
			"1 Solunjanenđe 1:1",
			"1 Sol 1:1",
			"1. e Solunjamnenge 1:1",
			"1. Solunjanenđe 1:1",
			"1. Sol 1:1",
			"Angluni e Solunjamnenge 1:1",
			"Angluni Solunjanenđe 1:1",
			"Angluni Sol 1:1",
			"Angluni. e Solunjamnenge 1:1",
			"Angluni. Solunjanenđe 1:1",
			"Angluni. Sol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (rmn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (rmn)", () => {
		assert.equal(p.parse("2 e Solunjamnenge 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Solunjanenđe 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Sol 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. e Solunjamnenge 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Solunjanenđe 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Sol 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Dujto e Solunjamnenge 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Dujto Solunjanenđe 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Dujto Sol 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Dujto. e Solunjamnenge 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Dujto. Solunjanenđe 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Dujto. Sol 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (rmn)", () => {
		const samples = [
			"2 e Solunjamnenge 1:1",
			"2 Solunjanenđe 1:1",
			"2 Sol 1:1",
			"2. e Solunjamnenge 1:1",
			"2. Solunjanenđe 1:1",
			"2. Sol 1:1",
			"Dujto e Solunjamnenge 1:1",
			"Dujto Solunjanenđe 1:1",
			"Dujto Sol 1:1",
			"Dujto. e Solunjamnenge 1:1",
			"Dujto. Solunjanenđe 1:1",
			"Dujto. Sol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (rmn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (rmn)", () => {
		assert.equal(p.parse("1 e Timotejese 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timoteješće 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timotej 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. e Timotejese 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoteješće 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timotej 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Angluni e Timotejese 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Angluni Timoteješće 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Angluni Timotej 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Angluni Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Angluni. e Timotejese 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Angluni. Timoteješće 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Angluni. Timotej 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Angluni. Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (rmn)", () => {
		const samples = [
			"1 e Timotejese 1:1",
			"1 Timoteješće 1:1",
			"1 Timotej 1:1",
			"1 Tim 1:1",
			"1. e Timotejese 1:1",
			"1. Timoteješće 1:1",
			"1. Timotej 1:1",
			"1. Tim 1:1",
			"Angluni e Timotejese 1:1",
			"Angluni Timoteješće 1:1",
			"Angluni Timotej 1:1",
			"Angluni Tim 1:1",
			"Angluni. e Timotejese 1:1",
			"Angluni. Timoteješće 1:1",
			"Angluni. Timotej 1:1",
			"Angluni. Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (rmn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (rmn)", () => {
		assert.equal(p.parse("2 e Timotejese 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timoteješće 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timotej 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. e Timotejese 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoteješće 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timotej 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Dujto e Timotejese 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Dujto Timoteješće 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Dujto Timotej 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Dujto Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Dujto. e Timotejese 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Dujto. Timoteješće 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Dujto. Timotej 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Dujto. Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (rmn)", () => {
		const samples = [
			"2 e Timotejese 1:1",
			"2 Timoteješće 1:1",
			"2 Timotej 1:1",
			"2 Tim 1:1",
			"2. e Timotejese 1:1",
			"2. Timoteješće 1:1",
			"2. Timotej 1:1",
			"2. Tim 1:1",
			"Dujto e Timotejese 1:1",
			"Dujto Timoteješće 1:1",
			"Dujto Timotej 1:1",
			"Dujto Tim 1:1",
			"Dujto. e Timotejese 1:1",
			"Dujto. Timoteješće 1:1",
			"Dujto. Timotej 1:1",
			"Dujto. Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (rmn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (rmn)", () => {
		assert.equal(p.parse("E Titose 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Titošće 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Titus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (rmn)", () => {
		const samples = [
			"E Titose 1:1",
			"Titošće 1:1",
			"Titus 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (rmn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (rmn)", () => {
		assert.equal(p.parse("E Filimonose 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filemonešće 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filimon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Flm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (rmn)", () => {
		const samples = [
			"E Filimonose 1:1",
			"Filemonešće 1:1",
			"Filimon 1:1",
			"Flm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (rmn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (rmn)", () => {
		assert.equal(p.parse("E Jevrejenge 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Jev 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (rmn)", () => {
		const samples = [
			"E Jevrejenge 1:1",
			"Jev 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (rmn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (rmn)", () => {
		assert.equal(p.parse("E Jakovesiri 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jakovesko 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jakov 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jak 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (rmn)", () => {
		const samples = [
			"E Jakovesiri 1:1",
			"Jakovesko 1:1",
			"Jakov 1:1",
			"Jak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (rmn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (rmn)", () => {
		assert.equal(p.parse("1 e Petresiri 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Petresko 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Petar 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. e Petresiri 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Petresko 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Petar 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Angluni e Petresiri 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Angluni Petresko 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Angluni Petar 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Angluni Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Angluni. e Petresiri 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Angluni. Petresko 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Angluni. Petar 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Angluni. Pet 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (rmn)", () => {
		const samples = [
			"1 e Petresiri 1:1",
			"1 Petresko 1:1",
			"1 Petar 1:1",
			"1 Pet 1:1",
			"1. e Petresiri 1:1",
			"1. Petresko 1:1",
			"1. Petar 1:1",
			"1. Pet 1:1",
			"Angluni e Petresiri 1:1",
			"Angluni Petresko 1:1",
			"Angluni Petar 1:1",
			"Angluni Pet 1:1",
			"Angluni. e Petresiri 1:1",
			"Angluni. Petresko 1:1",
			"Angluni. Petar 1:1",
			"Angluni. Pet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (rmn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (rmn)", () => {
		assert.equal(p.parse("2 e Petresiri 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Petresko 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Petar 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. e Petresiri 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Petresko 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Petar 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Dujto e Petresiri 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Dujto Petresko 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Dujto Petar 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Dujto Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Dujto. e Petresiri 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Dujto. Petresko 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Dujto. Petar 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Dujto. Pet 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (rmn)", () => {
		const samples = [
			"2 e Petresiri 1:1",
			"2 Petresko 1:1",
			"2 Petar 1:1",
			"2 Pet 1:1",
			"2. e Petresiri 1:1",
			"2. Petresko 1:1",
			"2. Petar 1:1",
			"2. Pet 1:1",
			"Dujto e Petresiri 1:1",
			"Dujto Petresko 1:1",
			"Dujto Petar 1:1",
			"Dujto Pet 1:1",
			"Dujto. e Petresiri 1:1",
			"Dujto. Petresko 1:1",
			"Dujto. Petar 1:1",
			"Dujto. Pet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (rmn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (rmn)", () => {
		assert.equal(p.parse("E Judesiri 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Judasko 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Juda 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jud 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (rmn)", () => {
		const samples = [
			"E Judesiri 1:1",
			"Judasko 1:1",
			"Juda 1:1",
			"Jud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (rmn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (rmn)", () => {
		assert.equal(p.parse("Titus 1:1 - 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Titus 1:1 – 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Titus 1:1 — 2").osis(), "Titus.1.1-Titus.1.2");
	});
});
describe("Parser helper should handle chapters (rmn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (rmn)", () => {
		assert.equal(p.parse("Titus 1:1, chapter 2").osis(), "Titus.1.1,Titus.2");
	});
});
describe("Parser helper should handle book ranges (rmn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (rmn)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 e Jovanesiri - Trito e Jovanesiri").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 e Jovanesiri – Trito e Jovanesiri").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 e Jovanesiri — Trito e Jovanesiri").osis(), "1John.1-3John.1");
	});
});
