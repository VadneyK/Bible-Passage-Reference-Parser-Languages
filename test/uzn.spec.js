import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/uzn.js";

describe("Localized book Gen (uzn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (uzn)", () => {
		assert.equal(p.parse("Ibtido 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Ибтидо 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Ibt 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Ибт 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (uzn)", () => {
		const samples = [
			"Ibtido 1:1",
			"Ибтидо 1:1",
			"Ibt 1:1",
			"Ибт 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (uzn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (uzn)", () => {
		assert.equal(p.parse("Chiqish 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Чиқиш 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Chq 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Чқш 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (uzn)", () => {
		const samples = [
			"Chiqish 1:1",
			"Чиқиш 1:1",
			"Chq 1:1",
			"Чқш 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (uzn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (uzn)", () => {
		assert.equal(p.parse("Levilar 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Левилар 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lev 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Лев 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (uzn)", () => {
		const samples = [
			"Levilar 1:1",
			"Левилар 1:1",
			"Lev 1:1",
			"Лев 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (uzn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (uzn)", () => {
		assert.equal(p.parse("Sahroda 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Саҳрода 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Sah 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Саҳ 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (uzn)", () => {
		const samples = [
			"Sahroda 1:1",
			"Саҳрода 1:1",
			"Sah 1:1",
			"Саҳ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (uzn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (uzn)", () => {
		assert.equal(p.parse("Marsiya 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Марсия 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Mrs 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Мрс 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (uzn)", () => {
		const samples = [
			"Marsiya 1:1",
			"Марсия 1:1",
			"Mrs 1:1",
			"Мрс 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (uzn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (uzn)", () => {
		assert.equal(p.parse("Vahiy 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ваҳий 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Vah 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ваҳ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (uzn)", () => {
		const samples = [
			"Vahiy 1:1",
			"Ваҳий 1:1",
			"Vah 1:1",
			"Ваҳ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (uzn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (uzn)", () => {
		assert.equal(p.parse("Qonunlar 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Қонунлар 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Qnlr 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Қнлр 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (uzn)", () => {
		const samples = [
			"Qonunlar 1:1",
			"Қонунлар 1:1",
			"Qnlr 1:1",
			"Қнлр 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (uzn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (uzn)", () => {
		assert.equal(p.parse("Yoshua 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Ysha 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Ёшуа 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (uzn)", () => {
		const samples = [
			"Yoshua 1:1",
			"Ysha 1:1",
			"Ёшуа 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (uzn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (uzn)", () => {
		assert.equal(p.parse("Hakamlar 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Ҳакамлар 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Hak 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Ҳак 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (uzn)", () => {
		const samples = [
			"Hakamlar 1:1",
			"Ҳакамлар 1:1",
			"Hak 1:1",
			"Ҳак 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (uzn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (uzn)", () => {
		assert.equal(p.parse("Rut 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Рут 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (uzn)", () => {
		const samples = [
			"Rut 1:1",
			"Рут 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (uzn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (uzn)", () => {
		assert.equal(p.parse("Ishayo 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isha 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Ишаё 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Иша 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (uzn)", () => {
		const samples = [
			"Ishayo 1:1",
			"Isha 1:1",
			"Ишаё 1:1",
			"Иша 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (uzn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (uzn)", () => {
		assert.equal(p.parse("1Sh 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Шҳ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Shohlar 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Шоҳлар 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Shohlar 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Шоҳлар 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (uzn)", () => {
		const samples = [
			"1Sh 1:1",
			"1Шҳ 1:1",
			"1 Shohlar 1:1",
			"1 Шоҳлар 1:1",
			"1. Shohlar 1:1",
			"1. Шоҳлар 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (uzn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (uzn)", () => {
		assert.equal(p.parse("2Sh 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Шҳ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Shohlar 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Шоҳлар 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Shohlar 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Шоҳлар 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (uzn)", () => {
		const samples = [
			"2Sh 1:1",
			"2Шҳ 1:1",
			"2 Shohlar 1:1",
			"2 Шоҳлар 1:1",
			"2. Shohlar 1:1",
			"2. Шоҳлар 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (uzn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (uzn)", () => {
		assert.equal(p.parse("3 Shohlar 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3 Шоҳлар 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3Sh 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3Шҳ 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (uzn)", () => {
		const samples = [
			"3 Shohlar 1:1",
			"3 Шоҳлар 1:1",
			"3Sh 1:1",
			"3Шҳ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (uzn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (uzn)", () => {
		assert.equal(p.parse("4 Shohlar 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4 Шоҳлар 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4Sh 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4Шҳ 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (uzn)", () => {
		const samples = [
			"4 Shohlar 1:1",
			"4 Шоҳлар 1:1",
			"4Sh 1:1",
			"4Шҳ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (uzn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (uzn)", () => {
		assert.equal(p.parse("1 Solnomalar 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Солномалар 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Solnomalar 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Солномалар 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Sol 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Сол 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (uzn)", () => {
		const samples = [
			"1 Solnomalar 1:1",
			"1 Солномалар 1:1",
			"1. Solnomalar 1:1",
			"1. Солномалар 1:1",
			"1Sol 1:1",
			"1Сол 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (uzn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (uzn)", () => {
		assert.equal(p.parse("2 Solnomalar 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Солномалар 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Solnomalar 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Солномалар 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Sol 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Сол 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (uzn)", () => {
		const samples = [
			"2 Solnomalar 1:1",
			"2 Солномалар 1:1",
			"2. Solnomalar 1:1",
			"2. Солномалар 1:1",
			"2Sol 1:1",
			"2Сол 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (uzn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (uzn)", () => {
		assert.equal(p.parse("Ezra 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Эзра 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (uzn)", () => {
		const samples = [
			"Ezra 1:1",
			"Эзра 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (uzn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (uzn)", () => {
		assert.equal(p.parse("Naximiyo 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Нахимиё 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nax 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Нах 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (uzn)", () => {
		const samples = [
			"Naximiyo 1:1",
			"Нахимиё 1:1",
			"Nax 1:1",
			"Нах 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (uzn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (uzn)", () => {
		assert.equal(p.parse("Ester 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Эстер 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Est 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Эст 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (uzn)", () => {
		const samples = [
			"Ester 1:1",
			"Эстер 1:1",
			"Est 1:1",
			"Эст 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (uzn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (uzn)", () => {
		assert.equal(p.parse("Ayub 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Аюб 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (uzn)", () => {
		const samples = [
			"Ayub 1:1",
			"Аюб 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (uzn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (uzn)", () => {
		assert.equal(p.parse("Zabur 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Забур 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Zab 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Заб 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (uzn)", () => {
		const samples = [
			"Zabur 1:1",
			"Забур 1:1",
			"Zab 1:1",
			"Заб 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (uzn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (uzn)", () => {
		assert.equal(p.parse("Hikmatlar 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Ҳикматлар 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Hik 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Ҳик 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (uzn)", () => {
		const samples = [
			"Hikmatlar 1:1",
			"Ҳикматлар 1:1",
			"Hik 1:1",
			"Ҳик 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (uzn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (uzn)", () => {
		assert.equal(p.parse("Voiz 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Воиз 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (uzn)", () => {
		const samples = [
			"Voiz 1:1",
			"Воиз 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (uzn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (uzn)", () => {
		assert.equal(p.parse("Qoʻshiq 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Қўшиқ 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Qshq 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Қшқ 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (uzn)", () => {
		const samples = [
			"Qoʻshiq 1:1",
			"Қўшиқ 1:1",
			"Qshq 1:1",
			"Қшқ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (uzn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (uzn)", () => {
		assert.equal(p.parse("Yeremiyo 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Еремиё 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Yerm 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Ерм 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (uzn)", () => {
		const samples = [
			"Yeremiyo 1:1",
			"Еремиё 1:1",
			"Yerm 1:1",
			"Ерм 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (uzn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (uzn)", () => {
		assert.equal(p.parse("Hizqiyol 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ҳизқиёл 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Hiz 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ҳиз 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (uzn)", () => {
		const samples = [
			"Hizqiyol 1:1",
			"Ҳизқиёл 1:1",
			"Hiz 1:1",
			"Ҳиз 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (uzn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (uzn)", () => {
		assert.equal(p.parse("Doniyor 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Дониёр 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dnr 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Днр 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (uzn)", () => {
		const samples = [
			"Doniyor 1:1",
			"Дониёр 1:1",
			"Dnr 1:1",
			"Днр 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (uzn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (uzn)", () => {
		assert.equal(p.parse("Xoʻsheya 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Хўшея 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Xsha 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Хшя 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (uzn)", () => {
		const samples = [
			"Xoʻsheya 1:1",
			"Хўшея 1:1",
			"Xsha 1:1",
			"Хшя 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (uzn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (uzn)", () => {
		assert.equal(p.parse("Yoʻel 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Йўэл 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (uzn)", () => {
		const samples = [
			"Yoʻel 1:1",
			"Йўэл 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (uzn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (uzn)", () => {
		assert.equal(p.parse("Amos 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Амос 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (uzn)", () => {
		const samples = [
			"Amos 1:1",
			"Амос 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (uzn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (uzn)", () => {
		assert.equal(p.parse("Obodiyo 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Ободиё 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obd 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Обд 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (uzn)", () => {
		const samples = [
			"Obodiyo 1:1",
			"Ободиё 1:1",
			"Obd 1:1",
			"Обд 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (uzn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (uzn)", () => {
		assert.equal(p.parse("Yunus 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Юнус 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Yun 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Юнс 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (uzn)", () => {
		const samples = [
			"Yunus 1:1",
			"Юнус 1:1",
			"Yun 1:1",
			"Юнс 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (uzn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (uzn)", () => {
		assert.equal(p.parse("Mixo 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Михо 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (uzn)", () => {
		const samples = [
			"Mixo 1:1",
			"Михо 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (uzn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (uzn)", () => {
		assert.equal(p.parse("Noxum 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Нохум 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nox 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Нох 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (uzn)", () => {
		const samples = [
			"Noxum 1:1",
			"Нохум 1:1",
			"Nox 1:1",
			"Нох 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (uzn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (uzn)", () => {
		assert.equal(p.parse("Xabaqquq 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Хабаққуқ 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Xbq 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Хбқ 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (uzn)", () => {
		const samples = [
			"Xabaqquq 1:1",
			"Хабаққуқ 1:1",
			"Xbq 1:1",
			"Хбқ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (uzn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (uzn)", () => {
		assert.equal(p.parse("Zafaniyo 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Зафаниё 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zfn 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Зфн 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (uzn)", () => {
		const samples = [
			"Zafaniyo 1:1",
			"Зафаниё 1:1",
			"Zfn 1:1",
			"Зфн 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (uzn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (uzn)", () => {
		assert.equal(p.parse("Xaggey 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Хаггей 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Xag 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Хаг 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (uzn)", () => {
		const samples = [
			"Xaggey 1:1",
			"Хаггей 1:1",
			"Xag 1:1",
			"Хаг 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (uzn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (uzn)", () => {
		assert.equal(p.parse("Zakariyo 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Закариё 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zkr 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Зкр 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (uzn)", () => {
		const samples = [
			"Zakariyo 1:1",
			"Закариё 1:1",
			"Zkr 1:1",
			"Зкр 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (uzn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (uzn)", () => {
		assert.equal(p.parse("Malaki 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Малаки 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Мал 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (uzn)", () => {
		const samples = [
			"Malaki 1:1",
			"Малаки 1:1",
			"Mal 1:1",
			"Мал 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (uzn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (uzn)", () => {
		assert.equal(p.parse("Matto 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Матто 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Мат 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (uzn)", () => {
		const samples = [
			"Matto 1:1",
			"Матто 1:1",
			"Mat 1:1",
			"Мат 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (uzn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (uzn)", () => {
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Марк 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (uzn)", () => {
		const samples = [
			"Mark 1:1",
			"Марк 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (uzn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (uzn)", () => {
		assert.equal(p.parse("Luqo 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Луқо 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (uzn)", () => {
		const samples = [
			"Luqo 1:1",
			"Луқо 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (uzn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (uzn)", () => {
		assert.equal(p.parse("1Yuh 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1Юҳ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yuhanno 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Юҳанно 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yuhanno 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Юҳанно 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (uzn)", () => {
		const samples = [
			"1Yuh 1:1",
			"1Юҳ 1:1",
			"1 Yuhanno 1:1",
			"1 Юҳанно 1:1",
			"1. Yuhanno 1:1",
			"1. Юҳанно 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (uzn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (uzn)", () => {
		assert.equal(p.parse("2Yuh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2Юҳ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yuhanno 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Юҳанно 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yuhanno 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Юҳанно 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (uzn)", () => {
		const samples = [
			"2Yuh 1:1",
			"2Юҳ 1:1",
			"2 Yuhanno 1:1",
			"2 Юҳанно 1:1",
			"2. Yuhanno 1:1",
			"2. Юҳанно 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (uzn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (uzn)", () => {
		assert.equal(p.parse("3 Yuhanno 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Юҳанно 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Yuh 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Юҳ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (uzn)", () => {
		const samples = [
			"3 Yuhanno 1:1",
			"3 Юҳанно 1:1",
			"3Yuh 1:1",
			"3Юҳ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (uzn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (uzn)", () => {
		assert.equal(p.parse("Yuhanno 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Юҳанно 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yuhn 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Юҳн 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (uzn)", () => {
		const samples = [
			"Yuhanno 1:1",
			"Юҳанно 1:1",
			"Yuhn 1:1",
			"Юҳн 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (uzn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (uzn)", () => {
		assert.equal(p.parse("Havoriylar 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Ҳаворийлар 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Hav 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Ҳав 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (uzn)", () => {
		const samples = [
			"Havoriylar 1:1",
			"Ҳаворийлар 1:1",
			"Hav 1:1",
			"Ҳав 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (uzn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (uzn)", () => {
		assert.equal(p.parse("Rimliklar 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Римликлар 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rim 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Рим 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (uzn)", () => {
		const samples = [
			"Rimliklar 1:1",
			"Римликлар 1:1",
			"Rim 1:1",
			"Рим 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (uzn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (uzn)", () => {
		assert.equal(p.parse("1 Korinfliklar 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Коринфликлар 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korinfliklar 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Коринфликлар 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Кор 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (uzn)", () => {
		const samples = [
			"1 Korinfliklar 1:1",
			"1 Коринфликлар 1:1",
			"1. Korinfliklar 1:1",
			"1. Коринфликлар 1:1",
			"1Kor 1:1",
			"1Кор 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (uzn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (uzn)", () => {
		assert.equal(p.parse("2 Korinfliklar 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Коринфликлар 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korinfliklar 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Коринфликлар 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Кор 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (uzn)", () => {
		const samples = [
			"2 Korinfliklar 1:1",
			"2 Коринфликлар 1:1",
			"2. Korinfliklar 1:1",
			"2. Коринфликлар 1:1",
			"2Kor 1:1",
			"2Кор 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (uzn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (uzn)", () => {
		assert.equal(p.parse("Kolosaliklar 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Колосаликлар 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Кол 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (uzn)", () => {
		const samples = [
			"Kolosaliklar 1:1",
			"Колосаликлар 1:1",
			"Kol 1:1",
			"Кол 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (uzn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (uzn)", () => {
		assert.equal(p.parse("Galatiyaliklar 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Галатияликлар 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Гал 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (uzn)", () => {
		const samples = [
			"Galatiyaliklar 1:1",
			"Галатияликлар 1:1",
			"Gal 1:1",
			"Гал 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (uzn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (uzn)", () => {
		assert.equal(p.parse("Efesliklar 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Эфесликлар 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efs 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Эфс 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (uzn)", () => {
		const samples = [
			"Efesliklar 1:1",
			"Эфесликлар 1:1",
			"Efs 1:1",
			"Эфс 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (uzn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (uzn)", () => {
		assert.equal(p.parse("Filippiliklar 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Филиппиликлар 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Flp 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Флп 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (uzn)", () => {
		const samples = [
			"Filippiliklar 1:1",
			"Филиппиликлар 1:1",
			"Flp 1:1",
			"Флп 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (uzn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (uzn)", () => {
		assert.equal(p.parse("1 Salonikaliklar 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Салоникаликлар 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Salonikaliklar 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Салоникаликлар 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Sal 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Сал 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (uzn)", () => {
		const samples = [
			"1 Salonikaliklar 1:1",
			"1 Салоникаликлар 1:1",
			"1. Salonikaliklar 1:1",
			"1. Салоникаликлар 1:1",
			"1Sal 1:1",
			"1Сал 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (uzn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (uzn)", () => {
		assert.equal(p.parse("2 Salonikaliklar 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Салоникаликлар 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Salonikaliklar 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Салоникаликлар 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Sal 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Сал 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (uzn)", () => {
		const samples = [
			"2 Salonikaliklar 1:1",
			"2 Салоникаликлар 1:1",
			"2. Salonikaliklar 1:1",
			"2. Салоникаликлар 1:1",
			"2Sal 1:1",
			"2Сал 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (uzn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (uzn)", () => {
		assert.equal(p.parse("1 Timoʻtiy 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Тимўтий 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoʻtiy 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Тимўтий 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Тим 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (uzn)", () => {
		const samples = [
			"1 Timoʻtiy 1:1",
			"1 Тимўтий 1:1",
			"1. Timoʻtiy 1:1",
			"1. Тимўтий 1:1",
			"1Tim 1:1",
			"1Тим 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (uzn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (uzn)", () => {
		assert.equal(p.parse("2 Timoʻtiy 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Тимўтий 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoʻtiy 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Тимўтий 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Тим 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (uzn)", () => {
		const samples = [
			"2 Timoʻtiy 1:1",
			"2 Тимўтий 1:1",
			"2. Timoʻtiy 1:1",
			"2. Тимўтий 1:1",
			"2Tim 1:1",
			"2Тим 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (uzn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (uzn)", () => {
		assert.equal(p.parse("Titus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Титус 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Тит 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (uzn)", () => {
		const samples = [
			"Titus 1:1",
			"Титус 1:1",
			"Tit 1:1",
			"Тит 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (uzn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (uzn)", () => {
		assert.equal(p.parse("Filimoʻn 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Филимўн 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Flm 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Флм 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (uzn)", () => {
		const samples = [
			"Filimoʻn 1:1",
			"Филимўн 1:1",
			"Flm 1:1",
			"Флм 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (uzn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (uzn)", () => {
		assert.equal(p.parse("Ibroniylar 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ибронийлар 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ibr 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ибр 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (uzn)", () => {
		const samples = [
			"Ibroniylar 1:1",
			"Ибронийлар 1:1",
			"Ibr 1:1",
			"Ибр 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (uzn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (uzn)", () => {
		assert.equal(p.parse("Yoqub 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yoqb 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Ёқуб 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (uzn)", () => {
		const samples = [
			"Yoqub 1:1",
			"Yoqb 1:1",
			"Ёқуб 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (uzn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (uzn)", () => {
		assert.equal(p.parse("1 Butrus 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Бутрус 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Butrus 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Бутрус 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Btr 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Бтр 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (uzn)", () => {
		const samples = [
			"1 Butrus 1:1",
			"1 Бутрус 1:1",
			"1. Butrus 1:1",
			"1. Бутрус 1:1",
			"1Btr 1:1",
			"1Бтр 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (uzn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (uzn)", () => {
		assert.equal(p.parse("2 Butrus 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Бутрус 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Butrus 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Бутрус 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Btr 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Бтр 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (uzn)", () => {
		const samples = [
			"2 Butrus 1:1",
			"2 Бутрус 1:1",
			"2. Butrus 1:1",
			"2. Бутрус 1:1",
			"2Btr 1:1",
			"2Бтр 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (uzn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (uzn)", () => {
		assert.equal(p.parse("Yahudo 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Яҳудо 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yahd 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Яҳд 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (uzn)", () => {
		const samples = [
			"Yahudo 1:1",
			"Яҳудо 1:1",
			"Yahd 1:1",
			"Яҳд 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (uzn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (uzn)", () => {
		assert.equal(p.parse("Titus 1:1 - 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Titus 1:1 – 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Titus 1:1 — 2").osis(), "Titus.1.1-Titus.1.2");
	});
});
describe("Parser helper should handle chapters (uzn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (uzn)", () => {
		assert.equal(p.parse("Titus 1:1, chapter 2").osis(), "Titus.1.1,Titus.2");
	});
});
describe("Parser helper should handle translations (uzn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle translations (uzn)", () => {
		assert.deepEqual(p.parse("Lev 1 (UZBL)").osis_and_translations(), [["Lev.1","UZBL"]]);
		assert.deepEqual(p.parse("Lev 1 (UZBBC)").osis_and_translations(), [["Lev.1","UZBBC"]]);
	});
});
describe("Parser helper should handle book ranges (uzn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (uzn)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yuh - 3 Yuhanno").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yuh – 3 Yuhanno").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yuh — 3 Yuhanno").osis(), "1John.1-3John.1");
	});
});
