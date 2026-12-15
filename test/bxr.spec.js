import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/bxr.js";

describe("Localized book Gen (bxr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (bxr)", () => {
		assert.equal(p.parse("Эхин 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Эх 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (bxr)", () => {
		const samples = [
			"Эхин 1:1",
			"Эх 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (bxr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (bxr)", () => {
		assert.equal(p.parse("Египедһээ гаралга 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Гар 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (bxr)", () => {
		const samples = [
			"Египедһээ гаралга 1:1",
			"Гар 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (bxr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (bxr)", () => {
		assert.equal(p.parse("Левит 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Лев 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (bxr)", () => {
		const samples = [
			"Левит 1:1",
			"Лев 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (bxr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (bxr)", () => {
		assert.equal(p.parse("Тоололго 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Тоо 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (bxr)", () => {
		const samples = [
			"Тоололго 1:1",
			"Тоо 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (bxr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (bxr)", () => {
		assert.equal(p.parse("Гашуудал 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Гаш 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (bxr)", () => {
		const samples = [
			"Гашуудал 1:1",
			"Гаш 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (bxr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (bxr)", () => {
		assert.equal(p.parse("Гэршэлгэ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Гэр 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (bxr)", () => {
		const samples = [
			"Гэршэлгэ 1:1",
			"Гэр 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (bxr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (bxr)", () => {
		assert.equal(p.parse("Хуули дабталга 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Хуу 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (bxr)", () => {
		const samples = [
			"Хуули дабталга 1:1",
			"Хуу 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (bxr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (bxr)", () => {
		assert.equal(p.parse("Нүүнэй Иисүүс 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Нүүн 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (bxr)", () => {
		const samples = [
			"Нүүнэй Иисүүс 1:1",
			"Нүүн 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (bxr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (bxr)", () => {
		assert.equal(p.parse("Ударидагшад 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Уд 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (bxr)", () => {
		const samples = [
			"Ударидагшад 1:1",
			"Уд 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (bxr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (bxr)", () => {
		assert.equal(p.parse("Рүүт 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (bxr)", () => {
		const samples = [
			"Рүүт 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (bxr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (bxr)", () => {
		assert.equal(p.parse("Исай 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Иса 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (bxr)", () => {
		const samples = [
			"Исай 1:1",
			"Иса 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (bxr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (bxr)", () => {
		assert.equal(p.parse("3 Хаан түрэнүүд 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3 Хаан 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (bxr)", () => {
		const samples = [
			"3 Хаан түрэнүүд 1:1",
			"3 Хаан 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (bxr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (bxr)", () => {
		assert.equal(p.parse("4 Хаан түрэнүүд 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4 Хаан 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (bxr)", () => {
		const samples = [
			"4 Хаан түрэнүүд 1:1",
			"4 Хаан 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (bxr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (bxr)", () => {
		assert.equal(p.parse("1 Хаан түрэнүүд 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Хаан 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Хаан түрэнүүд 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Хаан 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (bxr)", () => {
		const samples = [
			"1 Хаан түрэнүүд 1:1",
			"1 Хаан 1:1",
			"1. Хаан түрэнүүд 1:1",
			"1. Хаан 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (bxr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (bxr)", () => {
		assert.equal(p.parse("2 Хаан түрэнүүд 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Хаан 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Хаан түрэнүүд 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Хаан 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (bxr)", () => {
		const samples = [
			"2 Хаан түрэнүүд 1:1",
			"2 Хаан 1:1",
			"2. Хаан түрэнүүд 1:1",
			"2. Хаан 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (bxr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (bxr)", () => {
		assert.equal(p.parse("1 Угай бэшэг 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Уг 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Угай бэшэг 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Уг 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (bxr)", () => {
		const samples = [
			"1 Угай бэшэг 1:1",
			"1 Уг 1:1",
			"1. Угай бэшэг 1:1",
			"1. Уг 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (bxr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (bxr)", () => {
		assert.equal(p.parse("2 Угай бэшэг 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Уг 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Угай бэшэг 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Уг 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (bxr)", () => {
		const samples = [
			"2 Угай бэшэг 1:1",
			"2 Уг 1:1",
			"2. Угай бэшэг 1:1",
			"2. Уг 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (bxr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (bxr)", () => {
		assert.equal(p.parse("Эзраа 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Эзр 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (bxr)", () => {
		const samples = [
			"Эзраа 1:1",
			"Эзр 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (bxr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (bxr)", () => {
		assert.equal(p.parse("Нэхэмьяа 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Нэх 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (bxr)", () => {
		const samples = [
			"Нэхэмьяа 1:1",
			"Нэх 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (bxr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (bxr)", () => {
		assert.equal(p.parse("Эстээр 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Эст 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (bxr)", () => {
		const samples = [
			"Эстээр 1:1",
			"Эст 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (bxr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (bxr)", () => {
		assert.equal(p.parse("Иоов 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (bxr)", () => {
		const samples = [
			"Иоов 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (bxr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (bxr)", () => {
		assert.equal(p.parse("Псалманууд 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Псалм 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Псал 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (bxr)", () => {
		const samples = [
			"Псалманууд 1:1",
			"Псалм 1:1",
			"Псал 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (bxr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (bxr)", () => {
		assert.equal(p.parse("Һургаал 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Һур 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (bxr)", () => {
		const samples = [
			"Һургаал 1:1",
			"Һур 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (bxr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (bxr)", () => {
		assert.equal(p.parse("Экклезиаст 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Экк 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (bxr)", () => {
		const samples = [
			"Экклезиаст 1:1",
			"Экк 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (bxr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (bxr)", () => {
		assert.equal(p.parse("Дуунай дуун 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Дуун 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (bxr)", () => {
		const samples = [
			"Дуунай дуун 1:1",
			"Дуун 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (bxr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (bxr)", () => {
		assert.equal(p.parse("Ерэмияа 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Ер 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (bxr)", () => {
		const samples = [
			"Ерэмияа 1:1",
			"Ер 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (bxr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (bxr)", () => {
		assert.equal(p.parse("Эзэкээл 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Эзэк 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (bxr)", () => {
		const samples = [
			"Эзэкээл 1:1",
			"Эзэк 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (bxr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (bxr)", () => {
		assert.equal(p.parse("Даниил 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Дан 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (bxr)", () => {
		const samples = [
			"Даниил 1:1",
			"Дан 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (bxr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (bxr)", () => {
		assert.equal(p.parse("Һошээ 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Һош 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (bxr)", () => {
		const samples = [
			"Һошээ 1:1",
			"Һош 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (bxr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (bxr)", () => {
		assert.equal(p.parse("Ёһээл 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Ёһ 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (bxr)", () => {
		const samples = [
			"Ёһээл 1:1",
			"Ёһ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (bxr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (bxr)", () => {
		assert.equal(p.parse("Амоос 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Ам 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (bxr)", () => {
		const samples = [
			"Амоос 1:1",
			"Ам 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (bxr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (bxr)", () => {
		assert.equal(p.parse("Авдии 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Авд 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (bxr)", () => {
		const samples = [
			"Авдии 1:1",
			"Авд 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (bxr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (bxr)", () => {
		assert.equal(p.parse("Иона 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Ион 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (bxr)", () => {
		const samples = [
			"Иона 1:1",
			"Ион 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (bxr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (bxr)", () => {
		assert.equal(p.parse("Михей 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Мих 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (bxr)", () => {
		const samples = [
			"Михей 1:1",
			"Мих 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (bxr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (bxr)", () => {
		assert.equal(p.parse("Наум 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (bxr)", () => {
		const samples = [
			"Наум 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (bxr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (bxr)", () => {
		assert.equal(p.parse("Аввакуум 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Авв 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (bxr)", () => {
		const samples = [
			"Аввакуум 1:1",
			"Авв 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (bxr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (bxr)", () => {
		assert.equal(p.parse("Цэпаанияа 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Цэп 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (bxr)", () => {
		const samples = [
			"Цэпаанияа 1:1",
			"Цэп 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (bxr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (bxr)", () => {
		assert.equal(p.parse("Хаггай 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Хаг 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (bxr)", () => {
		const samples = [
			"Хаггай 1:1",
			"Хаг 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (bxr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (bxr)", () => {
		assert.equal(p.parse("Захарияа 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Зах 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (bxr)", () => {
		const samples = [
			"Захарияа 1:1",
			"Зах 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (bxr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (bxr)", () => {
		assert.equal(p.parse("Малаахи 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Мал 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (bxr)", () => {
		const samples = [
			"Малаахи 1:1",
			"Мал 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (bxr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (bxr)", () => {
		assert.equal(p.parse("Матвей 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Мт 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (bxr)", () => {
		const samples = [
			"Матвей 1:1",
			"Мт 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (bxr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (bxr)", () => {
		assert.equal(p.parse("Марк 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Мк 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (bxr)", () => {
		const samples = [
			"Марк 1:1",
			"Мк 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (bxr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (bxr)", () => {
		assert.equal(p.parse("Лука 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Лк 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (bxr)", () => {
		const samples = [
			"Лука 1:1",
			"Лк 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (bxr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (bxr)", () => {
		assert.equal(p.parse("Иоаннай 1-дэхи хандалга 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Ин 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Ин 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (bxr)", () => {
		const samples = [
			"Иоаннай 1-дэхи хандалга 1:1",
			"1 Ин 1:1",
			"1. Ин 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (bxr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (bxr)", () => {
		assert.equal(p.parse("Иоаннай 2-дохи хандалга 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Ин 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Ин 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (bxr)", () => {
		const samples = [
			"Иоаннай 2-дохи хандалга 1:1",
			"2 Ин 1:1",
			"2. Ин 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (bxr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (bxr)", () => {
		assert.equal(p.parse("Иоаннай 3-дахи хандалга 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Ин 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (bxr)", () => {
		const samples = [
			"Иоаннай 3-дахи хандалга 1:1",
			"3 Ин 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (bxr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (bxr)", () => {
		assert.equal(p.parse("Иоанн 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Ин 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (bxr)", () => {
		const samples = [
			"Иоанн 1:1",
			"Ин 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (bxr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (bxr)", () => {
		assert.equal(p.parse("Элшэнэрэй бүтээһэн хэрэгүүд 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Хэрэгүүд 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Хэр 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (bxr)", () => {
		const samples = [
			"Элшэнэрэй бүтээһэн хэрэгүүд 1:1",
			"Хэрэгүүд 1:1",
			"Хэр 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (bxr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (bxr)", () => {
		assert.equal(p.parse("Римэйхиндэ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Рим 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (bxr)", () => {
		const samples = [
			"Римэйхиндэ 1:1",
			"Рим 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (bxr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (bxr)", () => {
		assert.equal(p.parse("1 Кор 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Кор 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Коринфынхидтэ 1-дэхи 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (bxr)", () => {
		const samples = [
			"1 Кор 1:1",
			"1. Кор 1:1",
			"Коринфынхидтэ 1-дэхи 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (bxr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (bxr)", () => {
		assert.equal(p.parse("2 Кор 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Кор 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Коринфынхидтэ 2-дохи 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (bxr)", () => {
		const samples = [
			"2 Кор 1:1",
			"2. Кор 1:1",
			"Коринфынхидтэ 2-дохи 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (bxr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (bxr)", () => {
		assert.equal(p.parse("Колоссынхидтэ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Кол 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (bxr)", () => {
		const samples = [
			"Колоссынхидтэ 1:1",
			"Кол 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (bxr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (bxr)", () => {
		assert.equal(p.parse("Галаадуудта 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Галадуудта 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Гал 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (bxr)", () => {
		const samples = [
			"Галаадуудта 1:1",
			"Галадуудта 1:1",
			"Гал 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (bxr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (bxr)", () => {
		assert.equal(p.parse("Эфесэйхиндэ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Эф 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (bxr)", () => {
		const samples = [
			"Эфесэйхиндэ 1:1",
			"Эф 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (bxr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (bxr)", () => {
		assert.equal(p.parse("Филиппынхидтэ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Флп 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (bxr)", () => {
		const samples = [
			"Филиппынхидтэ 1:1",
			"Флп 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (bxr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (bxr)", () => {
		assert.equal(p.parse("1 Фес 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Фес 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Фессалоникиинхидтэ 1-дэхи 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (bxr)", () => {
		const samples = [
			"1 Фес 1:1",
			"1. Фес 1:1",
			"Фессалоникиинхидтэ 1-дэхи 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (bxr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (bxr)", () => {
		assert.equal(p.parse("2 Фес 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Фес 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Фессалоникиинхидтэ 2-дохи 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (bxr)", () => {
		const samples = [
			"2 Фес 1:1",
			"2. Фес 1:1",
			"Фессалоникиинхидтэ 2-дохи 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (bxr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (bxr)", () => {
		assert.equal(p.parse("1 Тим 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Тим 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Тимофейдэ 1-дэхи 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (bxr)", () => {
		const samples = [
			"1 Тим 1:1",
			"1. Тим 1:1",
			"Тимофейдэ 1-дэхи 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (bxr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (bxr)", () => {
		assert.equal(p.parse("2 Тим 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Тим 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Тимофейдэ 2-дохи 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (bxr)", () => {
		const samples = [
			"2 Тим 1:1",
			"2. Тим 1:1",
			"Тимофейдэ 2-дохи 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (bxr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (bxr)", () => {
		assert.equal(p.parse("Тидтэ 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Тит 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (bxr)", () => {
		const samples = [
			"Тидтэ 1:1",
			"Тит 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (bxr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (bxr)", () => {
		assert.equal(p.parse("Филимондо 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Флм 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (bxr)", () => {
		const samples = [
			"Филимондо 1:1",
			"Флм 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (bxr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (bxr)", () => {
		assert.equal(p.parse("Еврейнүүдтэ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Евр 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (bxr)", () => {
		const samples = [
			"Еврейнүүдтэ 1:1",
			"Евр 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (bxr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (bxr)", () => {
		assert.equal(p.parse("Яковай хандалга 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Як 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (bxr)", () => {
		const samples = [
			"Яковай хандалга 1:1",
			"Як 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (bxr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (bxr)", () => {
		assert.equal(p.parse("1 Пёт 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Пёт 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Пётрой 1-дэхи хандалга 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (bxr)", () => {
		const samples = [
			"1 Пёт 1:1",
			"1. Пёт 1:1",
			"Пётрой 1-дэхи хандалга 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (bxr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (bxr)", () => {
		assert.equal(p.parse("2 Пёт 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Пёт 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Пётрой 2-дохи хандалга 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (bxr)", () => {
		const samples = [
			"2 Пёт 1:1",
			"2. Пёт 1:1",
			"Пётрой 2-дохи хандалга 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (bxr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (bxr)", () => {
		assert.equal(p.parse("Иудын хандалга 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Иуд 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (bxr)", () => {
		const samples = [
			"Иудын хандалга 1:1",
			"Иуд 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (bxr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (bxr)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Иоаннай 1-дэхи хандалга - Иоаннай 3-дахи хандалга").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Иоаннай 1-дэхи хандалга – Иоаннай 3-дахи хандалга").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Иоаннай 1-дэхи хандалга — Иоаннай 3-дахи хандалга").osis(), "1John.1-3John.1");
	});
});
