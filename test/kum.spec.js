import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/kum.js";

describe("Localized book Rev (kum)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (kum)", () => {
		assert.equal(p.parse("Вагьий 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Вагь 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (kum)", () => {
		const samples = [
			"Вагьий 1:1",
			"Вагь 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (kum)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (kum)", () => {
		assert.equal(p.parse("Маттай 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Мат 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (kum)", () => {
		const samples = [
			"Маттай 1:1",
			"Мат 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (kum)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (kum)", () => {
		assert.equal(p.parse("Марк 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Мк 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (kum)", () => {
		const samples = [
			"Марк 1:1",
			"Мк 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (kum)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (kum)", () => {
		assert.equal(p.parse("Лукъа 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Лкъ 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (kum)", () => {
		const samples = [
			"Лукъа 1:1",
			"Лкъ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (kum)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (kum)", () => {
		assert.equal(p.parse("1 Югьан 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Югь 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Югьан 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Югь 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (kum)", () => {
		const samples = [
			"1 Югьан 1:1",
			"1 Югь 1:1",
			"1. Югьан 1:1",
			"1. Югь 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (kum)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (kum)", () => {
		assert.equal(p.parse("2 Югьан 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Югь 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Югьан 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Югь 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (kum)", () => {
		const samples = [
			"2 Югьан 1:1",
			"2 Югь 1:1",
			"2. Югьан 1:1",
			"2. Югь 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (kum)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (kum)", () => {
		assert.equal(p.parse("3 Югьан 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Югь 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Югьан 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Югь 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (kum)", () => {
		const samples = [
			"3 Югьан 1:1",
			"3 Югь 1:1",
			"3. Югьан 1:1",
			"3. Югь 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (kum)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (kum)", () => {
		assert.equal(p.parse("Югьан 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Югь 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (kum)", () => {
		const samples = [
			"Югьан 1:1",
			"Югь 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (kum)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (kum)", () => {
		assert.equal(p.parse("Элчилер 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Элч 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (kum)", () => {
		const samples = [
			"Элчилер 1:1",
			"Элч 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (kum)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (kum)", () => {
		assert.equal(p.parse("Румдагъылагъа 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Рум 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (kum)", () => {
		const samples = [
			"Румдагъылагъа 1:1",
			"Рум 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (kum)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (kum)", () => {
		assert.equal(p.parse("1 Коринфдегилеге 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Кор 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Коринфдегилеге 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Кор 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (kum)", () => {
		const samples = [
			"1 Коринфдегилеге 1:1",
			"1 Кор 1:1",
			"1. Коринфдегилеге 1:1",
			"1. Кор 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (kum)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (kum)", () => {
		assert.equal(p.parse("2 Коринфдегилеге 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Кор 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Коринфдегилеге 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Кор 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (kum)", () => {
		const samples = [
			"2 Коринфдегилеге 1:1",
			"2 Кор 1:1",
			"2. Коринфдегилеге 1:1",
			"2. Кор 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (kum)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (kum)", () => {
		assert.equal(p.parse("Колосдагъылагъа 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Кол 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (kum)", () => {
		const samples = [
			"Колосдагъылагъа 1:1",
			"Кол 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (kum)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (kum)", () => {
		assert.equal(p.parse("Галатиядагъылагъа 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Гал 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (kum)", () => {
		const samples = [
			"Галатиядагъылагъа 1:1",
			"Гал 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (kum)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (kum)", () => {
		assert.equal(p.parse("Эфесдегилеге 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Эф 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (kum)", () => {
		const samples = [
			"Эфесдегилеге 1:1",
			"Эф 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (kum)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (kum)", () => {
		assert.equal(p.parse("Филиппадагъылагъа 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Фил 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (kum)", () => {
		const samples = [
			"Филиппадагъылагъа 1:1",
			"Фил 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (kum)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (kum)", () => {
		assert.equal(p.parse("1 Салоникдегилеге 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Сал 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Салоникдегилеге 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Сал 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (kum)", () => {
		const samples = [
			"1 Салоникдегилеге 1:1",
			"1 Сал 1:1",
			"1. Салоникдегилеге 1:1",
			"1. Сал 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (kum)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (kum)", () => {
		assert.equal(p.parse("2 Салоникдегилеге 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Сал 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Салоникдегилеге 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Сал 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (kum)", () => {
		const samples = [
			"2 Салоникдегилеге 1:1",
			"2 Сал 1:1",
			"2. Салоникдегилеге 1:1",
			"2. Сал 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (kum)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (kum)", () => {
		assert.equal(p.parse("1 Тимофейге 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Тим 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Тимофейге 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Тим 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (kum)", () => {
		const samples = [
			"1 Тимофейге 1:1",
			"1 Тим 1:1",
			"1. Тимофейге 1:1",
			"1. Тим 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (kum)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (kum)", () => {
		assert.equal(p.parse("2 Тимофейге 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Тим 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Тимофейге 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Тим 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (kum)", () => {
		const samples = [
			"2 Тимофейге 1:1",
			"2 Тим 1:1",
			"2. Тимофейге 1:1",
			"2. Тим 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (kum)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (kum)", () => {
		assert.equal(p.parse("Титге 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Тит 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (kum)", () => {
		const samples = [
			"Титге 1:1",
			"Тит 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (kum)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (kum)", () => {
		assert.equal(p.parse("Филимонгъа 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Филим 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (kum)", () => {
		const samples = [
			"Филимонгъа 1:1",
			"Филим 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (kum)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (kum)", () => {
		assert.equal(p.parse("Ягьудилеге 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ягь 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (kum)", () => {
		const samples = [
			"Ягьудилеге 1:1",
			"Ягь 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (kum)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (kum)", () => {
		assert.equal(p.parse("Якъуб 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Якъ 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (kum)", () => {
		const samples = [
			"Якъуб 1:1",
			"Якъ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (kum)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (kum)", () => {
		assert.equal(p.parse("1 Петер 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Пет 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Петер 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Пет 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (kum)", () => {
		const samples = [
			"1 Петер 1:1",
			"1 Пет 1:1",
			"1. Петер 1:1",
			"1. Пет 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (kum)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (kum)", () => {
		assert.equal(p.parse("2 Петер 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Пет 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Петер 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Пет 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (kum)", () => {
		const samples = [
			"2 Петер 1:1",
			"2 Пет 1:1",
			"2. Петер 1:1",
			"2. Пет 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (kum)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (kum)", () => {
		assert.equal(p.parse("Ягьуда 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (kum)", () => {
		const samples = [
			"Ягьуда 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (kum)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (kum)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Югьан - 3 Югьан").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Югьан – 3 Югьан").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Югьан — 3 Югьан").osis(), "1John.1-3John.1");
	});
});
