import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/tat.js";

describe("Localized book Gen (tat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (tat)", () => {
		assert.equal(p.parse("Яратылыш 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (tat)", () => {
		const samples = [
			"Яратылыш 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (tat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (tat)", () => {
		assert.equal(p.parse("Чыгыш 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (tat)", () => {
		const samples = [
			"Чыгыш 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (tat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (tat)", () => {
		assert.equal(p.parse("Левиләр 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (tat)", () => {
		const samples = [
			"Левиләр 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (tat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (tat)", () => {
		assert.equal(p.parse("Саннар 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (tat)", () => {
		const samples = [
			"Саннар 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (tat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (tat)", () => {
		assert.equal(p.parse("Кайгы җыры 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (tat)", () => {
		const samples = [
			"Кайгы җыры 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (tat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (tat)", () => {
		assert.equal(p.parse("Ачылыш 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (tat)", () => {
		const samples = [
			"Ачылыш 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (tat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (tat)", () => {
		assert.equal(p.parse("Канун 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (tat)", () => {
		const samples = [
			"Канун 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (tat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (tat)", () => {
		assert.equal(p.parse("Ешуа 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (tat)", () => {
		const samples = [
			"Ешуа 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (tat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (tat)", () => {
		assert.equal(p.parse("Хөкемчеләр 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (tat)", () => {
		const samples = [
			"Хөкемчеләр 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (tat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (tat)", () => {
		assert.equal(p.parse("Рут 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (tat)", () => {
		const samples = [
			"Рут 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (tat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (tat)", () => {
		assert.equal(p.parse("Ишагыйя 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (tat)", () => {
		const samples = [
			"Ишагыйя 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (tat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (tat)", () => {
		assert.equal(p.parse("III Патшалар 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (tat)", () => {
		const samples = [
			"III Патшалар 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (tat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (tat)", () => {
		assert.equal(p.parse("IV Патшалар 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (tat)", () => {
		const samples = [
			"IV Патшалар 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (tat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (tat)", () => {
		assert.equal(p.parse("I Патшалар 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. Патшалар 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (tat)", () => {
		const samples = [
			"I Патшалар 1:1",
			"I. Патшалар 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (tat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (tat)", () => {
		assert.equal(p.parse("II Патшалар 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Патшалар 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (tat)", () => {
		const samples = [
			"II Патшалар 1:1",
			"II. Патшалар 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (tat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (tat)", () => {
		assert.equal(p.parse("I Елъязма 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Елъязма 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (tat)", () => {
		const samples = [
			"I Елъязма 1:1",
			"I. Елъязма 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (tat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (tat)", () => {
		assert.equal(p.parse("II Елъязма 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Елъязма 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (tat)", () => {
		const samples = [
			"II Елъязма 1:1",
			"II. Елъязма 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (tat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (tat)", () => {
		assert.equal(p.parse("Эзра 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (tat)", () => {
		const samples = [
			"Эзра 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (tat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (tat)", () => {
		assert.equal(p.parse("Нәхәмия 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (tat)", () => {
		const samples = [
			"Нәхәмия 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (tat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (tat)", () => {
		assert.equal(p.parse("Эстер 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (tat)", () => {
		const samples = [
			"Эстер 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (tat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (tat)", () => {
		assert.equal(p.parse("Әюб 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (tat)", () => {
		const samples = [
			"Әюб 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (tat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (tat)", () => {
		assert.equal(p.parse("Зәбур 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (tat)", () => {
		const samples = [
			"Зәбур 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (tat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (tat)", () => {
		assert.equal(p.parse("Гыйбрәтле сүзләр 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (tat)", () => {
		const samples = [
			"Гыйбрәтле сүзләр 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (tat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (tat)", () => {
		assert.equal(p.parse("Вәгазьче 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (tat)", () => {
		const samples = [
			"Вәгазьче 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (tat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (tat)", () => {
		assert.equal(p.parse("Җырлар җыры 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (tat)", () => {
		const samples = [
			"Җырлар җыры 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (tat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (tat)", () => {
		assert.equal(p.parse("Иремия 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (tat)", () => {
		const samples = [
			"Иремия 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (tat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (tat)", () => {
		assert.equal(p.parse("Яхәзкыл 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (tat)", () => {
		const samples = [
			"Яхәзкыл 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (tat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (tat)", () => {
		assert.equal(p.parse("Даниил 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (tat)", () => {
		const samples = [
			"Даниил 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (tat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (tat)", () => {
		assert.equal(p.parse("Һошея 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (tat)", () => {
		const samples = [
			"Һошея 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (tat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (tat)", () => {
		assert.equal(p.parse("Йоил 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (tat)", () => {
		const samples = [
			"Йоил 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (tat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (tat)", () => {
		assert.equal(p.parse("Амос 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (tat)", () => {
		const samples = [
			"Амос 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (tat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (tat)", () => {
		assert.equal(p.parse("Убадия 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (tat)", () => {
		const samples = [
			"Убадия 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (tat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (tat)", () => {
		assert.equal(p.parse("Юныс 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (tat)", () => {
		const samples = [
			"Юныс 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (tat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (tat)", () => {
		assert.equal(p.parse("Михә 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (tat)", () => {
		const samples = [
			"Михә 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (tat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (tat)", () => {
		assert.equal(p.parse("Нахум 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (tat)", () => {
		const samples = [
			"Нахум 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (tat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (tat)", () => {
		assert.equal(p.parse("Хабаккук 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (tat)", () => {
		const samples = [
			"Хабаккук 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (tat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (tat)", () => {
		assert.equal(p.parse("Сефания 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (tat)", () => {
		const samples = [
			"Сефания 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (tat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (tat)", () => {
		assert.equal(p.parse("Хәггәй 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (tat)", () => {
		const samples = [
			"Хәггәй 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (tat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (tat)", () => {
		assert.equal(p.parse("Зәкәрия 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (tat)", () => {
		const samples = [
			"Зәкәрия 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (tat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (tat)", () => {
		assert.equal(p.parse("Малахи 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (tat)", () => {
		const samples = [
			"Малахи 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (tat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (tat)", () => {
		assert.equal(p.parse("Маттай 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (tat)", () => {
		const samples = [
			"Маттай 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (tat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (tat)", () => {
		assert.equal(p.parse("Марк 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (tat)", () => {
		const samples = [
			"Марк 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (tat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (tat)", () => {
		assert.equal(p.parse("Лүк 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (tat)", () => {
		const samples = [
			"Лүк 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (tat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (tat)", () => {
		assert.equal(p.parse("I Яхъядан хат 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Яхъядан хат 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (tat)", () => {
		const samples = [
			"I Яхъядан хат 1:1",
			"I. Яхъядан хат 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (tat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (tat)", () => {
		assert.equal(p.parse("II Яхъядан хат 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Яхъядан хат 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (tat)", () => {
		const samples = [
			"II Яхъядан хат 1:1",
			"II. Яхъядан хат 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (tat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (tat)", () => {
		assert.equal(p.parse("III Яхъядан хат 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III. Яхъядан хат 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (tat)", () => {
		const samples = [
			"III Яхъядан хат 1:1",
			"III. Яхъядан хат 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (tat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (tat)", () => {
		assert.equal(p.parse("Яхъя 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (tat)", () => {
		const samples = [
			"Яхъя 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (tat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (tat)", () => {
		assert.equal(p.parse("Рәсүлләр 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (tat)", () => {
		const samples = [
			"Рәсүлләр 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (tat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (tat)", () => {
		assert.equal(p.parse("Римлыларга хат 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (tat)", () => {
		const samples = [
			"Римлыларга хат 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (tat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (tat)", () => {
		assert.equal(p.parse("I Көринтлеләргә хат 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Көринтлеләргә хат 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (tat)", () => {
		const samples = [
			"I Көринтлеләргә хат 1:1",
			"I. Көринтлеләргә хат 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (tat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (tat)", () => {
		assert.equal(p.parse("II Көринтлеләргә хат 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Көринтлеләргә хат 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (tat)", () => {
		const samples = [
			"II Көринтлеләргә хат 1:1",
			"II. Көринтлеләргә хат 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (tat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (tat)", () => {
		assert.equal(p.parse("Көлессәйлеләргә хат 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (tat)", () => {
		const samples = [
			"Көлессәйлеләргә хат 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (tat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (tat)", () => {
		assert.equal(p.parse("Гәләтиялеләргә хат 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (tat)", () => {
		const samples = [
			"Гәләтиялеләргә хат 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (tat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (tat)", () => {
		assert.equal(p.parse("Эфеслеләргә хат 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (tat)", () => {
		const samples = [
			"Эфеслеләргә хат 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (tat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (tat)", () => {
		assert.equal(p.parse("Филиппуйлыларга хат 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (tat)", () => {
		const samples = [
			"Филиппуйлыларга хат 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (tat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (tat)", () => {
		assert.equal(p.parse("I Тессалуникәлеләргә хат 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Тессалуникәлеләргә хат 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (tat)", () => {
		const samples = [
			"I Тессалуникәлеләргә хат 1:1",
			"I. Тессалуникәлеләргә хат 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (tat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (tat)", () => {
		assert.equal(p.parse("II Тессалуникәлеләргә хат 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Тессалуникәлеләргә хат 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (tat)", () => {
		const samples = [
			"II Тессалуникәлеләргә хат 1:1",
			"II. Тессалуникәлеләргә хат 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (tat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (tat)", () => {
		assert.equal(p.parse("I Тимутәйгә хат 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Тимутәйгә хат 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (tat)", () => {
		const samples = [
			"I Тимутәйгә хат 1:1",
			"I. Тимутәйгә хат 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (tat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (tat)", () => {
		assert.equal(p.parse("II Тимутәйгә хат 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Тимутәйгә хат 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (tat)", () => {
		const samples = [
			"II Тимутәйгә хат 1:1",
			"II. Тимутәйгә хат 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (tat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (tat)", () => {
		assert.equal(p.parse("Титуска хат 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (tat)", () => {
		const samples = [
			"Титуска хат 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (tat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (tat)", () => {
		assert.equal(p.parse("Филимунга хат 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (tat)", () => {
		const samples = [
			"Филимунга хат 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (tat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (tat)", () => {
		assert.equal(p.parse("Гыйбриләргә хат 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (tat)", () => {
		const samples = [
			"Гыйбриләргә хат 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (tat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (tat)", () => {
		assert.equal(p.parse("Ягъкубтан хат 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (tat)", () => {
		const samples = [
			"Ягъкубтан хат 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (tat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (tat)", () => {
		assert.equal(p.parse("I Петердән хат 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Петердән хат 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (tat)", () => {
		const samples = [
			"I Петердән хат 1:1",
			"I. Петердән хат 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (tat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (tat)", () => {
		assert.equal(p.parse("II Петердән хат 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Петердән хат 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (tat)", () => {
		const samples = [
			"II Петердән хат 1:1",
			"II. Петердән хат 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (tat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (tat)", () => {
		assert.equal(p.parse("Яһүдәдән хат 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (tat)", () => {
		const samples = [
			"Яһүдәдән хат 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (tat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (tat)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("I Яхъядан хат - III Яхъядан хат").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("I Яхъядан хат – III Яхъядан хат").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("I Яхъядан хат — III Яхъядан хат").osis(), "1John.1-3John.1");
	});
});
