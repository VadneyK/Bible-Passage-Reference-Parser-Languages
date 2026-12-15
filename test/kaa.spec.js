import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/kaa.js";

describe("Localized book Gen (kaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (kaa)", () => {
		assert.equal(p.parse("Jaratılıs 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Жаратылыс 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Jar 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Жар 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (kaa)", () => {
		const samples = [
			"Jaratılıs 1:1",
			"Жаратылыс 1:1",
			"Jar 1:1",
			"Жар 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (kaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (kaa)", () => {
		assert.equal(p.parse("Shıǵıw 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Шығыў 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Shıǵ 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Шығ 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (kaa)", () => {
		const samples = [
			"Shıǵıw 1:1",
			"Шығыў 1:1",
			"Shıǵ 1:1",
			"Шығ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (kaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (kaa)", () => {
		assert.equal(p.parse("Lebiyliler 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Лебийлилер 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Leb 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Леб 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (kaa)", () => {
		const samples = [
			"Lebiyliler 1:1",
			"Лебийлилер 1:1",
			"Leb 1:1",
			"Леб 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (kaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (kaa)", () => {
		assert.equal(p.parse("Sanlar 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Санлар 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("San 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Сан 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (kaa)", () => {
		const samples = [
			"Sanlar 1:1",
			"Санлар 1:1",
			"San 1:1",
			"Сан 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (kaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (kaa)", () => {
		assert.equal(p.parse("Joqlaw 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Жоқлаў 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Joq 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Жоқ 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (kaa)", () => {
		const samples = [
			"Joqlaw 1:1",
			"Жоқлаў 1:1",
			"Joq 1:1",
			"Жоқ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (kaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (kaa)", () => {
		assert.equal(p.parse("Ayan 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Аян 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (kaa)", () => {
		const samples = [
			"Ayan 1:1",
			"Аян 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (kaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (kaa)", () => {
		assert.equal(p.parse("Nızamnıń qaytalanıwı 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Нызамның қайталаныўы 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Nzm 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Нзм 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (kaa)", () => {
		const samples = [
			"Nızamnıń qaytalanıwı 1:1",
			"Нызамның қайталаныўы 1:1",
			"Nzm 1:1",
			"Нзм 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (kaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (kaa)", () => {
		assert.equal(p.parse("Eshua 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Eshu 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Ешуа 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Ешу 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (kaa)", () => {
		const samples = [
			"Eshua 1:1",
			"Eshu 1:1",
			"Ешуа 1:1",
			"Ешу 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (kaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (kaa)", () => {
		assert.equal(p.parse("Biyler 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Бийлер 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Biy 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Бий 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (kaa)", () => {
		const samples = [
			"Biyler 1:1",
			"Бийлер 1:1",
			"Biy 1:1",
			"Бий 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (kaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (kaa)", () => {
		assert.equal(p.parse("Rut 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Рут 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (kaa)", () => {
		const samples = [
			"Rut 1:1",
			"Рут 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (kaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (kaa)", () => {
		assert.equal(p.parse("Iyshaya 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Ийшая 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Iysh 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Ийш 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (kaa)", () => {
		const samples = [
			"Iyshaya 1:1",
			"Ийшая 1:1",
			"Iysh 1:1",
			"Ийш 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (kaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (kaa)", () => {
		assert.equal(p.parse("1Pat 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Пат 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Patshalar 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Патшалар 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Patshalar 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Патшалар 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (kaa)", () => {
		const samples = [
			"1Pat 1:1",
			"1Пат 1:1",
			"1 Patshalar 1:1",
			"1 Патшалар 1:1",
			"1. Patshalar 1:1",
			"1. Патшалар 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (kaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (kaa)", () => {
		assert.equal(p.parse("2Pat 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Пат 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Patshalar 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Патшалар 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Patshalar 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Патшалар 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (kaa)", () => {
		const samples = [
			"2Pat 1:1",
			"2Пат 1:1",
			"2 Patshalar 1:1",
			"2 Патшалар 1:1",
			"2. Patshalar 1:1",
			"2. Патшалар 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (kaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (kaa)", () => {
		assert.equal(p.parse("3 Patshalar 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3 Патшалар 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3Pat 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3Пат 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (kaa)", () => {
		const samples = [
			"3 Patshalar 1:1",
			"3 Патшалар 1:1",
			"3Pat 1:1",
			"3Пат 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (kaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (kaa)", () => {
		assert.equal(p.parse("4 Patshalar 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4 Патшалар 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4Pat 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4Пат 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (kaa)", () => {
		const samples = [
			"4 Patshalar 1:1",
			"4 Патшалар 1:1",
			"4Pat 1:1",
			"4Пат 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (kaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (kaa)", () => {
		assert.equal(p.parse("1 Jılnama 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Жылнама 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Jılnama 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Жылнама 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Jln 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Жлн 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (kaa)", () => {
		const samples = [
			"1 Jılnama 1:1",
			"1 Жылнама 1:1",
			"1. Jılnama 1:1",
			"1. Жылнама 1:1",
			"1Jln 1:1",
			"1Жлн 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (kaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (kaa)", () => {
		assert.equal(p.parse("2 Jılnama 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Жылнама 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Jılnama 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Жылнама 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Jln 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Жлн 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (kaa)", () => {
		const samples = [
			"2 Jılnama 1:1",
			"2 Жылнама 1:1",
			"2. Jılnama 1:1",
			"2. Жылнама 1:1",
			"2Jln 1:1",
			"2Жлн 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (kaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (kaa)", () => {
		assert.equal(p.parse("Ezra 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Эзра 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezr 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Эзр 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (kaa)", () => {
		const samples = [
			"Ezra 1:1",
			"Эзра 1:1",
			"Ezr 1:1",
			"Эзр 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (kaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (kaa)", () => {
		assert.equal(p.parse("Nexemiya 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Нехемия 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nxm 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Нхм 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (kaa)", () => {
		const samples = [
			"Nexemiya 1:1",
			"Нехемия 1:1",
			"Nxm 1:1",
			"Нхм 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (kaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (kaa)", () => {
		assert.equal(p.parse("Ester 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Эстер 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Est 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Эст 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (kaa)", () => {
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
describe("Localized book Job (kaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (kaa)", () => {
		assert.equal(p.parse("Ayup 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Аюп 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (kaa)", () => {
		const samples = [
			"Ayup 1:1",
			"Аюп 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (kaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (kaa)", () => {
		assert.equal(p.parse("Zabur 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Забур 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Zab 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Заб 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (kaa)", () => {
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
describe("Localized book Prov (kaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (kaa)", () => {
		assert.equal(p.parse("Hikmetler 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Ҳикметлер 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Hkm 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Ҳкм 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (kaa)", () => {
		const samples = [
			"Hikmetler 1:1",
			"Ҳикметлер 1:1",
			"Hkm 1:1",
			"Ҳкм 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (kaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (kaa)", () => {
		assert.equal(p.parse("Wazshı 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ўазшы 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Waz 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ўаз 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (kaa)", () => {
		const samples = [
			"Wazshı 1:1",
			"Ўазшы 1:1",
			"Waz 1:1",
			"Ўаз 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (kaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (kaa)", () => {
		assert.equal(p.parse("Qosıqlar qosıǵı 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Қосықлар қосығы 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Qsq 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Қсқ 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (kaa)", () => {
		const samples = [
			"Qosıqlar qosıǵı 1:1",
			"Қосықлар қосығы 1:1",
			"Qsq 1:1",
			"Қсқ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (kaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (kaa)", () => {
		assert.equal(p.parse("Eremiya 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Еремия 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Erm 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Ерм 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (kaa)", () => {
		const samples = [
			"Eremiya 1:1",
			"Еремия 1:1",
			"Erm 1:1",
			"Ерм 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (kaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (kaa)", () => {
		assert.equal(p.parse("Ezekiel 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Езекиел 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezk 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Езк 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (kaa)", () => {
		const samples = [
			"Ezekiel 1:1",
			"Езекиел 1:1",
			"Ezk 1:1",
			"Езк 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (kaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (kaa)", () => {
		assert.equal(p.parse("Daniel 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Даниел 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Дан 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (kaa)", () => {
		const samples = [
			"Daniel 1:1",
			"Даниел 1:1",
			"Dan 1:1",
			"Дан 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (kaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (kaa)", () => {
		assert.equal(p.parse("Hoshea 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Ҳошеа 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hosh 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Ҳош 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (kaa)", () => {
		const samples = [
			"Hoshea 1:1",
			"Ҳошеа 1:1",
			"Hosh 1:1",
			"Ҳош 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (kaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (kaa)", () => {
		assert.equal(p.parse("Ioel 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Иоел 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Iol 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Иол 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (kaa)", () => {
		const samples = [
			"Ioel 1:1",
			"Иоел 1:1",
			"Iol 1:1",
			"Иол 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (kaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (kaa)", () => {
		assert.equal(p.parse("Amos 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Амос 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amo 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Амо 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (kaa)", () => {
		const samples = [
			"Amos 1:1",
			"Амос 1:1",
			"Amo 1:1",
			"Амо 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (kaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (kaa)", () => {
		assert.equal(p.parse("Obadiya 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Обадия 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obd 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Обд 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (kaa)", () => {
		const samples = [
			"Obadiya 1:1",
			"Обадия 1:1",
			"Obd 1:1",
			"Обд 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (kaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (kaa)", () => {
		assert.equal(p.parse("Yunus 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Yuns 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Юнус 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Юнс 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (kaa)", () => {
		const samples = [
			"Yunus 1:1",
			"Yuns 1:1",
			"Юнус 1:1",
			"Юнс 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (kaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (kaa)", () => {
		assert.equal(p.parse("Mixa 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Миха 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mix 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Мих 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (kaa)", () => {
		const samples = [
			"Mixa 1:1",
			"Миха 1:1",
			"Mix 1:1",
			"Мих 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (kaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (kaa)", () => {
		assert.equal(p.parse("Naxum 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Нахум 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nax 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Нах 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (kaa)", () => {
		const samples = [
			"Naxum 1:1",
			"Нахум 1:1",
			"Nax 1:1",
			"Нах 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (kaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (kaa)", () => {
		assert.equal(p.parse("Xabaqquq 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Хабаққуқ 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Xab 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Хаб 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (kaa)", () => {
		const samples = [
			"Xabaqquq 1:1",
			"Хабаққуқ 1:1",
			"Xab 1:1",
			"Хаб 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (kaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (kaa)", () => {
		assert.equal(p.parse("Sefaniya 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Сефания 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sef 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Сеф 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (kaa)", () => {
		const samples = [
			"Sefaniya 1:1",
			"Сефания 1:1",
			"Sef 1:1",
			"Сеф 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (kaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (kaa)", () => {
		assert.equal(p.parse("Xaggay 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Хаггай 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Xag 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Хаг 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (kaa)", () => {
		const samples = [
			"Xaggay 1:1",
			"Хаггай 1:1",
			"Xag 1:1",
			"Хаг 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (kaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (kaa)", () => {
		assert.equal(p.parse("Zexariya 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Зехария 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zxr 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Зхр 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (kaa)", () => {
		const samples = [
			"Zexariya 1:1",
			"Зехария 1:1",
			"Zxr 1:1",
			"Зхр 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (kaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (kaa)", () => {
		assert.equal(p.parse("Malaxiya 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Малахия 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Мал 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (kaa)", () => {
		const samples = [
			"Malaxiya 1:1",
			"Малахия 1:1",
			"Mal 1:1",
			"Мал 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (kaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (kaa)", () => {
		assert.equal(p.parse("Matta 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Матта 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Мат 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (kaa)", () => {
		const samples = [
			"Matta 1:1",
			"Матта 1:1",
			"Mat 1:1",
			"Мат 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (kaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (kaa)", () => {
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Марк 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mrk 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Мрк 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (kaa)", () => {
		const samples = [
			"Mark 1:1",
			"Марк 1:1",
			"Mrk 1:1",
			"Мрк 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (kaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (kaa)", () => {
		assert.equal(p.parse("Luka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Лука 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Лук 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (kaa)", () => {
		const samples = [
			"Luka 1:1",
			"Лука 1:1",
			"Luk 1:1",
			"Лук 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (kaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (kaa)", () => {
		assert.equal(p.parse("Юх. 1-х. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1Yuxn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1Юхн 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yuxan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Юхан 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yuxan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Юхан 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (kaa)", () => {
		const samples = [
			"Юх. 1-х. 1:1",
			"1Yuxn 1:1",
			"1Юхн 1:1",
			"1 Yuxan 1:1",
			"1 Юхан 1:1",
			"1. Yuxan 1:1",
			"1. Юхан 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (kaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (kaa)", () => {
		assert.equal(p.parse("Юх. 2-х. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2Yuxn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2Юхн 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yuxan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Юхан 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yuxan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Юхан 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (kaa)", () => {
		const samples = [
			"Юх. 2-х. 1:1",
			"2Yuxn 1:1",
			"2Юхн 1:1",
			"2 Yuxan 1:1",
			"2 Юхан 1:1",
			"2. Yuxan 1:1",
			"2. Юхан 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (kaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (kaa)", () => {
		assert.equal(p.parse("Юх. 3-х. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yuxan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Юхан 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Yuxn 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Юхн 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (kaa)", () => {
		const samples = [
			"Юх. 3-х. 1:1",
			"3 Yuxan 1:1",
			"3 Юхан 1:1",
			"3Yuxn 1:1",
			"3Юхн 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (kaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (kaa)", () => {
		assert.equal(p.parse("Yuxan 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yuxn 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Юхан 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Юхн 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (kaa)", () => {
		const samples = [
			"Yuxan 1:1",
			"Yuxn 1:1",
			"Юхан 1:1",
			"Юхн 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (kaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (kaa)", () => {
		assert.equal(p.parse("Elshiler 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Елшилер 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Elsh 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Елш 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (kaa)", () => {
		const samples = [
			"Elshiler 1:1",
			"Елшилер 1:1",
			"Elsh 1:1",
			"Елш 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (kaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (kaa)", () => {
		assert.equal(p.parse("Rimliler 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Римлилер 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Рим. 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rim 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Рим 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (kaa)", () => {
		const samples = [
			"Rimliler 1:1",
			"Римлилер 1:1",
			"Рим. 1:1",
			"Rim 1:1",
			"Рим 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (kaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (kaa)", () => {
		assert.equal(p.parse("1 Korinfliler 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Коринфлилер 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korinfliler 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Коринфлилер 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Кор. 1-х. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Кор 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (kaa)", () => {
		const samples = [
			"1 Korinfliler 1:1",
			"1 Коринфлилер 1:1",
			"1. Korinfliler 1:1",
			"1. Коринфлилер 1:1",
			"Кор. 1-х. 1:1",
			"1Kor 1:1",
			"1Кор 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (kaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (kaa)", () => {
		assert.equal(p.parse("2 Korinfliler 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Коринфлилер 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korinfliler 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Коринфлилер 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Кор. 2-х. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Кор 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (kaa)", () => {
		const samples = [
			"2 Korinfliler 1:1",
			"2 Коринфлилер 1:1",
			"2. Korinfliler 1:1",
			"2. Коринфлилер 1:1",
			"Кор. 2-х. 1:1",
			"2Kor 1:1",
			"2Кор 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (kaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (kaa)", () => {
		assert.equal(p.parse("Kolosalılar 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Колосалылар 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Колоса. 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Кол 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (kaa)", () => {
		const samples = [
			"Kolosalılar 1:1",
			"Колосалылар 1:1",
			"Колоса. 1:1",
			"Kol 1:1",
			"Кол 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (kaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (kaa)", () => {
		assert.equal(p.parse("Galatiyalılar 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Галатиялылар 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Галат 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Гал 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (kaa)", () => {
		const samples = [
			"Galatiyalılar 1:1",
			"Галатиялылар 1:1",
			"Галат 1:1",
			"Gal 1:1",
			"Гал 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (kaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (kaa)", () => {
		assert.equal(p.parse("Efesliler 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Эфеслилер 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ефес. 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efs 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Эфс 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (kaa)", () => {
		const samples = [
			"Efesliler 1:1",
			"Эфеслилер 1:1",
			"Ефес. 1:1",
			"Efs 1:1",
			"Эфс 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (kaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (kaa)", () => {
		assert.equal(p.parse("Filipliler 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Филиплилер 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Филип. 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fil 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Фил 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (kaa)", () => {
		const samples = [
			"Filipliler 1:1",
			"Филиплилер 1:1",
			"Филип. 1:1",
			"Fil 1:1",
			"Фил 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (kaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (kaa)", () => {
		assert.equal(p.parse("1 Salonikalılar 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Салоникалылар 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Salonikalılar 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Салоникалылар 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Сал. 1-х. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Sal 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Сал 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (kaa)", () => {
		const samples = [
			"1 Salonikalılar 1:1",
			"1 Салоникалылар 1:1",
			"1. Salonikalılar 1:1",
			"1. Салоникалылар 1:1",
			"Сал. 1-х. 1:1",
			"1Sal 1:1",
			"1Сал 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (kaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (kaa)", () => {
		assert.equal(p.parse("2 Salonikalılar 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Салоникалылар 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Salonikalılar 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Салоникалылар 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Сал. 2-х. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Sal 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Сал 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (kaa)", () => {
		const samples = [
			"2 Salonikalılar 1:1",
			"2 Салоникалылар 1:1",
			"2. Salonikalılar 1:1",
			"2. Салоникалылар 1:1",
			"Сал. 2-х. 1:1",
			"2Sal 1:1",
			"2Сал 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (kaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (kaa)", () => {
		assert.equal(p.parse("1 Timofey 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Тимофей 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timofey 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Тимофей 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Тимоф. 1-х. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Тим 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (kaa)", () => {
		const samples = [
			"1 Timofey 1:1",
			"1 Тимофей 1:1",
			"1. Timofey 1:1",
			"1. Тимофей 1:1",
			"Тимоф. 1-х. 1:1",
			"1Tim 1:1",
			"1Тим 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (kaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (kaa)", () => {
		assert.equal(p.parse("2 Timofey 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Тимофей 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timofey 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Тимофей 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Тимоф. 2-х. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Тим 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (kaa)", () => {
		const samples = [
			"2 Timofey 1:1",
			"2 Тимофей 1:1",
			"2. Timofey 1:1",
			"2. Тимофей 1:1",
			"Тимоф. 2-х. 1:1",
			"2Tim 1:1",
			"2Тим 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (kaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (kaa)", () => {
		assert.equal(p.parse("Titus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Титус 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Тит. 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Тит 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (kaa)", () => {
		const samples = [
			"Titus 1:1",
			"Титус 1:1",
			"Тит. 1:1",
			"Tit 1:1",
			"Тит 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (kaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (kaa)", () => {
		assert.equal(p.parse("Filimon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Филимон 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Филим. 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Flm 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Флм 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (kaa)", () => {
		const samples = [
			"Filimon 1:1",
			"Филимон 1:1",
			"Филим. 1:1",
			"Flm 1:1",
			"Флм 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (kaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (kaa)", () => {
		assert.equal(p.parse("Evreyler 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Еврейлер 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Еврей. 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Evr 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Евр 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (kaa)", () => {
		const samples = [
			"Evreyler 1:1",
			"Еврейлер 1:1",
			"Еврей. 1:1",
			"Evr 1:1",
			"Евр 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (kaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (kaa)", () => {
		assert.equal(p.parse("Yaqıp 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yaqp 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Яқып 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Яқп 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (kaa)", () => {
		const samples = [
			"Yaqıp 1:1",
			"Yaqp 1:1",
			"Яқып 1:1",
			"Яқп 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (kaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (kaa)", () => {
		assert.equal(p.parse("Петр 1-х. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Пет 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Petr 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Петр 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Petr 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Петр 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (kaa)", () => {
		const samples = [
			"Петр 1-х. 1:1",
			"1Pet 1:1",
			"1Пет 1:1",
			"1 Petr 1:1",
			"1 Петр 1:1",
			"1. Petr 1:1",
			"1. Петр 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (kaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (kaa)", () => {
		assert.equal(p.parse("Петр 2-х. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Пет 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Petr 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Петр 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Petr 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Петр 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (kaa)", () => {
		const samples = [
			"Петр 2-х. 1:1",
			"2Pet 1:1",
			"2Пет 1:1",
			"2 Petr 1:1",
			"2 Петр 1:1",
			"2. Petr 1:1",
			"2. Петр 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (kaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (kaa)", () => {
		assert.equal(p.parse("Yahuda 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Яҳуда 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yahu 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Яҳу 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (kaa)", () => {
		const samples = [
			"Yahuda 1:1",
			"Яҳуда 1:1",
			"Yahu 1:1",
			"Яҳу 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (kaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (kaa)", () => {
		assert.equal(p.parse("Titus 1:1 - 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Titus 1:1 – 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Titus 1:1 — 2").osis(), "Titus.1.1-Titus.1.2");
	});
});
describe("Parser helper should handle chapters (kaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (kaa)", () => {
		assert.equal(p.parse("Titus 1:1, chapter 2").osis(), "Titus.1.1,Titus.2");
	});
});
describe("Parser helper should handle book ranges (kaa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (kaa)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Юх. 1-х. - Юх. 3-х.").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Юх. 1-х. – Юх. 3-х.").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Юх. 1-х. — Юх. 3-х.").osis(), "1John.1-3John.1");
	});
});
