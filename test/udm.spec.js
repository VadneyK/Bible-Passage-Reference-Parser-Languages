import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/udm.js";

describe("Localized book Gen (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (udm)", () => {
		assert.equal(p.parse("Улон-вылон 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Ул.-выл. 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (udm)", () => {
		const samples = [
			"Улон-вылон 1:1",
			"Ул.-выл. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (udm)", () => {
		assert.equal(p.parse("Потон 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Пот. 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (udm)", () => {
		const samples = [
			"Потон 1:1",
			"Пот. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (udm)", () => {
		assert.equal(p.parse("Левит 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Лев. 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (udm)", () => {
		const samples = [
			"Левит 1:1",
			"Лев. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (udm)", () => {
		assert.equal(p.parse("Лыдпусъёс 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Лыд. 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (udm)", () => {
		const samples = [
			"Лыдпусъёс 1:1",
			"Лыд. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (udm)", () => {
		assert.equal(p.parse("Сӥрах 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Сӥр. 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (udm)", () => {
		const samples = [
			"Сӥрах 1:1",
			"Сӥр. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (udm)", () => {
		assert.equal(p.parse("Соломонлэн Визьлык книгаез 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Визьл. 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (udm)", () => {
		const samples = [
			"Соломонлэн Визьлык книгаез 1:1",
			"Визьл. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (udm)", () => {
		assert.equal(p.parse("Иеремиялэн бӧрдонэз 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Бӧрд. 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (udm)", () => {
		const samples = [
			"Иеремиялэн бӧрдонэз 1:1",
			"Бӧрд. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book EpJer (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: EpJer (udm)", () => {
		assert.equal(p.parse("Иеремиялэн ыстэм гожтэтэз 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("И.гож. 1:1").osis(), "EpJer.1.1");
	});
	it("should report the position of the whole reference: EpJer (udm)", () => {
		const samples = [
			"Иеремиялэн ыстэм гожтэтэз 1:1",
			"И.гож. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (udm)", () => {
		assert.equal(p.parse("Усьтӥськон 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Усьт. 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (udm)", () => {
		const samples = [
			"Усьтӥськон 1:1",
			"Усьт. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (udm)", () => {
		assert.equal(p.parse("Кыкетӥ Закон 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("2Зак. 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (udm)", () => {
		const samples = [
			"Кыкетӥ Закон 1:1",
			"2Зак. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (udm)", () => {
		assert.equal(p.parse("Иисус Навин 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Нав. 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (udm)", () => {
		const samples = [
			"Иисус Навин 1:1",
			"Нав. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (udm)", () => {
		assert.equal(p.parse("Судьяос 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Суд. 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (udm)", () => {
		const samples = [
			"Судьяос 1:1",
			"Суд. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (udm)", () => {
		assert.equal(p.parse("Руф. 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Руфь 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (udm)", () => {
		const samples = [
			"Руф. 1:1",
			"Руфь 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Esd (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Esd (udm)", () => {
		assert.equal(p.parse("Ездралэн 2-тӥ книгаез 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("2Езд. 1:1").osis(), "1Esd.1.1");
	});
	it("should report the position of the whole reference: 1Esd (udm)", () => {
		const samples = [
			"Ездралэн 2-тӥ книгаез 1:1",
			"2Езд. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Esd (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Esd (udm)", () => {
		assert.equal(p.parse("Ездралэн 3-тӥ книгаез 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("3Езд. 1:1").osis(), "2Esd.1.1");
	});
	it("should report the position of the whole reference: 2Esd (udm)", () => {
		const samples = [
			"Ездралэн 3-тӥ книгаез 1:1",
			"3Езд. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (udm)", () => {
		assert.equal(p.parse("Исаия 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Ис. 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (udm)", () => {
		const samples = [
			"Исаия 1:1",
			"Ис. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (udm)", () => {
		assert.equal(p.parse("Экс. 1-тӥ книгазы 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Экс. 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (udm)", () => {
		const samples = [
			"Экс. 1-тӥ книгазы 1:1",
			"1Экс. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (udm)", () => {
		assert.equal(p.parse("Экс. 2-тӥ книгазы 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Экс. 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (udm)", () => {
		const samples = [
			"Экс. 2-тӥ книгазы 1:1",
			"2Экс. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (udm)", () => {
		assert.equal(p.parse("Экс. 3-тӥ книгазы 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3Экс. 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (udm)", () => {
		const samples = [
			"Экс. 3-тӥ книгазы 1:1",
			"3Экс. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (udm)", () => {
		assert.equal(p.parse("Экс. 4-тӥ книгазы 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4Экс. 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (udm)", () => {
		const samples = [
			"Экс. 4-тӥ книгазы 1:1",
			"4Экс. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (udm)", () => {
		assert.equal(p.parse("1 Паралипоменон 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Паралипоменон 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Пар. 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (udm)", () => {
		const samples = [
			"1 Паралипоменон 1:1",
			"1. Паралипоменон 1:1",
			"1Пар. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (udm)", () => {
		assert.equal(p.parse("2 Паралипоменон 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Паралипоменон 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Пар. 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (udm)", () => {
		const samples = [
			"2 Паралипоменон 1:1",
			"2. Паралипоменон 1:1",
			"2Пар. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (udm)", () => {
		assert.equal(p.parse("Ездра 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Езд. 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (udm)", () => {
		const samples = [
			"Ездра 1:1",
			"Езд. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (udm)", () => {
		assert.equal(p.parse("Неемия 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Неем. 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (udm)", () => {
		const samples = [
			"Неемия 1:1",
			"Неем. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (udm)", () => {
		assert.equal(p.parse("Есфирь 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Есф. 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (udm)", () => {
		const samples = [
			"Есфирь 1:1",
			"Есф. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (udm)", () => {
		assert.equal(p.parse("Иов 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (udm)", () => {
		const samples = [
			"Иов 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (udm)", () => {
		assert.equal(p.parse("Псалтирь 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Пс. 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (udm)", () => {
		const samples = [
			"Псалтирь 1:1",
			"Пс. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (udm)", () => {
		assert.equal(p.parse("Мадёнъёс 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Мад. 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (udm)", () => {
		const samples = [
			"Мадёнъёс 1:1",
			"Мад. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (udm)", () => {
		assert.equal(p.parse("Екклесиаст 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Еккл. 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (udm)", () => {
		const samples = [
			"Екклесиаст 1:1",
			"Еккл. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (udm)", () => {
		assert.equal(p.parse("Кырӟанъёс пӧлысь кырӟан 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Кырӟ. 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (udm)", () => {
		const samples = [
			"Кырӟанъёс пӧлысь кырӟан 1:1",
			"Кырӟ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (udm)", () => {
		assert.equal(p.parse("Иеремия 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Иер. 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (udm)", () => {
		const samples = [
			"Иеремия 1:1",
			"Иер. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (udm)", () => {
		assert.equal(p.parse("Иезекииль 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Иез. 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (udm)", () => {
		const samples = [
			"Иезекииль 1:1",
			"Иез. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (udm)", () => {
		assert.equal(p.parse("Даниил 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Дан. 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (udm)", () => {
		const samples = [
			"Даниил 1:1",
			"Дан. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (udm)", () => {
		assert.equal(p.parse("Осия 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Ос. 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (udm)", () => {
		const samples = [
			"Осия 1:1",
			"Ос. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (udm)", () => {
		assert.equal(p.parse("Иоил. 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Иоиль 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (udm)", () => {
		const samples = [
			"Иоил. 1:1",
			"Иоиль 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (udm)", () => {
		assert.equal(p.parse("Амос 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Ам. 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (udm)", () => {
		const samples = [
			"Амос 1:1",
			"Ам. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (udm)", () => {
		assert.equal(p.parse("Авдия 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Авд. 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (udm)", () => {
		const samples = [
			"Авдия 1:1",
			"Авд. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (udm)", () => {
		assert.equal(p.parse("Ион. 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Иона 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (udm)", () => {
		const samples = [
			"Ион. 1:1",
			"Иона 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (udm)", () => {
		assert.equal(p.parse("Михей 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Мих. 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (udm)", () => {
		const samples = [
			"Михей 1:1",
			"Мих. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (udm)", () => {
		assert.equal(p.parse("Наум 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (udm)", () => {
		const samples = [
			"Наум 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (udm)", () => {
		assert.equal(p.parse("Аввакум 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Авв. 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (udm)", () => {
		const samples = [
			"Аввакум 1:1",
			"Авв. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (udm)", () => {
		assert.equal(p.parse("Софония 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Соф. 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (udm)", () => {
		const samples = [
			"Софония 1:1",
			"Соф. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (udm)", () => {
		assert.equal(p.parse("Аггей 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Агг. 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (udm)", () => {
		const samples = [
			"Аггей 1:1",
			"Агг. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (udm)", () => {
		assert.equal(p.parse("Захария 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Зах. 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (udm)", () => {
		const samples = [
			"Захария 1:1",
			"Зах. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (udm)", () => {
		assert.equal(p.parse("Малакия 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Мал. 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (udm)", () => {
		const samples = [
			"Малакия 1:1",
			"Мал. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (udm)", () => {
		assert.equal(p.parse("Матфей 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Мф. 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (udm)", () => {
		const samples = [
			"Матфей 1:1",
			"Мф. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (udm)", () => {
		assert.equal(p.parse("Марк 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Мк. 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (udm)", () => {
		const samples = [
			"Марк 1:1",
			"Мк. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (udm)", () => {
		assert.equal(p.parse("Лука 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Лк. 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (udm)", () => {
		const samples = [
			"Лука 1:1",
			"Лк. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (udm)", () => {
		assert.equal(p.parse("1Ин. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Иоанн 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Иоанн 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (udm)", () => {
		const samples = [
			"1Ин. 1:1",
			"1 Иоанн 1:1",
			"1. Иоанн 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (udm)", () => {
		assert.equal(p.parse("2Ин. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Иоанн 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Иоанн 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (udm)", () => {
		const samples = [
			"2Ин. 1:1",
			"2 Иоанн 1:1",
			"2. Иоанн 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (udm)", () => {
		assert.equal(p.parse("3 Иоанн 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Ин. 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (udm)", () => {
		const samples = [
			"3 Иоанн 1:1",
			"3Ин. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (udm)", () => {
		assert.equal(p.parse("Иоанн 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Ин. 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (udm)", () => {
		const samples = [
			"Иоанн 1:1",
			"Ин. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (udm)", () => {
		assert.equal(p.parse("Апостолъёслэн ужъёссы 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Ап.уж. 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (udm)", () => {
		const samples = [
			"Апостолъёслэн ужъёссы 1:1",
			"Ап.уж. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (udm)", () => {
		assert.equal(p.parse("Римын улӥсьёслы 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Рим. 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (udm)", () => {
		const samples = [
			"Римын улӥсьёслы 1:1",
			"Рим. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (udm)", () => {
		assert.equal(p.parse("1 Коринфын улӥсьёслы 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Коринфын улӥсьёслы 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Кор. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (udm)", () => {
		const samples = [
			"1 Коринфын улӥсьёслы 1:1",
			"1. Коринфын улӥсьёслы 1:1",
			"1Кор. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (udm)", () => {
		assert.equal(p.parse("2 Коринфын улӥсьёслы 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Коринфын улӥсьёслы 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Кор. 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (udm)", () => {
		const samples = [
			"2 Коринфын улӥсьёслы 1:1",
			"2. Коринфын улӥсьёслы 1:1",
			"2Кор. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (udm)", () => {
		assert.equal(p.parse("Колоссыын улӥсьёслы 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Кол. 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (udm)", () => {
		const samples = [
			"Колоссыын улӥсьёслы 1:1",
			"Кол. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (udm)", () => {
		assert.equal(p.parse("Галатияын улӥсьёслы 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Гал. 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (udm)", () => {
		const samples = [
			"Галатияын улӥсьёслы 1:1",
			"Гал. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (udm)", () => {
		assert.equal(p.parse("Ефесын улӥсьёслы 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Еф. 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (udm)", () => {
		const samples = [
			"Ефесын улӥсьёслы 1:1",
			"Еф. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (udm)", () => {
		assert.equal(p.parse("Филиппыын улӥсьёслы 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Фил. 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (udm)", () => {
		const samples = [
			"Филиппыын улӥсьёслы 1:1",
			"Фил. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (udm)", () => {
		assert.equal(p.parse("1 Фессалоникаын улӥсьёслы 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Фессалоникаын улӥсьёслы 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Фес. 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (udm)", () => {
		const samples = [
			"1 Фессалоникаын улӥсьёслы 1:1",
			"1. Фессалоникаын улӥсьёслы 1:1",
			"1Фес. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (udm)", () => {
		assert.equal(p.parse("2 Фессалоникаын улӥсьёслы 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Фессалоникаын улӥсьёслы 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Фес. 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (udm)", () => {
		const samples = [
			"2 Фессалоникаын улӥсьёслы 1:1",
			"2. Фессалоникаын улӥсьёслы 1:1",
			"2Фес. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (udm)", () => {
		assert.equal(p.parse("1 Тимофейлы 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Тимофейлы 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Тим. 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (udm)", () => {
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
describe("Localized book 2Tim (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (udm)", () => {
		assert.equal(p.parse("2 Тимофейлы 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Тимофейлы 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Тим. 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (udm)", () => {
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
describe("Localized book Titus (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (udm)", () => {
		assert.equal(p.parse("Титлы 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Тит. 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (udm)", () => {
		const samples = [
			"Титлы 1:1",
			"Тит. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (udm)", () => {
		assert.equal(p.parse("Филимонлы 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Филим. 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (udm)", () => {
		const samples = [
			"Филимонлы 1:1",
			"Филим. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (udm)", () => {
		assert.equal(p.parse("Еврейёслы 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Евр. 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (udm)", () => {
		const samples = [
			"Еврейёслы 1:1",
			"Евр. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (udm)", () => {
		assert.equal(p.parse("Иаков 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Иак. 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (udm)", () => {
		const samples = [
			"Иаков 1:1",
			"Иак. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (udm)", () => {
		assert.equal(p.parse("1 Петр 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Петр 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Пет. 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (udm)", () => {
		const samples = [
			"1 Петр 1:1",
			"1. Петр 1:1",
			"1Пет. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (udm)", () => {
		assert.equal(p.parse("2 Петр 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Петр 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Пет. 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (udm)", () => {
		const samples = [
			"2 Петр 1:1",
			"2. Петр 1:1",
			"2Пет. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (udm)", () => {
		assert.equal(p.parse("Иуд. 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Иуда 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (udm)", () => {
		const samples = [
			"Иуд. 1:1",
			"Иуда 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (udm)", () => {
		assert.equal(p.parse("Товит 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Тов. 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (udm)", () => {
		const samples = [
			"Товит 1:1",
			"Тов. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (udm)", () => {
		assert.equal(p.parse("Иудифь 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("И-фь 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (udm)", () => {
		const samples = [
			"Иудифь 1:1",
			"И-фь 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (udm)", () => {
		assert.equal(p.parse("Варух 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Вар. 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (udm)", () => {
		const samples = [
			"Варух 1:1",
			"Вар. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (udm)", () => {
		assert.equal(p.parse("Маккавейёслэн 1-тӥ книгазы 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1Макк. 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (udm)", () => {
		const samples = [
			"Маккавейёслэн 1-тӥ книгазы 1:1",
			"1Макк. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (udm)", () => {
		assert.equal(p.parse("Маккавейёслэн 2-тӥ книгазы 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2Макк. 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (udm)", () => {
		const samples = [
			"Маккавейёслэн 2-тӥ книгазы 1:1",
			"2Макк. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3Macc (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3Macc (udm)", () => {
		assert.equal(p.parse("Маккавейёслэн 3-тӥ книгазы 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3Макк. 1:1").osis(), "3Macc.1.1");
	});
	it("should report the position of the whole reference: 3Macc (udm)", () => {
		const samples = [
			"Маккавейёслэн 3-тӥ книгазы 1:1",
			"3Макк. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (udm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (udm)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Ин. - 3 Иоанн").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Ин. – 3 Иоанн").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Ин. — 3 Иоанн").osis(), "1John.1-3John.1");
	});
});
