import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/oss.js";

describe("Localized book Gen (oss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (oss)", () => {
		assert.equal(p.parse("Райдиан 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Райд 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (oss)", () => {
		const samples = [
			"Райдиан 1:1",
			"Райд 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (oss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (oss)", () => {
		assert.equal(p.parse("Рацыд 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Рац 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (oss)", () => {
		const samples = [
			"Рацыд 1:1",
			"Рац 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (oss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (oss)", () => {
		assert.equal(p.parse("Левит 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Лев 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (oss)", () => {
		const samples = [
			"Левит 1:1",
			"Лев 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (oss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (oss)", () => {
		assert.equal(p.parse("Нымӕцтӕ 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Ным 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (oss)", () => {
		const samples = [
			"Нымӕцтӕ 1:1",
			"Ным 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (oss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (oss)", () => {
		assert.equal(p.parse("Хъарӕг 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Хъар 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (oss)", () => {
		const samples = [
			"Хъарӕг 1:1",
			"Хъар 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (oss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (oss)", () => {
		assert.equal(p.parse("Ӕргомад 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ӕрг 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (oss)", () => {
		const samples = [
			"Ӕргомад 1:1",
			"Ӕрг 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (oss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (oss)", () => {
		assert.equal(p.parse("Фӕлхатгонд ӕгъдау 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Фӕл 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (oss)", () => {
		const samples = [
			"Фӕлхатгонд ӕгъдау 1:1",
			"Фӕл 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (oss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (oss)", () => {
		assert.equal(p.parse("Нуны фырт Йешуа 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Нун 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (oss)", () => {
		const samples = [
			"Нуны фырт Йешуа 1:1",
			"Нун 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (oss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (oss)", () => {
		assert.equal(p.parse("Фӕтӕгтӕ 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Фӕт 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (oss)", () => {
		const samples = [
			"Фӕтӕгтӕ 1:1",
			"Фӕт 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (oss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (oss)", () => {
		assert.equal(p.parse("Руф 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (oss)", () => {
		const samples = [
			"Руф 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (oss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (oss)", () => {
		assert.equal(p.parse("Исайа 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Ис 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (oss)", () => {
		const samples = [
			"Исайа 1:1",
			"Ис 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (oss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (oss)", () => {
		assert.equal(p.parse("3 Паддзахӕдтӕ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3 Пад 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (oss)", () => {
		const samples = [
			"3 Паддзахӕдтӕ 1:1",
			"3 Пад 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (oss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (oss)", () => {
		assert.equal(p.parse("4 Паддзахӕдтӕ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4 Пад 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (oss)", () => {
		const samples = [
			"4 Паддзахӕдтӕ 1:1",
			"4 Пад 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (oss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (oss)", () => {
		assert.equal(p.parse("1 Паддзахӕдтӕ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Пад 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Паддзахӕдтӕ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Пад 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (oss)", () => {
		const samples = [
			"1 Паддзахӕдтӕ 1:1",
			"1 Пад 1:1",
			"1. Паддзахӕдтӕ 1:1",
			"1. Пад 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (oss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (oss)", () => {
		assert.equal(p.parse("2 Паддзахӕдтӕ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Пад 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Паддзахӕдтӕ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Пад 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (oss)", () => {
		const samples = [
			"2 Паддзахӕдтӕ 1:1",
			"2 Пад 1:1",
			"2. Паддзахӕдтӕ 1:1",
			"2. Пад 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (oss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (oss)", () => {
		assert.equal(p.parse("1 Азфыстытӕ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Азф 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Азфыстытӕ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Азф 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (oss)", () => {
		const samples = [
			"1 Азфыстытӕ 1:1",
			"1 Азф 1:1",
			"1. Азфыстытӕ 1:1",
			"1. Азф 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (oss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (oss)", () => {
		assert.equal(p.parse("2 Азфыстытӕ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Азф 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Азфыстытӕ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Азф 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (oss)", () => {
		const samples = [
			"2 Азфыстытӕ 1:1",
			"2 Азф 1:1",
			"2. Азфыстытӕ 1:1",
			"2. Азф 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (oss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (oss)", () => {
		assert.equal(p.parse("Езра 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Езр 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (oss)", () => {
		const samples = [
			"Езра 1:1",
			"Езр 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (oss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (oss)", () => {
		assert.equal(p.parse("Неемиа 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Неем 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (oss)", () => {
		const samples = [
			"Неемиа 1:1",
			"Неем 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (oss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (oss)", () => {
		assert.equal(p.parse("Естер 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Ест 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (oss)", () => {
		const samples = [
			"Естер 1:1",
			"Ест 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (oss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (oss)", () => {
		assert.equal(p.parse("Иов 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (oss)", () => {
		const samples = [
			"Иов 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (oss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (oss)", () => {
		assert.equal(p.parse("Псаломттӕ 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Псаломтӕ 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Псал 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Пс 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (oss)", () => {
		const samples = [
			"Псаломттӕ 1:1",
			"Псаломтӕ 1:1",
			"Псал 1:1",
			"Пс 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (oss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (oss)", () => {
		assert.equal(p.parse("Ӕмбисӕндтӕ 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Ӕмб 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (oss)", () => {
		const samples = [
			"Ӕмбисӕндтӕ 1:1",
			"Ӕмб 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (oss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (oss)", () => {
		assert.equal(p.parse("Екклесиаст 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Экклесиаст 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Эккл 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Екк 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (oss)", () => {
		const samples = [
			"Екклесиаст 1:1",
			"Экклесиаст 1:1",
			"Эккл 1:1",
			"Екк 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (oss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (oss)", () => {
		assert.equal(p.parse("Зарджыты зарӕг 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Зар 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (oss)", () => {
		const samples = [
			"Зарджыты зарӕг 1:1",
			"Зар 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (oss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (oss)", () => {
		assert.equal(p.parse("Йеремиа 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Йер 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (oss)", () => {
		const samples = [
			"Йеремиа 1:1",
			"Йер 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (oss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (oss)", () => {
		assert.equal(p.parse("Езекиел 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Езек 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (oss)", () => {
		const samples = [
			"Езекиел 1:1",
			"Езек 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (oss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (oss)", () => {
		assert.equal(p.parse("Даниил 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Дан 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (oss)", () => {
		const samples = [
			"Даниил 1:1",
			"Дан 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (oss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (oss)", () => {
		assert.equal(p.parse("Осиа 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Ос 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (oss)", () => {
		const samples = [
			"Осиа 1:1",
			"Ос 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (oss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (oss)", () => {
		assert.equal(p.parse("Иоел 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (oss)", () => {
		const samples = [
			"Иоел 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (oss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (oss)", () => {
		assert.equal(p.parse("Амос 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Ам 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (oss)", () => {
		const samples = [
			"Амос 1:1",
			"Ам 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (oss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (oss)", () => {
		assert.equal(p.parse("Авадиа 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Авад 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (oss)", () => {
		const samples = [
			"Авадиа 1:1",
			"Авад 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (oss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (oss)", () => {
		assert.equal(p.parse("Ионӕ 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (oss)", () => {
		const samples = [
			"Ионӕ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (oss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (oss)", () => {
		assert.equal(p.parse("Михей 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Мих 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (oss)", () => {
		const samples = [
			"Михей 1:1",
			"Мих 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (oss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (oss)", () => {
		assert.equal(p.parse("Наум 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (oss)", () => {
		const samples = [
			"Наум 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (oss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (oss)", () => {
		assert.equal(p.parse("Аввакум 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Авв 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (oss)", () => {
		const samples = [
			"Аввакум 1:1",
			"Авв 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (oss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (oss)", () => {
		assert.equal(p.parse("Софониа 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Соф 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (oss)", () => {
		const samples = [
			"Софониа 1:1",
			"Соф 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (oss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (oss)", () => {
		assert.equal(p.parse("Аггей 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Агг 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (oss)", () => {
		const samples = [
			"Аггей 1:1",
			"Агг 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (oss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (oss)", () => {
		assert.equal(p.parse("Захариа 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Зах 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (oss)", () => {
		const samples = [
			"Захариа 1:1",
			"Зах 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (oss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (oss)", () => {
		assert.equal(p.parse("Малахиа 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Мал 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (oss)", () => {
		const samples = [
			"Малахиа 1:1",
			"Мал 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (oss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (oss)", () => {
		assert.equal(p.parse("Матфей 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Мт 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (oss)", () => {
		const samples = [
			"Матфей 1:1",
			"Мт 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (oss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (oss)", () => {
		assert.equal(p.parse("Марк 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Мк 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (oss)", () => {
		const samples = [
			"Марк 1:1",
			"Мк 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (oss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (oss)", () => {
		assert.equal(p.parse("Лука 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Лк 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (oss)", () => {
		const samples = [
			"Лука 1:1",
			"Лк 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (oss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (oss)", () => {
		assert.equal(p.parse("1 Иоанн 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Ин 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Иоанн 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Ин 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (oss)", () => {
		const samples = [
			"1 Иоанн 1:1",
			"1 Ин 1:1",
			"1. Иоанн 1:1",
			"1. Ин 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (oss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (oss)", () => {
		assert.equal(p.parse("2 Иоанн 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Ин 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Иоанн 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Ин 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (oss)", () => {
		const samples = [
			"2 Иоанн 1:1",
			"2 Ин 1:1",
			"2. Иоанн 1:1",
			"2. Ин 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (oss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (oss)", () => {
		assert.equal(p.parse("3 Иоанн 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Ин 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Иоанн 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Ин 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (oss)", () => {
		const samples = [
			"3 Иоанн 1:1",
			"3 Ин 1:1",
			"3. Иоанн 1:1",
			"3. Ин 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (oss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (oss)", () => {
		assert.equal(p.parse("Иоанн 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Ин 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (oss)", () => {
		const samples = [
			"Иоанн 1:1",
			"Ин 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (oss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (oss)", () => {
		assert.equal(p.parse("Апостолты хъуыддӕгтӕ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Хъуыд 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (oss)", () => {
		const samples = [
			"Апостолты хъуыддӕгтӕ 1:1",
			"Хъуыд 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (oss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (oss)", () => {
		assert.equal(p.parse("Ромӕгтӕм 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Ром 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (oss)", () => {
		const samples = [
			"Ромӕгтӕм 1:1",
			"Ром 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (oss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (oss)", () => {
		assert.equal(p.parse("1 Коринфӕгтӕм 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Кор 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Коринфӕгтӕм 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Кор 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (oss)", () => {
		const samples = [
			"1 Коринфӕгтӕм 1:1",
			"1 Кор 1:1",
			"1. Коринфӕгтӕм 1:1",
			"1. Кор 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (oss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (oss)", () => {
		assert.equal(p.parse("2 Коринфӕгтӕм 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Кор 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Коринфӕгтӕм 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Кор 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (oss)", () => {
		const samples = [
			"2 Коринфӕгтӕм 1:1",
			"2 Кор 1:1",
			"2. Коринфӕгтӕм 1:1",
			"2. Кор 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (oss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (oss)", () => {
		assert.equal(p.parse("Колоссӕгтӕм 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Кол 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (oss)", () => {
		const samples = [
			"Колоссӕгтӕм 1:1",
			"Кол 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (oss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (oss)", () => {
		assert.equal(p.parse("Галатӕгтӕм 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Гал 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (oss)", () => {
		const samples = [
			"Галатӕгтӕм 1:1",
			"Гал 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (oss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (oss)", () => {
		assert.equal(p.parse("Эфесӕгтӕм 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Эф 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (oss)", () => {
		const samples = [
			"Эфесӕгтӕм 1:1",
			"Эф 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (oss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (oss)", () => {
		assert.equal(p.parse("Филиппӕгтӕм 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Флп 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (oss)", () => {
		const samples = [
			"Филиппӕгтӕм 1:1",
			"Флп 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (oss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (oss)", () => {
		assert.equal(p.parse("1 Фессалоникӕгтӕм 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Фес 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Фессалоникӕгтӕм 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Фес 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (oss)", () => {
		const samples = [
			"1 Фессалоникӕгтӕм 1:1",
			"1 Фес 1:1",
			"1. Фессалоникӕгтӕм 1:1",
			"1. Фес 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (oss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (oss)", () => {
		assert.equal(p.parse("2 Фессалоникӕгтӕм 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Фес 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Фессалоникӕгтӕм 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Фес 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (oss)", () => {
		const samples = [
			"2 Фессалоникӕгтӕм 1:1",
			"2 Фес 1:1",
			"2. Фессалоникӕгтӕм 1:1",
			"2. Фес 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (oss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (oss)", () => {
		assert.equal(p.parse("1 Тимофеймӕ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Тим 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Тимофеймӕ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Тим 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (oss)", () => {
		const samples = [
			"1 Тимофеймӕ 1:1",
			"1 Тим 1:1",
			"1. Тимофеймӕ 1:1",
			"1. Тим 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (oss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (oss)", () => {
		assert.equal(p.parse("2 Тимофеймӕ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Тим 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Тимофеймӕ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Тим 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (oss)", () => {
		const samples = [
			"2 Тимофеймӕ 1:1",
			"2 Тим 1:1",
			"2. Тимофеймӕ 1:1",
			"2. Тим 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (oss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (oss)", () => {
		assert.equal(p.parse("Титмӕ 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Тит 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (oss)", () => {
		const samples = [
			"Титмӕ 1:1",
			"Тит 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (oss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (oss)", () => {
		assert.equal(p.parse("Филимонмӕ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Фил 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (oss)", () => {
		const samples = [
			"Филимонмӕ 1:1",
			"Фил 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (oss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (oss)", () => {
		assert.equal(p.parse("Дзуттӕгтӕм 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Дзут 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (oss)", () => {
		const samples = [
			"Дзуттӕгтӕм 1:1",
			"Дзут 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (oss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (oss)", () => {
		assert.equal(p.parse("Йаков 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Йак 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (oss)", () => {
		const samples = [
			"Йаков 1:1",
			"Йак 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (oss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (oss)", () => {
		assert.equal(p.parse("1 Петр 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Пет 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Петр 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Пет 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (oss)", () => {
		const samples = [
			"1 Петр 1:1",
			"1 Пет 1:1",
			"1. Петр 1:1",
			"1. Пет 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (oss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (oss)", () => {
		assert.equal(p.parse("2 Петр 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Пет 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Петр 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Пет 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (oss)", () => {
		const samples = [
			"2 Петр 1:1",
			"2 Пет 1:1",
			"2. Петр 1:1",
			"2. Пет 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (oss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (oss)", () => {
		assert.equal(p.parse("Иудӕ 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (oss)", () => {
		const samples = [
			"Иудӕ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (oss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (oss)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Иоанн - 3 Иоанн").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Иоанн – 3 Иоанн").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Иоанн — 3 Иоанн").osis(), "1John.1-3John.1");
	});
});
