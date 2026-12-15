import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/lez.js";

describe("Localized book Gen (lez)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (lez)", () => {
		assert.equal(p.parse("Хьунухь 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Хьн. 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (lez)", () => {
		const samples = [
			"Хьунухь 1:1",
			"Хьн. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (lez)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (lez)", () => {
		assert.equal(p.parse("ЭхкъечӀун 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Эхкъ. 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (lez)", () => {
		const samples = [
			"ЭхкъечӀун 1:1",
			"Эхкъ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (lez)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (lez)", () => {
		assert.equal(p.parse("Леви 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Лв. 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (lez)", () => {
		const samples = [
			"Леви 1:1",
			"Лв. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (lez)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (lez)", () => {
		assert.equal(p.parse("Кьурумда 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Кьрм. 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (lez)", () => {
		const samples = [
			"Кьурумда 1:1",
			"Кьрм. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (lez)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (lez)", () => {
		assert.equal(p.parse("Керемат 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Крм. 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (lez)", () => {
		const samples = [
			"Керемат 1:1",
			"Крм. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (lez)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (lez)", () => {
		assert.equal(p.parse("Киххьей къанун 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Ккъ. 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (lez)", () => {
		const samples = [
			"Киххьей къанун 1:1",
			"Ккъ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (lez)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (lez)", () => {
		assert.equal(p.parse("Рт. 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Рут 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (lez)", () => {
		const samples = [
			"Рт. 1:1",
			"Рут 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (lez)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (lez)", () => {
		assert.equal(p.parse("Эстер 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Эс. 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (lez)", () => {
		const samples = [
			"Эстер 1:1",
			"Эс. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (lez)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (lez)", () => {
		assert.equal(p.parse("Забур 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Зб. 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (lez)", () => {
		const samples = [
			"Забур 1:1",
			"Зб. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (lez)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (lez)", () => {
		assert.equal(p.parse("Юнус 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Юн. 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (lez)", () => {
		const samples = [
			"Юнус 1:1",
			"Юн. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (lez)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (lez)", () => {
		assert.equal(p.parse("МатӀай 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("МатӀ. 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (lez)", () => {
		const samples = [
			"МатӀай 1:1",
			"МатӀ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (lez)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (lez)", () => {
		assert.equal(p.parse("Марк 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Мрк. 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (lez)", () => {
		const samples = [
			"Марк 1:1",
			"Мрк. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (lez)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (lez)", () => {
		assert.equal(p.parse("ЛукӀа 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("ЛкӀ. 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (lez)", () => {
		const samples = [
			"ЛукӀа 1:1",
			"ЛкӀ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (lez)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (lez)", () => {
		assert.equal(p.parse("1-Ягь. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1-Ягья 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (lez)", () => {
		const samples = [
			"1-Ягь. 1:1",
			"1-Ягья 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (lez)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (lez)", () => {
		assert.equal(p.parse("2-Ягь. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2-Ягья 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (lez)", () => {
		const samples = [
			"2-Ягь. 1:1",
			"2-Ягья 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (lez)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (lez)", () => {
		assert.equal(p.parse("3-Ягь. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3-Ягья 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (lez)", () => {
		const samples = [
			"3-Ягь. 1:1",
			"3-Ягья 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (lez)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (lez)", () => {
		assert.equal(p.parse("Ягь. 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Ягья 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (lez)", () => {
		const samples = [
			"Ягь. 1:1",
			"Ягья 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (lez)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (lez)", () => {
		assert.equal(p.parse("Крар 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Кр. 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (lez)", () => {
		const samples = [
			"Крар 1:1",
			"Кр. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (lez)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (lez)", () => {
		assert.equal(p.parse("Римвийриз 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Рим. 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (lez)", () => {
		const samples = [
			"Римвийриз 1:1",
			"Рим. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (lez)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (lez)", () => {
		assert.equal(p.parse("1-Каринфвийриз 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1-Кар. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (lez)", () => {
		const samples = [
			"1-Каринфвийриз 1:1",
			"1-Кар. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (lez)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (lez)", () => {
		assert.equal(p.parse("2-Каринфвийриз 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2-Кар. 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (lez)", () => {
		const samples = [
			"2-Каринфвийриз 1:1",
			"2-Кар. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (lez)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (lez)", () => {
		assert.equal(p.parse("Каласвийриз 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Кал. 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (lez)", () => {
		const samples = [
			"Каласвийриз 1:1",
			"Кал. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (lez)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (lez)", () => {
		assert.equal(p.parse("ГалатӀвийриз 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("ГлтӀ. 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (lez)", () => {
		const samples = [
			"ГалатӀвийриз 1:1",
			"ГлтӀ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (lez)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (lez)", () => {
		assert.equal(p.parse("Эфесвийриз 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Эф. 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (lez)", () => {
		const samples = [
			"Эфесвийриз 1:1",
			"Эф. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (lez)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (lez)", () => {
		assert.equal(p.parse("ФилипӀвийриз 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ФпӀ. 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (lez)", () => {
		const samples = [
			"ФилипӀвийриз 1:1",
			"ФпӀ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (lez)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (lez)", () => {
		assert.equal(p.parse("1-Саланиквийриз 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1-Сал. 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (lez)", () => {
		const samples = [
			"1-Саланиквийриз 1:1",
			"1-Сал. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (lez)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (lez)", () => {
		assert.equal(p.parse("2-Саланиквийриз 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2-Сал. 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (lez)", () => {
		const samples = [
			"2-Саланиквийриз 1:1",
			"2-Сал. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (lez)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (lez)", () => {
		assert.equal(p.parse("1-тӏиматӏеяз 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1-тӏим. 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (lez)", () => {
		const samples = [
			"1-тӏиматӏеяз 1:1",
			"1-тӏим. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (lez)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (lez)", () => {
		assert.equal(p.parse("2-тӏиматӏеяз 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2-тӏим. 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (lez)", () => {
		const samples = [
			"2-тӏиматӏеяз 1:1",
			"2-тӏим. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (lez)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (lez)", () => {
		assert.equal(p.parse("Тӏитӏаз 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Тӏитӏ. 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (lez)", () => {
		const samples = [
			"Тӏитӏаз 1:1",
			"Тӏитӏ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (lez)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (lez)", () => {
		assert.equal(p.parse("Ифлеманаз 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Ифл. 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (lez)", () => {
		const samples = [
			"Ифлеманаз 1:1",
			"Ифл. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (lez)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (lez)", () => {
		assert.equal(p.parse("Чувудриз 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Чвд. 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (lez)", () => {
		const samples = [
			"Чувудриз 1:1",
			"Чвд. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (lez)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (lez)", () => {
		assert.equal(p.parse("Якьуб 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Якь. 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (lez)", () => {
		const samples = [
			"Якьуб 1:1",
			"Якь. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (lez)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (lez)", () => {
		assert.equal(p.parse("1-Петру 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1-Птр. 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (lez)", () => {
		const samples = [
			"1-Петру 1:1",
			"1-Птр. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (lez)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (lez)", () => {
		assert.equal(p.parse("2-Петру 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2-Птр. 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (lez)", () => {
		const samples = [
			"2-Петру 1:1",
			"2-Птр. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (lez)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (lez)", () => {
		assert.equal(p.parse("Ягьд. 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Ягьуд 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (lez)", () => {
		const samples = [
			"Ягьд. 1:1",
			"Ягьуд 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (lez)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (lez)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1-Ягь. - 3-Ягь.").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1-Ягь. – 3-Ягь.").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1-Ягь. — 3-Ягь.").osis(), "1John.1-3John.1");
	});
});
