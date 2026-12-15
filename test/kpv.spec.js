import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/kpv.js";

describe("Localized book Gen (kpv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (kpv)", () => {
		assert.equal(p.parse("Олӧм 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Ол. 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (kpv)", () => {
		const samples = [
			"Олӧм 1:1",
			"Ол. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (kpv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (kpv)", () => {
		assert.equal(p.parse("Петӧм 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Пет. 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (kpv)", () => {
		const samples = [
			"Петӧм 1:1",
			"Пет. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (kpv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (kpv)", () => {
		assert.equal(p.parse("Левит 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Лев. 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (kpv)", () => {
		const samples = [
			"Левит 1:1",
			"Лев. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (kpv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (kpv)", () => {
		assert.equal(p.parse("Лыд 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (kpv)", () => {
		const samples = [
			"Лыд 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (kpv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (kpv)", () => {
		assert.equal(p.parse("Бӧрданкыв 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Бӧрд. 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (kpv)", () => {
		const samples = [
			"Бӧрданкыв 1:1",
			"Бӧрд. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (kpv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (kpv)", () => {
		assert.equal(p.parse("Восьтӧм 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Восьт. 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (kpv)", () => {
		const samples = [
			"Восьтӧм 1:1",
			"Восьт. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (kpv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (kpv)", () => {
		assert.equal(p.parse("Индӧд 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Инд. 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (kpv)", () => {
		const samples = [
			"Индӧд 1:1",
			"Инд. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (kpv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (kpv)", () => {
		assert.equal(p.parse("Нав Исус 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Нав Ис. 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (kpv)", () => {
		const samples = [
			"Нав Исус 1:1",
			"Нав Ис. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (kpv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (kpv)", () => {
		assert.equal(p.parse("Ёрдысьяс 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Ёрд. 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (kpv)", () => {
		const samples = [
			"Ёрдысьяс 1:1",
			"Ёрд. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (kpv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (kpv)", () => {
		assert.equal(p.parse("Руфа 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (kpv)", () => {
		const samples = [
			"Руфа 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (kpv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (kpv)", () => {
		assert.equal(p.parse("Исай 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Ис. 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (kpv)", () => {
		const samples = [
			"Исай 1:1",
			"Ис. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (kpv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (kpv)", () => {
		assert.equal(p.parse("Ӧксыяслӧн 1 небӧг 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Ӧкс. 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (kpv)", () => {
		const samples = [
			"Ӧксыяслӧн 1 небӧг 1:1",
			"1Ӧкс. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (kpv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (kpv)", () => {
		assert.equal(p.parse("Ӧксыяслӧн 2 небӧг 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Ӧкс. 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (kpv)", () => {
		const samples = [
			"Ӧксыяслӧн 2 небӧг 1:1",
			"2Ӧкс. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (kpv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (kpv)", () => {
		assert.equal(p.parse("Ӧксыяслӧн 3 небӧг 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3Ӧкс. 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (kpv)", () => {
		const samples = [
			"Ӧксыяслӧн 3 небӧг 1:1",
			"3Ӧкс. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (kpv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (kpv)", () => {
		assert.equal(p.parse("Ӧксыяслӧн 4 небӧг 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4Ӧкс. 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (kpv)", () => {
		const samples = [
			"Ӧксыяслӧн 4 небӧг 1:1",
			"4Ӧкс. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (kpv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (kpv)", () => {
		assert.equal(p.parse("1 Каднебӧг 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Каднебӧг 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Кад. 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (kpv)", () => {
		const samples = [
			"1 Каднебӧг 1:1",
			"1. Каднебӧг 1:1",
			"1Кад. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (kpv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (kpv)", () => {
		assert.equal(p.parse("2 Каднебӧг 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Каднебӧг 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Кад. 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (kpv)", () => {
		const samples = [
			"2 Каднебӧг 1:1",
			"2. Каднебӧг 1:1",
			"2Кад. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (kpv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (kpv)", () => {
		assert.equal(p.parse("Ездра 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Езд. 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (kpv)", () => {
		const samples = [
			"Ездра 1:1",
			"Езд. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (kpv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (kpv)", () => {
		assert.equal(p.parse("Неемий 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Неем. 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (kpv)", () => {
		const samples = [
			"Неемий 1:1",
			"Неем. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (kpv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (kpv)", () => {
		assert.equal(p.parse("Эсфир 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Эсф. 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (kpv)", () => {
		const samples = [
			"Эсфир 1:1",
			"Эсф. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (kpv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (kpv)", () => {
		assert.equal(p.parse("Иов 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (kpv)", () => {
		const samples = [
			"Иов 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (kpv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (kpv)", () => {
		assert.equal(p.parse("Псалтыр 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Пс. 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (kpv)", () => {
		const samples = [
			"Псалтыр 1:1",
			"Пс. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (kpv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (kpv)", () => {
		assert.equal(p.parse("Шусьӧгъяс 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Шусь. 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (kpv)", () => {
		const samples = [
			"Шусьӧгъяс 1:1",
			"Шусь. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (kpv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (kpv)", () => {
		assert.equal(p.parse("Еклесиаст 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Екл. 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (kpv)", () => {
		const samples = [
			"Еклесиаст 1:1",
			"Екл. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (kpv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (kpv)", () => {
		assert.equal(p.parse("Сьылан 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Сьыл. 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (kpv)", () => {
		const samples = [
			"Сьылан 1:1",
			"Сьыл. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (kpv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (kpv)", () => {
		assert.equal(p.parse("Еремей 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Ерем. 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (kpv)", () => {
		const samples = [
			"Еремей 1:1",
			"Ерем. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (kpv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (kpv)", () => {
		assert.equal(p.parse("Езекиль 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Езек. 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (kpv)", () => {
		const samples = [
			"Езекиль 1:1",
			"Езек. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (kpv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (kpv)", () => {
		assert.equal(p.parse("Даниил 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Дан. 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (kpv)", () => {
		const samples = [
			"Даниил 1:1",
			"Дан. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (kpv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (kpv)", () => {
		assert.equal(p.parse("Осий 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Ос. 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (kpv)", () => {
		const samples = [
			"Осий 1:1",
			"Ос. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (kpv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (kpv)", () => {
		assert.equal(p.parse("Йоиль 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (kpv)", () => {
		const samples = [
			"Йоиль 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (kpv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (kpv)", () => {
		assert.equal(p.parse("Амос 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Ам. 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (kpv)", () => {
		const samples = [
			"Амос 1:1",
			"Ам. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (kpv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (kpv)", () => {
		assert.equal(p.parse("Авдий 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Авд. 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (kpv)", () => {
		const samples = [
			"Авдий 1:1",
			"Авд. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (kpv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (kpv)", () => {
		assert.equal(p.parse("Иона 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (kpv)", () => {
		const samples = [
			"Иона 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (kpv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (kpv)", () => {
		assert.equal(p.parse("Микей 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Мик. 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (kpv)", () => {
		const samples = [
			"Микей 1:1",
			"Мик. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (kpv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (kpv)", () => {
		assert.equal(p.parse("Наум 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (kpv)", () => {
		const samples = [
			"Наум 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (kpv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (kpv)", () => {
		assert.equal(p.parse("Аввакум 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Авв. 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (kpv)", () => {
		const samples = [
			"Аввакум 1:1",
			"Авв. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (kpv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (kpv)", () => {
		assert.equal(p.parse("Софоний 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Соф. 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (kpv)", () => {
		const samples = [
			"Софоний 1:1",
			"Соф. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (kpv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (kpv)", () => {
		assert.equal(p.parse("Аггей 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Агг. 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (kpv)", () => {
		const samples = [
			"Аггей 1:1",
			"Агг. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (kpv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (kpv)", () => {
		assert.equal(p.parse("Закар 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Зак. 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (kpv)", () => {
		const samples = [
			"Закар 1:1",
			"Зак. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (kpv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (kpv)", () => {
		assert.equal(p.parse("Малакий 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Мал. 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (kpv)", () => {
		const samples = [
			"Малакий 1:1",
			"Мал. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (kpv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (kpv)", () => {
		assert.equal(p.parse("Матвей 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Мт. 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (kpv)", () => {
		const samples = [
			"Матвей 1:1",
			"Мт. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (kpv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (kpv)", () => {
		assert.equal(p.parse("Марк 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Мк. 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (kpv)", () => {
		const samples = [
			"Марк 1:1",
			"Мк. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (kpv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (kpv)", () => {
		assert.equal(p.parse("Лука 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Лк. 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (kpv)", () => {
		const samples = [
			"Лука 1:1",
			"Лк. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (kpv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (kpv)", () => {
		assert.equal(p.parse("1Ин. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Иоан 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Иоан 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (kpv)", () => {
		const samples = [
			"1Ин. 1:1",
			"1 Иоан 1:1",
			"1. Иоан 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (kpv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (kpv)", () => {
		assert.equal(p.parse("2Ин. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Иоан 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Иоан 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (kpv)", () => {
		const samples = [
			"2Ин. 1:1",
			"2 Иоан 1:1",
			"2. Иоан 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (kpv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (kpv)", () => {
		assert.equal(p.parse("3 Иоан 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Ин. 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (kpv)", () => {
		const samples = [
			"3 Иоан 1:1",
			"3Ин. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (kpv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (kpv)", () => {
		assert.equal(p.parse("Иоан 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Ин. 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (kpv)", () => {
		const samples = [
			"Иоан 1:1",
			"Ин. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (kpv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (kpv)", () => {
		assert.equal(p.parse("Ап. уджъяс 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Ап.удж. 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (kpv)", () => {
		const samples = [
			"Ап. уджъяс 1:1",
			"Ап.удж. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (kpv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (kpv)", () => {
		assert.equal(p.parse("Рим. 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Римӧ 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (kpv)", () => {
		const samples = [
			"Рим. 1:1",
			"Римӧ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (kpv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (kpv)", () => {
		assert.equal(p.parse("1 Коринфӧ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Коринфӧ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Кор. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (kpv)", () => {
		const samples = [
			"1 Коринфӧ 1:1",
			"1. Коринфӧ 1:1",
			"1Кор. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (kpv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (kpv)", () => {
		assert.equal(p.parse("2 Коринфӧ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Коринфӧ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Кор. 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (kpv)", () => {
		const samples = [
			"2 Коринфӧ 1:1",
			"2. Коринфӧ 1:1",
			"2Кор. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (kpv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (kpv)", () => {
		assert.equal(p.parse("Колосӧ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Кол. 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (kpv)", () => {
		const samples = [
			"Колосӧ 1:1",
			"Кол. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (kpv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (kpv)", () => {
		assert.equal(p.parse("Галатӧ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Гал. 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (kpv)", () => {
		const samples = [
			"Галатӧ 1:1",
			"Гал. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (kpv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (kpv)", () => {
		assert.equal(p.parse("Ефесӧ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Еф. 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (kpv)", () => {
		const samples = [
			"Ефесӧ 1:1",
			"Еф. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (kpv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (kpv)", () => {
		assert.equal(p.parse("Филипӧ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Флп. 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (kpv)", () => {
		const samples = [
			"Филипӧ 1:1",
			"Флп. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (kpv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (kpv)", () => {
		assert.equal(p.parse("1 Фессалоникаӧ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Фессалоникаӧ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Фесс. 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (kpv)", () => {
		const samples = [
			"1 Фессалоникаӧ 1:1",
			"1. Фессалоникаӧ 1:1",
			"1Фесс. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (kpv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (kpv)", () => {
		assert.equal(p.parse("2 Фессалоникаӧ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Фессалоникаӧ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Фесс. 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (kpv)", () => {
		const samples = [
			"2 Фессалоникаӧ 1:1",
			"2. Фессалоникаӧ 1:1",
			"2Фесс. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (kpv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (kpv)", () => {
		assert.equal(p.parse("1 Тимофейлы 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Тимофейлы 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Тим. 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (kpv)", () => {
		const samples = [
			"1 Тимофейлы 1:1",
			"1. Тимофейлы 1:1",
			"1Тим. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (kpv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (kpv)", () => {
		assert.equal(p.parse("2 Тимофейлы 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Тимофейлы 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Тим. 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (kpv)", () => {
		const samples = [
			"2 Тимофейлы 1:1",
			"2. Тимофейлы 1:1",
			"2Тим. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (kpv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (kpv)", () => {
		assert.equal(p.parse("Титлы 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Тит. 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (kpv)", () => {
		const samples = [
			"Титлы 1:1",
			"Тит. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (kpv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (kpv)", () => {
		assert.equal(p.parse("Филимонлы 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Флм. 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (kpv)", () => {
		const samples = [
			"Филимонлы 1:1",
			"Флм. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (kpv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (kpv)", () => {
		assert.equal(p.parse("Еврейяслы 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Евр. 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (kpv)", () => {
		const samples = [
			"Еврейяслы 1:1",
			"Евр. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (kpv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (kpv)", () => {
		assert.equal(p.parse("Яков 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Як. 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (kpv)", () => {
		const samples = [
			"Яков 1:1",
			"Як. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (kpv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (kpv)", () => {
		assert.equal(p.parse("1 Петыр 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Петыр 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Пет. 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (kpv)", () => {
		const samples = [
			"1 Петыр 1:1",
			"1. Петыр 1:1",
			"1Пет. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (kpv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (kpv)", () => {
		assert.equal(p.parse("2 Петыр 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Петыр 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Пет. 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (kpv)", () => {
		const samples = [
			"2 Петыр 1:1",
			"2. Петыр 1:1",
			"2Пет. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (kpv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (kpv)", () => {
		assert.equal(p.parse("Иуда 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (kpv)", () => {
		const samples = [
			"Иуда 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (kpv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (kpv)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Ин. - 3 Иоан").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Ин. – 3 Иоан").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Ин. — 3 Иоан").osis(), "1John.1-3John.1");
	});
});
