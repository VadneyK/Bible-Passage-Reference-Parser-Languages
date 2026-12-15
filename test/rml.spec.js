import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/rml.js";

describe("Localized book Gen (rml)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (rml)", () => {
		assert.equal(p.parse("Джиибэ́н 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Džiibén 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (rml)", () => {
		const samples = [
			"Джиибэ́н 1:1",
			"Džiibén 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (rml)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (rml)", () => {
		assert.equal(p.parse("Vygiiben 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Выгиибэн 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (rml)", () => {
		const samples = [
			"Vygiiben 1:1",
			"Выгиибэн 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (rml)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (rml)", () => {
		assert.equal(p.parse("Lievito 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Левито 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (rml)", () => {
		const samples = [
			"Lievito 1:1",
			"Левито 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (rml)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (rml)", () => {
		assert.equal(p.parse("Čysly 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Чыслы 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (rml)", () => {
		const samples = [
			"Čysly 1:1",
			"Чыслы 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (rml)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (rml)", () => {
		assert.equal(p.parse("Roiben 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Роибэн 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (rml)", () => {
		const samples = [
			"Roiben 1:1",
			"Роибэн 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (rml)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (rml)", () => {
		assert.equal(p.parse("Сыкадыипэ́н 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Sykadyipén 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Сыкад 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (rml)", () => {
		const samples = [
			"Сыкадыипэ́н 1:1",
			"Sykadyipén 1:1",
			"Сыкад 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (rml)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (rml)", () => {
		assert.equal(p.parse("Яви́р Зако́но 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Javír Zakóno 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (rml)", () => {
		const samples = [
			"Яви́р Зако́но 1:1",
			"Javír Zakóno 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (rml)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (rml)", () => {
		assert.equal(p.parse("Ису́со 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Isúso 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (rml)", () => {
		const samples = [
			"Ису́со 1:1",
			"Isúso 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (rml)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (rml)", () => {
		assert.equal(p.parse("Sendar'jengiri Lylvarí 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Сэндарьенгири Лылвари́ 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Лылвари́ 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (rml)", () => {
		const samples = [
			"Sendar'jengiri Lylvarí 1:1",
			"Сэндарьенгири Лылвари́ 1:1",
			"Лылвари́ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (rml)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (rml)", () => {
		assert.equal(p.parse("Ruta 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Рута 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (rml)", () => {
		const samples = [
			"Ruta 1:1",
			"Рута 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (rml)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (rml)", () => {
		assert.equal(p.parse("Isajos 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Исаёс 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (rml)", () => {
		const samples = [
			"Isajos 1:1",
			"Исаёс 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (rml)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (rml)", () => {
		assert.equal(p.parse("3 Kralip 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3 Кралип 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (rml)", () => {
		const samples = [
			"3 Kralip 1:1",
			"3 Кралип 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (rml)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (rml)", () => {
		assert.equal(p.parse("4 Kralip 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4 Кралип 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (rml)", () => {
		const samples = [
			"4 Kralip 1:1",
			"4 Кралип 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (rml)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (rml)", () => {
		assert.equal(p.parse("1 Kralip 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Кралип 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Kralip 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Кралип 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (rml)", () => {
		const samples = [
			"1 Kralip 1:1",
			"1 Кралип 1:1",
			"1. Kralip 1:1",
			"1. Кралип 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (rml)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (rml)", () => {
		assert.equal(p.parse("2 Kralip 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Кралип 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Kralip 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Кралип 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (rml)", () => {
		const samples = [
			"2 Kralip 1:1",
			"2 Кралип 1:1",
			"2. Kralip 1:1",
			"2. Кралип 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (rml)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (rml)", () => {
		assert.equal(p.parse("1 Paralipomienono 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Паралипоменоно 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Парал 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Paralipomienono 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Паралипоменоно 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Парал 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (rml)", () => {
		const samples = [
			"1 Paralipomienono 1:1",
			"1 Паралипоменоно 1:1",
			"1 Парал 1:1",
			"1. Paralipomienono 1:1",
			"1. Паралипоменоно 1:1",
			"1. Парал 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (rml)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (rml)", () => {
		assert.equal(p.parse("2 Paralipomienono 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Паралипоменоно 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Парал 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Paralipomienono 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Паралипоменоно 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Парал 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (rml)", () => {
		const samples = [
			"2 Paralipomienono 1:1",
			"2 Паралипоменоно 1:1",
			"2 Парал 1:1",
			"2. Paralipomienono 1:1",
			"2. Паралипоменоно 1:1",
			"2. Парал 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (rml)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (rml)", () => {
		assert.equal(p.parse("Jézdra 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Е́здра 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (rml)", () => {
		const samples = [
			"Jézdra 1:1",
			"Е́здра 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (rml)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (rml)", () => {
		assert.equal(p.parse("Nijemíia 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Ниеми́я 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (rml)", () => {
		const samples = [
			"Nijemíia 1:1",
			"Ниеми́я 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (rml)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (rml)", () => {
		assert.equal(p.parse("Ester 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Эстэр 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (rml)", () => {
		const samples = [
			"Ester 1:1",
			"Эстэр 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (rml)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (rml)", () => {
		assert.equal(p.parse("Ио́во 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Ióvo 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (rml)", () => {
		const samples = [
			"Ио́во 1:1",
			"Ióvo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (rml)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (rml)", () => {
		assert.equal(p.parse("Psalmy 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Псалм 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (rml)", () => {
		const samples = [
			"Psalmy 1:1",
			"Псалм 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (rml)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (rml)", () => {
		assert.equal(p.parse("Pritčy 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Притчы 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (rml)", () => {
		const samples = [
			"Pritčy 1:1",
			"Притчы 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (rml)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (rml)", () => {
		assert.equal(p.parse("Ekliesiastos 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Эклес 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (rml)", () => {
		const samples = [
			"Ekliesiastos 1:1",
			"Эклес 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (rml)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (rml)", () => {
		assert.equal(p.parse("Giliengiri Gilý 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Гил 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (rml)", () => {
		const samples = [
			"Giliengiri Gilý 1:1",
			"Гил 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (rml)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (rml)", () => {
		assert.equal(p.parse("Jeriemiéjo 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Ереме́ё 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (rml)", () => {
		const samples = [
			"Jeriemiéjo 1:1",
			"Ереме́ё 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (rml)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (rml)", () => {
		assert.equal(p.parse("Jezekiljo 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Езэкилё 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (rml)", () => {
		const samples = [
			"Jezekiljo 1:1",
			"Езэкилё 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (rml)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (rml)", () => {
		assert.equal(p.parse("Danijéljo 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Дание́лё 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (rml)", () => {
		const samples = [
			"Danijéljo 1:1",
			"Дание́лё 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (rml)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (rml)", () => {
		assert.equal(p.parse("Osija 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Осия 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (rml)", () => {
		const samples = [
			"Osija 1:1",
			"Осия 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (rml)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (rml)", () => {
		assert.equal(p.parse("Ioil 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Иоил 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (rml)", () => {
		const samples = [
			"Ioil 1:1",
			"Иоил 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (rml)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (rml)", () => {
		assert.equal(p.parse("Amoso 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Амосо 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (rml)", () => {
		const samples = [
			"Amoso 1:1",
			"Амосо 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (rml)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (rml)", () => {
		assert.equal(p.parse("Avdijos 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Авдиёс 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (rml)", () => {
		const samples = [
			"Avdijos 1:1",
			"Авдиёс 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (rml)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (rml)", () => {
		assert.equal(p.parse("Jona 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Ёна 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (rml)", () => {
		const samples = [
			"Jona 1:1",
			"Ёна 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (rml)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (rml)", () => {
		assert.equal(p.parse("Mihiejo 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Михеё 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (rml)", () => {
		const samples = [
			"Mihiejo 1:1",
			"Михеё 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (rml)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (rml)", () => {
		assert.equal(p.parse("Naumo 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Наумо 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (rml)", () => {
		const samples = [
			"Naumo 1:1",
			"Наумо 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (rml)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (rml)", () => {
		assert.equal(p.parse("Avakumo 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Авакумо 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (rml)", () => {
		const samples = [
			"Avakumo 1:1",
			"Авакумо 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (rml)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (rml)", () => {
		assert.equal(p.parse("Sofonija 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Софония 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (rml)", () => {
		const samples = [
			"Sofonija 1:1",
			"Софония 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (rml)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (rml)", () => {
		assert.equal(p.parse("Agiejo 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Агеё 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (rml)", () => {
		const samples = [
			"Agiejo 1:1",
			"Агеё 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (rml)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (rml)", () => {
		assert.equal(p.parse("Zahárija 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Заха́рия 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (rml)", () => {
		const samples = [
			"Zahárija 1:1",
			"Заха́рия 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (rml)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (rml)", () => {
		assert.equal(p.parse("Malahiia 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Малахия 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (rml)", () => {
		const samples = [
			"Malahiia 1:1",
			"Малахия 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (rml)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (rml)", () => {
		assert.equal(p.parse("Matfiejo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Матфеё 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (rml)", () => {
		const samples = [
			"Matfiejo 1:1",
			"Матфеё 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (rml)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (rml)", () => {
		assert.equal(p.parse("Marko 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Марко 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (rml)", () => {
		const samples = [
			"Marko 1:1",
			"Марко 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (rml)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (rml)", () => {
		assert.equal(p.parse("Luka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Лука 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (rml)", () => {
		const samples = [
			"Luka 1:1",
			"Лука 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (rml)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (rml)", () => {
		assert.equal(p.parse("1 Ian 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Иан 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Ian 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Иан 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (rml)", () => {
		const samples = [
			"1 Ian 1:1",
			"1 Иан 1:1",
			"1. Ian 1:1",
			"1. Иан 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (rml)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (rml)", () => {
		assert.equal(p.parse("2 Ian 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Иан 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Ian 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Иан 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (rml)", () => {
		const samples = [
			"2 Ian 1:1",
			"2 Иан 1:1",
			"2. Ian 1:1",
			"2. Иан 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (rml)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (rml)", () => {
		assert.equal(p.parse("3 Ian 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Иан 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Ian 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Иан 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (rml)", () => {
		const samples = [
			"3 Ian 1:1",
			"3 Иан 1:1",
			"3. Ian 1:1",
			"3. Иан 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (rml)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (rml)", () => {
		assert.equal(p.parse("Joannostir 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Иа́но 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Iáno 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (rml)", () => {
		const samples = [
			"Joannostir 1:1",
			"Иа́но 1:1",
			"Iáno 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (rml)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (rml)", () => {
		assert.equal(p.parse("Апостолэнгири Буты́ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Apostolengiri Butý 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Буты́ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (rml)", () => {
		const samples = [
			"Апостолэнгири Буты́ 1:1",
			"Apostolengiri Butý 1:1",
			"Буты́ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (rml)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (rml)", () => {
		assert.equal(p.parse("Rimlianenge 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Римлянэнгэ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Римл 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (rml)", () => {
		const samples = [
			"Rimlianenge 1:1",
			"Римлянэнгэ 1:1",
			"Римл 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (rml)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (rml)", () => {
		assert.equal(p.parse("1 Korinfianenge 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Коринфянэнгэ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Коринф 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korinfianenge 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Коринфянэнгэ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Коринф 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (rml)", () => {
		const samples = [
			"1 Korinfianenge 1:1",
			"1 Коринфянэнгэ 1:1",
			"1 Коринф 1:1",
			"1. Korinfianenge 1:1",
			"1. Коринфянэнгэ 1:1",
			"1. Коринф 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (rml)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (rml)", () => {
		assert.equal(p.parse("2 Korinfianenge 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Коринфянэнгэ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Коринф 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korinfianenge 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Коринфянэнгэ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Коринф 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (rml)", () => {
		const samples = [
			"2 Korinfianenge 1:1",
			"2 Коринфянэнгэ 1:1",
			"2 Коринф 1:1",
			"2. Korinfianenge 1:1",
			"2. Коринфянэнгэ 1:1",
			"2. Коринф 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (rml)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (rml)", () => {
		assert.equal(p.parse("Kolosianenge 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Колосянэнгэ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Колос 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (rml)", () => {
		const samples = [
			"Kolosianenge 1:1",
			"Колосянэнгэ 1:1",
			"Колос 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (rml)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (rml)", () => {
		assert.equal(p.parse("Galatenge 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Галатэнгэ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Галат 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (rml)", () => {
		const samples = [
			"Galatenge 1:1",
			"Галатэнгэ 1:1",
			"Галат 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (rml)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (rml)", () => {
		assert.equal(p.parse("Efiesianenge 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Эфесянэнгэ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Эфес 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (rml)", () => {
		const samples = [
			"Efiesianenge 1:1",
			"Эфесянэнгэ 1:1",
			"Эфес 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (rml)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (rml)", () => {
		assert.equal(p.parse("Filipiicenge 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Филипийцэнгэ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Филип 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (rml)", () => {
		const samples = [
			"Filipiicenge 1:1",
			"Филипийцэнгэ 1:1",
			"Филип 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (rml)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (rml)", () => {
		assert.equal(p.parse("1 Fiesalonikiicenge 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Фесалоникийцэнгэ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Фесал 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Fiesalonikiicenge 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Фесалоникийцэнгэ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Фесал 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (rml)", () => {
		const samples = [
			"1 Fiesalonikiicenge 1:1",
			"1 Фесалоникийцэнгэ 1:1",
			"1 Фесал 1:1",
			"1. Fiesalonikiicenge 1:1",
			"1. Фесалоникийцэнгэ 1:1",
			"1. Фесал 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (rml)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (rml)", () => {
		assert.equal(p.parse("2 Fiesalonikiicenge 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Фесалоникийцэнгэ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Фесал 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Fiesalonikiicenge 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Фесалоникийцэнгэ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Фесал 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (rml)", () => {
		const samples = [
			"2 Fiesalonikiicenge 1:1",
			"2 Фесалоникийцэнгэ 1:1",
			"2 Фесал 1:1",
			"2. Fiesalonikiicenge 1:1",
			"2. Фесалоникийцэнгэ 1:1",
			"2. Фесал 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (rml)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (rml)", () => {
		assert.equal(p.parse("1 Ximaske 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Химаскэ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Ximaske 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Химаскэ 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (rml)", () => {
		const samples = [
			"1 Ximaske 1:1",
			"1 Химаскэ 1:1",
			"1. Ximaske 1:1",
			"1. Химаскэ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (rml)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (rml)", () => {
		assert.equal(p.parse("2 Ximaske 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Химаскэ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Ximaske 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Химаскэ 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (rml)", () => {
		const samples = [
			"2 Ximaske 1:1",
			"2 Химаскэ 1:1",
			"2. Ximaske 1:1",
			"2. Химаскэ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (rml)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (rml)", () => {
		assert.equal(p.parse("Titoske 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Титоскэ 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Тито 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (rml)", () => {
		const samples = [
			"Titoske 1:1",
			"Титоскэ 1:1",
			"Тито 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (rml)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (rml)", () => {
		assert.equal(p.parse("Filimon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Филимон 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Филим 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (rml)", () => {
		const samples = [
			"Filimon 1:1",
			"Филимон 1:1",
			"Филим 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (rml)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (rml)", () => {
		assert.equal(p.parse("Judénge 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Юдэ́нгэ 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (rml)", () => {
		const samples = [
			"Judénge 1:1",
			"Юдэ́нгэ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (rml)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (rml)", () => {
		assert.equal(p.parse("Jakov 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Яков 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (rml)", () => {
		const samples = [
			"Jakov 1:1",
			"Яков 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (rml)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (rml)", () => {
		assert.equal(p.parse("1 Petr 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Пэтр 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Petr 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Пэтр 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (rml)", () => {
		const samples = [
			"1 Petr 1:1",
			"1 Пэтр 1:1",
			"1. Petr 1:1",
			"1. Пэтр 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (rml)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (rml)", () => {
		assert.equal(p.parse("2 Petr 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Пэтр 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Petr 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Пэтр 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (rml)", () => {
		const samples = [
			"2 Petr 1:1",
			"2 Пэтр 1:1",
			"2. Petr 1:1",
			"2. Пэтр 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (rml)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (rml)", () => {
		assert.equal(p.parse("Juda 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Юда 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (rml)", () => {
		const samples = [
			"Juda 1:1",
			"Юда 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (rml)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (rml)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Ian - 3 Ian").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Ian – 3 Ian").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Ian — 3 Ian").osis(), "1John.1-3John.1");
	});
});
