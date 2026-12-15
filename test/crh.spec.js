import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/crh.js";

describe("Localized book Gen (crh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (crh)", () => {
		assert.equal(p.parse("Башланув 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Баш 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (crh)", () => {
		const samples = [
			"Башланув 1:1",
			"Баш 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (crh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (crh)", () => {
		assert.equal(p.parse("Чыкъыш 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Чыкъ 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (crh)", () => {
		const samples = [
			"Чыкъыш 1:1",
			"Чыкъ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (crh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (crh)", () => {
		assert.equal(p.parse("Левийлилер 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Лев 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (crh)", () => {
		const samples = [
			"Левийлилер 1:1",
			"Лев 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (crh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (crh)", () => {
		assert.equal(p.parse("Сайылар 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Сай 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (crh)", () => {
		const samples = [
			"Сайылар 1:1",
			"Сай 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (crh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (crh)", () => {
		assert.equal(p.parse("Агълав йырлары 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Агъл 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (crh)", () => {
		const samples = [
			"Агълав йырлары 1:1",
			"Агъл 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (crh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (crh)", () => {
		assert.equal(p.parse("Сырларнынъ ачылувы 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Сыр 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (crh)", () => {
		const samples = [
			"Сырларнынъ ачылувы 1:1",
			"Сыр 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (crh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (crh)", () => {
		assert.equal(p.parse("Къануннынъ текрары 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Текр 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (crh)", () => {
		const samples = [
			"Къануннынъ текрары 1:1",
			"Текр 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (crh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (crh)", () => {
		assert.equal(p.parse("Нун огълу Ехошуа 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Ехо 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (crh)", () => {
		const samples = [
			"Нун огълу Ехошуа 1:1",
			"Ехо 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (crh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (crh)", () => {
		assert.equal(p.parse("Къадылар 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Къад 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (crh)", () => {
		const samples = [
			"Къадылар 1:1",
			"Къад 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (crh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (crh)", () => {
		assert.equal(p.parse("Рут 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (crh)", () => {
		const samples = [
			"Рут 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (crh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (crh)", () => {
		assert.equal(p.parse("Ешая 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Еш 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (crh)", () => {
		const samples = [
			"Ешая 1:1",
			"Еш 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (crh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (crh)", () => {
		assert.equal(p.parse("3 Падишалар 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3 Пад 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (crh)", () => {
		const samples = [
			"3 Падишалар 1:1",
			"3 Пад 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (crh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (crh)", () => {
		assert.equal(p.parse("4 Падишалар 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4 Пад 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (crh)", () => {
		const samples = [
			"4 Падишалар 1:1",
			"4 Пад 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (crh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (crh)", () => {
		assert.equal(p.parse("1 Падишалар 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Пад 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Падишалар 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Пад 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (crh)", () => {
		const samples = [
			"1 Падишалар 1:1",
			"1 Пад 1:1",
			"1. Падишалар 1:1",
			"1. Пад 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (crh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (crh)", () => {
		assert.equal(p.parse("2 Падишалар 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Пад 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Падишалар 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Пад 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (crh)", () => {
		const samples = [
			"2 Падишалар 1:1",
			"2 Пад 1:1",
			"2. Падишалар 1:1",
			"2. Пад 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (crh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (crh)", () => {
		assert.equal(p.parse("1 Тарих вакъиалары 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Тар 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Тарих вакъиалары 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Тар 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (crh)", () => {
		const samples = [
			"1 Тарих вакъиалары 1:1",
			"1 Тар 1:1",
			"1. Тарих вакъиалары 1:1",
			"1. Тар 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (crh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (crh)", () => {
		assert.equal(p.parse("2 Тарих вакъиалары 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Тар 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Тарих вакъиалары 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Тар 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (crh)", () => {
		const samples = [
			"2 Тарих вакъиалары 1:1",
			"2 Тар 1:1",
			"2. Тарих вакъиалары 1:1",
			"2. Тар 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (crh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (crh)", () => {
		assert.equal(p.parse("Узеир 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (crh)", () => {
		const samples = [
			"Узеир 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (crh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (crh)", () => {
		assert.equal(p.parse("Нехемья 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Нех 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (crh)", () => {
		const samples = [
			"Нехемья 1:1",
			"Нех 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (crh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (crh)", () => {
		assert.equal(p.parse("Эстер 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Эст 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (crh)", () => {
		const samples = [
			"Эстер 1:1",
			"Эст 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (crh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (crh)", () => {
		assert.equal(p.parse("Эюп 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (crh)", () => {
		const samples = [
			"Эюп 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (crh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (crh)", () => {
		assert.equal(p.parse("Зебур 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Збр 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (crh)", () => {
		const samples = [
			"Зебур 1:1",
			"Збр 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (crh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (crh)", () => {
		assert.equal(p.parse("Икметли сёзлер 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Икм 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (crh)", () => {
		const samples = [
			"Икметли сёзлер 1:1",
			"Икм 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (crh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (crh)", () => {
		assert.equal(p.parse("Джемаат башы 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Джем 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (crh)", () => {
		const samples = [
			"Джемаат башы 1:1",
			"Джем 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (crh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (crh)", () => {
		assert.equal(p.parse("Энъ яхшы йыр 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Йыр 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (crh)", () => {
		const samples = [
			"Энъ яхшы йыр 1:1",
			"Йыр 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (crh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (crh)", () => {
		assert.equal(p.parse("Йирмея 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Йрм 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (crh)", () => {
		const samples = [
			"Йирмея 1:1",
			"Йрм 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (crh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (crh)", () => {
		assert.equal(p.parse("Ехезкель 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ехез 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (crh)", () => {
		const samples = [
			"Ехезкель 1:1",
			"Ехез 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (crh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (crh)", () => {
		assert.equal(p.parse("Даниял 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Дан 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (crh)", () => {
		const samples = [
			"Даниял 1:1",
			"Дан 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (crh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (crh)", () => {
		assert.equal(p.parse("Хошеа 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Хош 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (crh)", () => {
		const samples = [
			"Хошеа 1:1",
			"Хош 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (crh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (crh)", () => {
		assert.equal(p.parse("Ёэль 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (crh)", () => {
		const samples = [
			"Ёэль 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (crh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (crh)", () => {
		assert.equal(p.parse("Амос 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Ам 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (crh)", () => {
		const samples = [
			"Амос 1:1",
			"Ам 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (crh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (crh)", () => {
		assert.equal(p.parse("Овадья 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Ов 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (crh)", () => {
		const samples = [
			"Овадья 1:1",
			"Ов 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (crh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (crh)", () => {
		assert.equal(p.parse("Юнус 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (crh)", () => {
		const samples = [
			"Юнус 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (crh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (crh)", () => {
		assert.equal(p.parse("Микъа 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (crh)", () => {
		const samples = [
			"Микъа 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (crh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (crh)", () => {
		assert.equal(p.parse("Нахум 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Нах 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (crh)", () => {
		const samples = [
			"Нахум 1:1",
			"Нах 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (crh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (crh)", () => {
		assert.equal(p.parse("Хавакъкъукъ 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Хав 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (crh)", () => {
		const samples = [
			"Хавакъкъукъ 1:1",
			"Хав 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (crh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (crh)", () => {
		assert.equal(p.parse("Цефанья 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Цеф 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (crh)", () => {
		const samples = [
			"Цефанья 1:1",
			"Цеф 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (crh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (crh)", () => {
		assert.equal(p.parse("Хагъгъай 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Хагъ 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (crh)", () => {
		const samples = [
			"Хагъгъай 1:1",
			"Хагъ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (crh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (crh)", () => {
		assert.equal(p.parse("Зекерья 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Зек 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (crh)", () => {
		const samples = [
			"Зекерья 1:1",
			"Зек 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (crh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (crh)", () => {
		assert.equal(p.parse("Малакий 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Мал 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (crh)", () => {
		const samples = [
			"Малакий 1:1",
			"Мал 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (crh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (crh)", () => {
		assert.equal(p.parse("Матта 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Мт 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (crh)", () => {
		const samples = [
			"Матта 1:1",
			"Мт 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (crh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (crh)", () => {
		assert.equal(p.parse("Марк 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Мк 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (crh)", () => {
		const samples = [
			"Марк 1:1",
			"Мк 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (crh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (crh)", () => {
		assert.equal(p.parse("Лука 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Лк 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (crh)", () => {
		const samples = [
			"Лука 1:1",
			"Лк 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (crh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (crh)", () => {
		assert.equal(p.parse("1 Юхан 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Юх 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Юхан 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Юх 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (crh)", () => {
		const samples = [
			"1 Юхан 1:1",
			"1 Юх 1:1",
			"1. Юхан 1:1",
			"1. Юх 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (crh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (crh)", () => {
		assert.equal(p.parse("2 Юхан 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Юх 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Юхан 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Юх 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (crh)", () => {
		const samples = [
			"2 Юхан 1:1",
			"2 Юх 1:1",
			"2. Юхан 1:1",
			"2. Юх 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (crh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (crh)", () => {
		assert.equal(p.parse("3 Юхан 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Юх 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Юхан 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Юх 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (crh)", () => {
		const samples = [
			"3 Юхан 1:1",
			"3 Юх 1:1",
			"3. Юхан 1:1",
			"3. Юх 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (crh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (crh)", () => {
		assert.equal(p.parse("Юхан 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Юх 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (crh)", () => {
		const samples = [
			"Юхан 1:1",
			"Юх 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (crh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (crh)", () => {
		assert.equal(p.parse("Фаалиет 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Фаал 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (crh)", () => {
		const samples = [
			"Фаалиет 1:1",
			"Фаал 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (crh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (crh)", () => {
		assert.equal(p.parse("Римлилерге 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Рим 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (crh)", () => {
		const samples = [
			"Римлилерге 1:1",
			"Рим 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (crh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (crh)", () => {
		assert.equal(p.parse("1 Коринтлилерге 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Кор 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Коринтлилерге 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Кор 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (crh)", () => {
		const samples = [
			"1 Коринтлилерге 1:1",
			"1 Кор 1:1",
			"1. Коринтлилерге 1:1",
			"1. Кор 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (crh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (crh)", () => {
		assert.equal(p.parse("2 Коринтлилерге 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Кор 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Коринтлилерге 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Кор 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (crh)", () => {
		const samples = [
			"2 Коринтлилерге 1:1",
			"2 Кор 1:1",
			"2. Коринтлилерге 1:1",
			"2. Кор 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (crh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (crh)", () => {
		assert.equal(p.parse("Колоссайлыларгъа 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Кол 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (crh)", () => {
		const samples = [
			"Колоссайлыларгъа 1:1",
			"Кол 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (crh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (crh)", () => {
		assert.equal(p.parse("Галатиядакилерге 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Гал 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (crh)", () => {
		const samples = [
			"Галатиядакилерге 1:1",
			"Гал 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (crh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (crh)", () => {
		assert.equal(p.parse("Эфеслилерге 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Эф 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (crh)", () => {
		const samples = [
			"Эфеслилерге 1:1",
			"Эф 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (crh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (crh)", () => {
		assert.equal(p.parse("Филиплердекилерге 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Флп 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (crh)", () => {
		const samples = [
			"Филиплердекилерге 1:1",
			"Флп 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (crh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (crh)", () => {
		assert.equal(p.parse("1 Тессалоникелилерге 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Тес 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Тессалоникелилерге 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Тес 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (crh)", () => {
		const samples = [
			"1 Тессалоникелилерге 1:1",
			"1 Тес 1:1",
			"1. Тессалоникелилерге 1:1",
			"1. Тес 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (crh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (crh)", () => {
		assert.equal(p.parse("2 Тессалоникелилерге 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Тес 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Тессалоникелилерге 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Тес 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (crh)", () => {
		const samples = [
			"2 Тессалоникелилерге 1:1",
			"2 Тес 1:1",
			"2. Тессалоникелилерге 1:1",
			"2. Тес 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (crh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (crh)", () => {
		assert.equal(p.parse("1 Тимотейге 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Тим 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Тимотейге 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Тим 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (crh)", () => {
		const samples = [
			"1 Тимотейге 1:1",
			"1 Тим 1:1",
			"1. Тимотейге 1:1",
			"1. Тим 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (crh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (crh)", () => {
		assert.equal(p.parse("2 Тимотейге 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Тим 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Тимотейге 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Тим 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (crh)", () => {
		const samples = [
			"2 Тимотейге 1:1",
			"2 Тим 1:1",
			"2. Тимотейге 1:1",
			"2. Тим 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (crh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (crh)", () => {
		assert.equal(p.parse("Титке 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Тит 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (crh)", () => {
		const samples = [
			"Титке 1:1",
			"Тит 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (crh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (crh)", () => {
		assert.equal(p.parse("Филимонгъа 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Флм 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (crh)", () => {
		const samples = [
			"Филимонгъа 1:1",
			"Флм 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (crh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (crh)", () => {
		assert.equal(p.parse("Еудийлерге 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Еуд 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (crh)", () => {
		const samples = [
			"Еудийлерге 1:1",
			"Еуд 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (crh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (crh)", () => {
		assert.equal(p.parse("Якъуп 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Якъ 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (crh)", () => {
		const samples = [
			"Якъуп 1:1",
			"Якъ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (crh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (crh)", () => {
		assert.equal(p.parse("1 Пётр 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Пётр 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (crh)", () => {
		const samples = [
			"1 Пётр 1:1",
			"1. Пётр 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (crh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (crh)", () => {
		assert.equal(p.parse("2 Пётр 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Пётр 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (crh)", () => {
		const samples = [
			"2 Пётр 1:1",
			"2. Пётр 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (crh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (crh)", () => {
		assert.equal(p.parse("Иуда 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (crh)", () => {
		const samples = [
			"Иуда 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (crh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (crh)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Юхан - 3 Юхан").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Юхан – 3 Юхан").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Юхан — 3 Юхан").osis(), "1John.1-3John.1");
	});
});
