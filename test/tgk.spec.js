import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/tgk.js";

describe("Localized book Gen (tgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (tgk)", () => {
		assert.equal(p.parse("Ҳастӣ 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Ҳас. 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (tgk)", () => {
		const samples = [
			"Ҳастӣ 1:1",
			"Ҳас. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (tgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (tgk)", () => {
		assert.equal(p.parse("Хуруҷ 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Хур. 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (tgk)", () => {
		const samples = [
			"Хуруҷ 1:1",
			"Хур. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (tgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (tgk)", () => {
		assert.equal(p.parse("Ибодат 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Иб. 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (tgk)", () => {
		const samples = [
			"Ибодат 1:1",
			"Иб. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (tgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (tgk)", () => {
		assert.equal(p.parse("Ададҳо 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Ад. 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (tgk)", () => {
		const samples = [
			"Ададҳо 1:1",
			"Ад. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (tgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (tgk)", () => {
		assert.equal(p.parse("Навҳаҳои Ирмиё 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Нав. 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (tgk)", () => {
		const samples = [
			"Навҳаҳои Ирмиё 1:1",
			"Нав. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (tgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (tgk)", () => {
		assert.equal(p.parse("Ваҳй Юҳанно 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ошкорсозӣ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ваҳй 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ошк 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (tgk)", () => {
		const samples = [
			"Ваҳй Юҳанно 1:1",
			"Ошкорсозӣ 1:1",
			"Ваҳй 1:1",
			"Ошк 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (tgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (tgk)", () => {
		assert.equal(p.parse("Такрори Шариат 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Так. Шар. 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (tgk)", () => {
		const samples = [
			"Такрори Шариат 1:1",
			"Так. Шар. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (tgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (tgk)", () => {
		assert.equal(p.parse("Еҳушаъ ибни Нун 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Еҳ. 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (tgk)", () => {
		const samples = [
			"Еҳушаъ ибни Нун 1:1",
			"Еҳ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (tgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (tgk)", () => {
		assert.equal(p.parse("Доварон 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Дов. 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (tgk)", () => {
		const samples = [
			"Доварон 1:1",
			"Дов. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (tgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (tgk)", () => {
		assert.equal(p.parse("Рут 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (tgk)", () => {
		const samples = [
			"Рут 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (tgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (tgk)", () => {
		assert.equal(p.parse("Ишаъё 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Иш. 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (tgk)", () => {
		const samples = [
			"Ишаъё 1:1",
			"Иш. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (tgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (tgk)", () => {
		assert.equal(p.parse("3 Подшоҳон 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3 Подш. 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (tgk)", () => {
		const samples = [
			"3 Подшоҳон 1:1",
			"3 Подш. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (tgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (tgk)", () => {
		assert.equal(p.parse("4 Подшоҳон 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4 Подш. 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (tgk)", () => {
		const samples = [
			"4 Подшоҳон 1:1",
			"4 Подш. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (tgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (tgk)", () => {
		assert.equal(p.parse("1 Подшоҳон 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Подш. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Подшоҳон 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Подш. 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (tgk)", () => {
		const samples = [
			"1 Подшоҳон 1:1",
			"1 Подш. 1:1",
			"1. Подшоҳон 1:1",
			"1. Подш. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (tgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (tgk)", () => {
		assert.equal(p.parse("2 Подшоҳон 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Подш. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Подшоҳон 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Подш. 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (tgk)", () => {
		const samples = [
			"2 Подшоҳон 1:1",
			"2 Подш. 1:1",
			"2. Подшоҳон 1:1",
			"2. Подш. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (tgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (tgk)", () => {
		assert.equal(p.parse("1 Вақоеънома 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Вақ. 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Вақоеънома 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Вақ. 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (tgk)", () => {
		const samples = [
			"1 Вақоеънома 1:1",
			"1 Вақ. 1:1",
			"1. Вақоеънома 1:1",
			"1. Вақ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (tgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (tgk)", () => {
		assert.equal(p.parse("2 Вақоеънома 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Вак. 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Вақоеънома 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Вак. 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (tgk)", () => {
		const samples = [
			"2 Вақоеънома 1:1",
			"2 Вак. 1:1",
			"2. Вақоеънома 1:1",
			"2. Вак. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (tgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (tgk)", () => {
		assert.equal(p.parse("Эзр. 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Эзро 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (tgk)", () => {
		const samples = [
			"Эзр. 1:1",
			"Эзро 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (tgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (tgk)", () => {
		assert.equal(p.parse("Наҳемьё 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Наҳ. 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (tgk)", () => {
		const samples = [
			"Наҳемьё 1:1",
			"Наҳ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (tgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (tgk)", () => {
		assert.equal(p.parse("Эстер 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Эст. 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (tgk)", () => {
		const samples = [
			"Эстер 1:1",
			"Эст. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (tgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (tgk)", () => {
		assert.equal(p.parse("Айюб 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (tgk)", () => {
		const samples = [
			"Айюб 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (tgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (tgk)", () => {
		assert.equal(p.parse("Забур 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Заб. 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (tgk)", () => {
		const samples = [
			"Забур 1:1",
			"Заб. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (tgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (tgk)", () => {
		assert.equal(p.parse("Масалҳо 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Мас. 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (tgk)", () => {
		const samples = [
			"Масалҳо 1:1",
			"Мас. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (tgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (tgk)", () => {
		assert.equal(p.parse("Воиз 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (tgk)", () => {
		const samples = [
			"Воиз 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (tgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (tgk)", () => {
		assert.equal(p.parse("Суруди Сурудҳо 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Сур. Сур. 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (tgk)", () => {
		const samples = [
			"Суруди Сурудҳо 1:1",
			"Сур. Сур. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (tgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (tgk)", () => {
		assert.equal(p.parse("Ирмиё 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Ирм. 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (tgk)", () => {
		const samples = [
			"Ирмиё 1:1",
			"Ирм. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (tgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (tgk)", () => {
		assert.equal(p.parse("Ҳизқиёл 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ҳиз. 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (tgk)", () => {
		const samples = [
			"Ҳизқиёл 1:1",
			"Ҳиз. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (tgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (tgk)", () => {
		assert.equal(p.parse("Дониёл 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Дон. 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (tgk)", () => {
		const samples = [
			"Дониёл 1:1",
			"Дон. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (tgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (tgk)", () => {
		assert.equal(p.parse("Ҳушаъ 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Ҳуш. 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (tgk)", () => {
		const samples = [
			"Ҳушаъ 1:1",
			"Ҳуш. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (tgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (tgk)", () => {
		assert.equal(p.parse("Юил 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (tgk)", () => {
		const samples = [
			"Юил 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (tgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (tgk)", () => {
		assert.equal(p.parse("Омӯс 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Ом. 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (tgk)", () => {
		const samples = [
			"Омӯс 1:1",
			"Ом. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (tgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (tgk)", () => {
		assert.equal(p.parse("Убадьё 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Уб. 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (tgk)", () => {
		const samples = [
			"Убадьё 1:1",
			"Уб. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (tgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (tgk)", () => {
		assert.equal(p.parse("Юнус 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Юн. 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (tgk)", () => {
		const samples = [
			"Юнус 1:1",
			"Юн. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (tgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (tgk)", () => {
		assert.equal(p.parse("Мик. 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Мико 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (tgk)", () => {
		const samples = [
			"Мик. 1:1",
			"Мико 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (tgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (tgk)", () => {
		assert.equal(p.parse("Наҳум 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (tgk)", () => {
		const samples = [
			"Наҳум 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (tgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (tgk)", () => {
		assert.equal(p.parse("Ҳабаққуқ 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Ҳаб. 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (tgk)", () => {
		const samples = [
			"Ҳабаққуқ 1:1",
			"Ҳаб. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (tgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (tgk)", () => {
		assert.equal(p.parse("Сафаниё 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Саф. 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (tgk)", () => {
		const samples = [
			"Сафаниё 1:1",
			"Саф. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (tgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (tgk)", () => {
		assert.equal(p.parse("Ҳаҷҷай 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Ҳаҷ. 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (tgk)", () => {
		const samples = [
			"Ҳаҷҷай 1:1",
			"Ҳаҷ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (tgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (tgk)", () => {
		assert.equal(p.parse("Закариё 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Зак. 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (tgk)", () => {
		const samples = [
			"Закариё 1:1",
			"Зак. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (tgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (tgk)", () => {
		assert.equal(p.parse("Малокӣ 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Мал. 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (tgk)", () => {
		const samples = [
			"Малокӣ 1:1",
			"Мал. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (tgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (tgk)", () => {
		assert.equal(p.parse("Инҷили Матто 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Матто 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Мат. 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Мат 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (tgk)", () => {
		const samples = [
			"Инҷили Матто 1:1",
			"Матто 1:1",
			"Мат. 1:1",
			"Мат 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (tgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (tgk)", () => {
		assert.equal(p.parse("Инҷили Марқӯс 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Марқӯс 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Марқ. 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Марқ 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (tgk)", () => {
		const samples = [
			"Инҷили Марқӯс 1:1",
			"Марқӯс 1:1",
			"Марқ. 1:1",
			"Марқ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (tgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (tgk)", () => {
		assert.equal(p.parse("Инҷили Луқо 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Луқ. 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Луқо 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Луқ 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (tgk)", () => {
		const samples = [
			"Инҷили Луқо 1:1",
			"Луқ. 1:1",
			"Луқо 1:1",
			"Луқ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (tgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (tgk)", () => {
		assert.equal(p.parse("1Юҳ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Юҳанно 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Юҳ. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Юҳанно 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Юҳ. 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (tgk)", () => {
		const samples = [
			"1Юҳ 1:1",
			"1 Юҳанно 1:1",
			"1 Юҳ. 1:1",
			"1. Юҳанно 1:1",
			"1. Юҳ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (tgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (tgk)", () => {
		assert.equal(p.parse("2Юҳ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Юҳанно 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Юҳ. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Юҳанно 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Юҳ. 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (tgk)", () => {
		const samples = [
			"2Юҳ 1:1",
			"2 Юҳанно 1:1",
			"2 Юҳ. 1:1",
			"2. Юҳанно 1:1",
			"2. Юҳ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (tgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (tgk)", () => {
		assert.equal(p.parse("3 Юҳанно 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Юҳ. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Юҳ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (tgk)", () => {
		const samples = [
			"3 Юҳанно 1:1",
			"3 Юҳ. 1:1",
			"3Юҳ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (tgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (tgk)", () => {
		assert.equal(p.parse("Инҷили Юҳанно 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Юҳанно 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Юҳ. 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Юҳ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (tgk)", () => {
		const samples = [
			"Инҷили Юҳанно 1:1",
			"Юҳанно 1:1",
			"Юҳ. 1:1",
			"Юҳ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (tgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (tgk)", () => {
		assert.equal(p.parse("Аъмоли Ҳаввориён 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Корнома 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Аъм. 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Кор 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Кф 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (tgk)", () => {
		const samples = [
			"Аъмоли Ҳаввориён 1:1",
			"Корнома 1:1",
			"Аъм. 1:1",
			"Кор 1:1",
			"Кф 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (tgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (tgk)", () => {
		assert.equal(p.parse("Нома ба Румиён 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Румиён 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Рум. 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Рум 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (tgk)", () => {
		const samples = [
			"Нома ба Румиён 1:1",
			"Румиён 1:1",
			"Рум. 1:1",
			"Рум 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (tgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (tgk)", () => {
		assert.equal(p.parse("1 ба Қӯринтиён 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Қӯринтиён 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Қӯр. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. ба Қӯринтиён 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Қӯринтиён 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Қӯр. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Қӯр 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (tgk)", () => {
		const samples = [
			"1 ба Қӯринтиён 1:1",
			"1 Қӯринтиён 1:1",
			"1 Қӯр. 1:1",
			"1. ба Қӯринтиён 1:1",
			"1. Қӯринтиён 1:1",
			"1. Қӯр. 1:1",
			"1Қӯр 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (tgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (tgk)", () => {
		assert.equal(p.parse("2 ба Қӯринтиён 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Қӯринтиён 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Қӯр. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. ба Қӯринтиён 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Қӯринтиён 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Қӯр. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Қӯр 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (tgk)", () => {
		const samples = [
			"2 ба Қӯринтиён 1:1",
			"2 Қӯринтиён 1:1",
			"2 Қӯр. 1:1",
			"2. ба Қӯринтиён 1:1",
			"2. Қӯринтиён 1:1",
			"2. Қӯр. 1:1",
			"2Қӯр 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (tgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (tgk)", () => {
		assert.equal(p.parse("Нома ба Қӯлассиён 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Қӯлассиён 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Қӯл. 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Қӯл 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (tgk)", () => {
		const samples = [
			"Нома ба Қӯлассиён 1:1",
			"Қӯлассиён 1:1",
			"Қӯл. 1:1",
			"Қӯл 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (tgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (tgk)", () => {
		assert.equal(p.parse("Нома ба Ғалотиён 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Ғалотиён 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Ғал. 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Ғал 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (tgk)", () => {
		const samples = [
			"Нома ба Ғалотиён 1:1",
			"Ғалотиён 1:1",
			"Ғал. 1:1",
			"Ғал 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (tgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (tgk)", () => {
		assert.equal(p.parse("Нома ба Эфсӯсиён 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Эфсӯсиён 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Эфс. 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Эф 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (tgk)", () => {
		const samples = [
			"Нома ба Эфсӯсиён 1:1",
			"Эфсӯсиён 1:1",
			"Эфс. 1:1",
			"Эф 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (tgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (tgk)", () => {
		assert.equal(p.parse("Нома ба Филиппиён 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Филиппиён 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Фил. 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Флп 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Фп 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (tgk)", () => {
		const samples = [
			"Нома ба Филиппиён 1:1",
			"Филиппиён 1:1",
			"Фил. 1:1",
			"Флп 1:1",
			"Фп 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (tgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (tgk)", () => {
		assert.equal(p.parse("1 ба Таслӯникиён 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Таслӯникиён 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Тас. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. ба Таслӯникиён 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Таслӯникиён 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Тас. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Тас 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (tgk)", () => {
		const samples = [
			"1 ба Таслӯникиён 1:1",
			"1 Таслӯникиён 1:1",
			"1 Тас. 1:1",
			"1. ба Таслӯникиён 1:1",
			"1. Таслӯникиён 1:1",
			"1. Тас. 1:1",
			"1Тас 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (tgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (tgk)", () => {
		assert.equal(p.parse("2 ба Таслӯникиён 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Таслӯникиён 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Тас. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. ба Таслӯникиён 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Таслӯникиён 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Тас. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Тас 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (tgk)", () => {
		const samples = [
			"2 ба Таслӯникиён 1:1",
			"2 Таслӯникиён 1:1",
			"2 Тас. 1:1",
			"2. ба Таслӯникиён 1:1",
			"2. Таслӯникиён 1:1",
			"2. Тас. 1:1",
			"2Тас 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (tgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (tgk)", () => {
		assert.equal(p.parse("1 ба Тимотиюс 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Тимотиюс 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Тим. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. ба Тимотиюс 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Тимотиюс 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Тим. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Тим 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (tgk)", () => {
		const samples = [
			"1 ба Тимотиюс 1:1",
			"1 Тимотиюс 1:1",
			"1 Тим. 1:1",
			"1. ба Тимотиюс 1:1",
			"1. Тимотиюс 1:1",
			"1. Тим. 1:1",
			"1Тим 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (tgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (tgk)", () => {
		assert.equal(p.parse("2 ба Тимотиюс 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Тимотиюс 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Тим. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. ба Тимотиюс 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Тимотиюс 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Тим. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Тим 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (tgk)", () => {
		const samples = [
			"2 ба Тимотиюс 1:1",
			"2 Тимотиюс 1:1",
			"2 Тим. 1:1",
			"2. ба Тимотиюс 1:1",
			"2. Тимотиюс 1:1",
			"2. Тим. 1:1",
			"2Тим 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (tgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (tgk)", () => {
		assert.equal(p.parse("Нома ба Титус 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Титус 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Тит. 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Тит 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (tgk)", () => {
		const samples = [
			"Нома ба Титус 1:1",
			"Титус 1:1",
			"Тит. 1:1",
			"Тит 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (tgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (tgk)", () => {
		assert.equal(p.parse("Нома ба Филемӯн 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Филемӯн 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Филем. 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Флм 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Фм 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (tgk)", () => {
		const samples = [
			"Нома ба Филемӯн 1:1",
			"Филемӯн 1:1",
			"Филем. 1:1",
			"Флм 1:1",
			"Фм 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (tgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (tgk)", () => {
		assert.equal(p.parse("ба Ибриён 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ибриён 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ибр. 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ибр 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (tgk)", () => {
		const samples = [
			"ба Ибриён 1:1",
			"Ибриён 1:1",
			"Ибр. 1:1",
			"Ибр 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (tgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (tgk)", () => {
		assert.equal(p.parse("Яъқуб 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Яъқ. 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Яъқ 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (tgk)", () => {
		const samples = [
			"Яъқуб 1:1",
			"Яъқ. 1:1",
			"Яъқ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (tgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (tgk)", () => {
		assert.equal(p.parse("1 Петрус 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Пет. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Петрус 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Пет. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Пет 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (tgk)", () => {
		const samples = [
			"1 Петрус 1:1",
			"1 Пет. 1:1",
			"1. Петрус 1:1",
			"1. Пет. 1:1",
			"1Пет 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (tgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (tgk)", () => {
		assert.equal(p.parse("2 Петрус 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Пет. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Петрус 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Пет. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Пет 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (tgk)", () => {
		const samples = [
			"2 Петрус 1:1",
			"2 Пет. 1:1",
			"2. Петрус 1:1",
			"2. Пет. 1:1",
			"2Пет 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (tgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (tgk)", () => {
		assert.equal(p.parse("Яҳудо 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Яҳ. 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Яҳ 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (tgk)", () => {
		const samples = [
			"Яҳудо 1:1",
			"Яҳ. 1:1",
			"Яҳ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (tgk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (tgk)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Юҳ - 3 Юҳанно").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Юҳ – 3 Юҳанно").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Юҳ — 3 Юҳанно").osis(), "1John.1-3John.1");
	});
});
