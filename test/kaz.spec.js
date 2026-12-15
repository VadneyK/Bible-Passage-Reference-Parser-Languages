import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/kaz.js";

describe("Localized book Gen (kaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (kaz)", () => {
		assert.equal(p.parse("Жаратылыстың баст. 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Жар 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (kaz)", () => {
		const samples = [
			"Жаратылыстың баст. 1:1",
			"Жар 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (kaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (kaz)", () => {
		assert.equal(p.parse("Мысырдан шығу 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Мыс 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (kaz)", () => {
		const samples = [
			"Мысырдан шығу 1:1",
			"Мыс 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (kaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (kaz)", () => {
		assert.equal(p.parse("Леуіліктер 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Леу 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (kaz)", () => {
		const samples = [
			"Леуіліктер 1:1",
			"Леу 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (kaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (kaz)", () => {
		assert.equal(p.parse("Руларды санау 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Рул 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (kaz)", () => {
		const samples = [
			"Руларды санау 1:1",
			"Рул 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (kaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (kaz)", () => {
		assert.equal(p.parse("Жоқтау 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Жоқт 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (kaz)", () => {
		const samples = [
			"Жоқтау 1:1",
			"Жоқт 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (kaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (kaz)", () => {
		assert.equal(p.parse("Аян 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (kaz)", () => {
		const samples = [
			"Аян 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (kaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (kaz)", () => {
		assert.equal(p.parse("Заңды қайталау 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Заң 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (kaz)", () => {
		const samples = [
			"Заңды қайталау 1:1",
			"Заң 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (kaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (kaz)", () => {
		assert.equal(p.parse("Ешуа 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Еш 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (kaz)", () => {
		const samples = [
			"Ешуа 1:1",
			"Еш 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (kaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (kaz)", () => {
		assert.equal(p.parse("Билер 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Бил 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (kaz)", () => {
		const samples = [
			"Билер 1:1",
			"Бил 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (kaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (kaz)", () => {
		assert.equal(p.parse("Рут 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (kaz)", () => {
		const samples = [
			"Рут 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (kaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (kaz)", () => {
		assert.equal(p.parse("Ишая 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Иш 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (kaz)", () => {
		const samples = [
			"Ишая 1:1",
			"Иш 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (kaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (kaz)", () => {
		assert.equal(p.parse("Патшалықтар 1-ж. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Пат1 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (kaz)", () => {
		const samples = [
			"Патшалықтар 1-ж. 1:1",
			"Пат1 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (kaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (kaz)", () => {
		assert.equal(p.parse("Патшалықтар 2-ж. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Пат2 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (kaz)", () => {
		const samples = [
			"Патшалықтар 2-ж. 1:1",
			"Пат2 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (kaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (kaz)", () => {
		assert.equal(p.parse("Патшалықтар 3-ж. 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Пат3 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (kaz)", () => {
		const samples = [
			"Патшалықтар 3-ж. 1:1",
			"Пат3 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (kaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (kaz)", () => {
		assert.equal(p.parse("Патшалықтар 4-ж. 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Пат4 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (kaz)", () => {
		const samples = [
			"Патшалықтар 4-ж. 1:1",
			"Пат4 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (kaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (kaz)", () => {
		assert.equal(p.parse("Шежірелер 1-ж. 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Шеж1 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (kaz)", () => {
		const samples = [
			"Шежірелер 1-ж. 1:1",
			"Шеж1 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (kaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (kaz)", () => {
		assert.equal(p.parse("Шежірелер 2-ж. 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Шеж2 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (kaz)", () => {
		const samples = [
			"Шежірелер 2-ж. 1:1",
			"Шеж2 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (kaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (kaz)", () => {
		assert.equal(p.parse("Езра 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Езр 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (kaz)", () => {
		const samples = [
			"Езра 1:1",
			"Езр 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (kaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (kaz)", () => {
		assert.equal(p.parse("Нехемия 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Нех 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (kaz)", () => {
		const samples = [
			"Нехемия 1:1",
			"Нех 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (kaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (kaz)", () => {
		assert.equal(p.parse("Естер 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Ест 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (kaz)", () => {
		const samples = [
			"Естер 1:1",
			"Ест 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (kaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (kaz)", () => {
		assert.equal(p.parse("Әйүп 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (kaz)", () => {
		const samples = [
			"Әйүп 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (kaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (kaz)", () => {
		assert.equal(p.parse("Забур жырлары 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Жыр 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (kaz)", () => {
		const samples = [
			"Забур жырлары 1:1",
			"Жыр 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (kaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (kaz)", () => {
		assert.equal(p.parse("Нақыл сөздер 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Нқл 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (kaz)", () => {
		const samples = [
			"Нақыл сөздер 1:1",
			"Нқл 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (kaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (kaz)", () => {
		assert.equal(p.parse("Уағыздаушы 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Уағ 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (kaz)", () => {
		const samples = [
			"Уағыздаушы 1:1",
			"Уағ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (kaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (kaz)", () => {
		assert.equal(p.parse("Таңдаулы ән 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Ән 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (kaz)", () => {
		const samples = [
			"Таңдаулы ән 1:1",
			"Ән 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (kaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (kaz)", () => {
		assert.equal(p.parse("Еремия 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Ерм 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (kaz)", () => {
		const samples = [
			"Еремия 1:1",
			"Ерм 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (kaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (kaz)", () => {
		assert.equal(p.parse("Езекиел 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Езк 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (kaz)", () => {
		const samples = [
			"Езекиел 1:1",
			"Езк 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (kaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (kaz)", () => {
		assert.equal(p.parse("Даниял 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Дан 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (kaz)", () => {
		const samples = [
			"Даниял 1:1",
			"Дан 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (kaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (kaz)", () => {
		assert.equal(p.parse("Ошия 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Ош 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (kaz)", () => {
		const samples = [
			"Ошия 1:1",
			"Ош 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (kaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (kaz)", () => {
		assert.equal(p.parse("Жоел 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Жое 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (kaz)", () => {
		const samples = [
			"Жоел 1:1",
			"Жое 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (kaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (kaz)", () => {
		assert.equal(p.parse("Амос 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Амо 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (kaz)", () => {
		const samples = [
			"Амос 1:1",
			"Амо 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (kaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (kaz)", () => {
		assert.equal(p.parse("Абди 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Абд 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (kaz)", () => {
		const samples = [
			"Абди 1:1",
			"Абд 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (kaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (kaz)", () => {
		assert.equal(p.parse("Жүніс 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Жүн 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (kaz)", () => {
		const samples = [
			"Жүніс 1:1",
			"Жүн 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (kaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (kaz)", () => {
		assert.equal(p.parse("Миха 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Мих 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (kaz)", () => {
		const samples = [
			"Миха 1:1",
			"Мих 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (kaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (kaz)", () => {
		assert.equal(p.parse("Нақұм 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Нқм 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (kaz)", () => {
		const samples = [
			"Нақұм 1:1",
			"Нқм 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (kaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (kaz)", () => {
		assert.equal(p.parse("Аббақұқ 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Абқ 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (kaz)", () => {
		const samples = [
			"Аббақұқ 1:1",
			"Абқ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (kaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (kaz)", () => {
		assert.equal(p.parse("Софония 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Соф 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (kaz)", () => {
		const samples = [
			"Софония 1:1",
			"Соф 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (kaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (kaz)", () => {
		assert.equal(p.parse("Хаққай 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Хақ 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (kaz)", () => {
		const samples = [
			"Хаққай 1:1",
			"Хақ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (kaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (kaz)", () => {
		assert.equal(p.parse("Зәкәрия 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Зәк 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (kaz)", () => {
		const samples = [
			"Зәкәрия 1:1",
			"Зәк 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (kaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (kaz)", () => {
		assert.equal(p.parse("Малахи 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Мал 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (kaz)", () => {
		const samples = [
			"Малахи 1:1",
			"Мал 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (kaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (kaz)", () => {
		assert.equal(p.parse("Матай 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Мат 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (kaz)", () => {
		const samples = [
			"Матай 1:1",
			"Мат 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (kaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (kaz)", () => {
		assert.equal(p.parse("Марқа 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Мар 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (kaz)", () => {
		const samples = [
			"Марқа 1:1",
			"Мар 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (kaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (kaz)", () => {
		assert.equal(p.parse("Лұқа 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Лұқ 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (kaz)", () => {
		const samples = [
			"Лұқа 1:1",
			"Лұқ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (kaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (kaz)", () => {
		assert.equal(p.parse("Жоханның 1-хаты 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Жохан 1 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Жох 1 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Жох1 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (kaz)", () => {
		const samples = [
			"Жоханның 1-хаты 1:1",
			"Жохан 1 1:1",
			"Жох 1 1:1",
			"Жох1 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (kaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (kaz)", () => {
		assert.equal(p.parse("Жоханның 2-хаты 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Жохан 2 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Жох 2 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Жох2 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (kaz)", () => {
		const samples = [
			"Жоханның 2-хаты 1:1",
			"Жохан 2 1:1",
			"Жох 2 1:1",
			"Жох2 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (kaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (kaz)", () => {
		assert.equal(p.parse("Жоханның 3-хаты 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Жохан 3 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Жох 3 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Жох3 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (kaz)", () => {
		const samples = [
			"Жоханның 3-хаты 1:1",
			"Жохан 3 1:1",
			"Жох 3 1:1",
			"Жох3 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (kaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (kaz)", () => {
		assert.equal(p.parse("Жохан 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Жох 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (kaz)", () => {
		const samples = [
			"Жохан 1:1",
			"Жох 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (kaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (kaz)", () => {
		assert.equal(p.parse("Елшіл. істері 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Елшілер 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Елш 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (kaz)", () => {
		const samples = [
			"Елшіл. істері 1:1",
			"Елшілер 1:1",
			"Елш 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (kaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (kaz)", () => {
		assert.equal(p.parse("Римдіктерге хат 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Римдіктерге 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Рим 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (kaz)", () => {
		const samples = [
			"Римдіктерге хат 1:1",
			"Римдіктерге 1:1",
			"Рим 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (kaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (kaz)", () => {
		assert.equal(p.parse("Қорынттықт. 1-хат 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Қорынттықтарға 1 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Қор 1 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Қор1 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (kaz)", () => {
		const samples = [
			"Қорынттықт. 1-хат 1:1",
			"Қорынттықтарға 1 1:1",
			"Қор 1 1:1",
			"Қор1 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (kaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (kaz)", () => {
		assert.equal(p.parse("Қорынттықт. 2-хат 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Қорынттықтарға 2 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Қор 2 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Қор2 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (kaz)", () => {
		const samples = [
			"Қорынттықт. 2-хат 1:1",
			"Қорынттықтарға 2 1:1",
			"Қор 2 1:1",
			"Қор2 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (kaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (kaz)", () => {
		assert.equal(p.parse("Қолостықт. хат 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Қолостықтарға 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Қол 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (kaz)", () => {
		const samples = [
			"Қолостықт. хат 1:1",
			"Қолостықтарға 1:1",
			"Қол 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (kaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (kaz)", () => {
		assert.equal(p.parse("Ғалаттықт. хат 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Ғалаттықтарға 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Ғал 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (kaz)", () => {
		const samples = [
			"Ғалаттықт. хат 1:1",
			"Ғалаттықтарға 1:1",
			"Ғал 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (kaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (kaz)", () => {
		assert.equal(p.parse("Ефестікт. хат 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ефестіктерге 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Еф 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (kaz)", () => {
		const samples = [
			"Ефестікт. хат 1:1",
			"Ефестіктерге 1:1",
			"Еф 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (kaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (kaz)", () => {
		assert.equal(p.parse("Філіпілікт. хат 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Філіпіліктерге 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Флп 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (kaz)", () => {
		const samples = [
			"Філіпілікт. хат 1:1",
			"Філіпіліктерге 1:1",
			"Флп 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (kaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (kaz)", () => {
		assert.equal(p.parse("Салониқалықтарға 1 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Салониқал. 1-хат 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Сал 1 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Сал1 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (kaz)", () => {
		const samples = [
			"Салониқалықтарға 1 1:1",
			"Салониқал. 1-хат 1:1",
			"Сал 1 1:1",
			"Сал1 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (kaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (kaz)", () => {
		assert.equal(p.parse("Салониқалықтарға 2 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Салониқал. 2-хат 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Сал 2 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Сал2 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (kaz)", () => {
		const samples = [
			"Салониқалықтарға 2 1:1",
			"Салониқал. 2-хат 1:1",
			"Сал 2 1:1",
			"Сал2 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (kaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (kaz)", () => {
		assert.equal(p.parse("Тімотеге 1-хат 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Тимотейге 1 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Тім 1 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Тім1 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (kaz)", () => {
		const samples = [
			"Тімотеге 1-хат 1:1",
			"Тимотейге 1 1:1",
			"Тім 1 1:1",
			"Тім1 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (kaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (kaz)", () => {
		assert.equal(p.parse("Тімотеге 2-хат 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Тимотейге 2 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Тім 2 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Тім2 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (kaz)", () => {
		const samples = [
			"Тімотеге 2-хат 1:1",
			"Тимотейге 2 1:1",
			"Тім 2 1:1",
			"Тім2 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (kaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (kaz)", () => {
		assert.equal(p.parse("Титке хат 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Титке 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Тит 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (kaz)", () => {
		const samples = [
			"Титке хат 1:1",
			"Титке 1:1",
			"Тит 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (kaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (kaz)", () => {
		assert.equal(p.parse("Філимонға хат 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Філимонға 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Флм 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (kaz)", () => {
		const samples = [
			"Філимонға хат 1:1",
			"Філимонға 1:1",
			"Флм 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (kaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (kaz)", () => {
		assert.equal(p.parse("Еврейлерге хат 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Еврейлерге 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Евр 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (kaz)", () => {
		const samples = [
			"Еврейлерге хат 1:1",
			"Еврейлерге 1:1",
			"Евр 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (kaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (kaz)", () => {
		assert.equal(p.parse("Жақыптың хаты 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Жақып 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Жақ 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (kaz)", () => {
		const samples = [
			"Жақыптың хаты 1:1",
			"Жақып 1:1",
			"Жақ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (kaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (kaz)", () => {
		assert.equal(p.parse("Петірдің 1-хаты 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Петір 1 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Пет 1 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Пет1 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (kaz)", () => {
		const samples = [
			"Петірдің 1-хаты 1:1",
			"Петір 1 1:1",
			"Пет 1 1:1",
			"Пет1 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (kaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (kaz)", () => {
		assert.equal(p.parse("Петірдің 2-хаты 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Петір 2 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Пет 2 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Пет2 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (kaz)", () => {
		const samples = [
			"Петірдің 2-хаты 1:1",
			"Петір 2 1:1",
			"Пет 2 1:1",
			"Пет2 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (kaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (kaz)", () => {
		assert.equal(p.parse("Яһуданың хаты 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Яһуда 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Яһд 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (kaz)", () => {
		const samples = [
			"Яһуданың хаты 1:1",
			"Яһуда 1:1",
			"Яһд 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (kaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (kaz)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Жоханның 1-хаты - Жоханның 3-хаты").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Жоханның 1-хаты – Жоханның 3-хаты").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Жоханның 1-хаты — Жоханның 3-хаты").osis(), "1John.1-3John.1");
	});
});
