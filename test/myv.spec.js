import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/myv.js";

describe("Localized book Rev (myv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (myv)", () => {
		assert.equal(p.parse("Апокалипсис 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Апок. 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (myv)", () => {
		const samples = [
			"Апокалипсис 1:1",
			"Апок. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (myv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (myv)", () => {
		assert.equal(p.parse("Матвей 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Матв. 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (myv)", () => {
		const samples = [
			"Матвей 1:1",
			"Матв. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (myv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (myv)", () => {
		assert.equal(p.parse("Марк 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (myv)", () => {
		const samples = [
			"Марк 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (myv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (myv)", () => {
		assert.equal(p.parse("Лук. 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Лука 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (myv)", () => {
		const samples = [
			"Лук. 1:1",
			"Лука 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (myv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (myv)", () => {
		assert.equal(p.parse("Иоаннонь васенце сёрмазо 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Иоанн. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Иоанн. 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (myv)", () => {
		const samples = [
			"Иоаннонь васенце сёрмазо 1:1",
			"1 Иоанн. 1:1",
			"1. Иоанн. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (myv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (myv)", () => {
		assert.equal(p.parse("Иоаннонь омбоце сёрмазо 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Иоанн. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Иоанн. 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (myv)", () => {
		const samples = [
			"Иоаннонь омбоце сёрмазо 1:1",
			"2 Иоанн. 1:1",
			"2. Иоанн. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (myv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (myv)", () => {
		assert.equal(p.parse("Иоаннонь колмоце сёрмазо 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Иоанн. 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (myv)", () => {
		const samples = [
			"Иоаннонь колмоце сёрмазо 1:1",
			"3 Иоанн. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (myv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (myv)", () => {
		assert.equal(p.parse("Иоанн 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (myv)", () => {
		const samples = [
			"Иоанн 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (myv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (myv)", () => {
		assert.equal(p.parse("Апостолтнэнь тевест 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Ап.т. 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (myv)", () => {
		const samples = [
			"Апостолтнэнь тевест 1:1",
			"Ап.т. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (myv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (myv)", () => {
		assert.equal(p.parse("Паволонь сёрмазо Римев 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Рим. 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (myv)", () => {
		const samples = [
			"Паволонь сёрмазо Римев 1:1",
			"Рим. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (myv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (myv)", () => {
		assert.equal(p.parse("1 Кор. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Кор. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Паволонь васенце сёрмазо Коринфев 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (myv)", () => {
		const samples = [
			"1 Кор. 1:1",
			"1. Кор. 1:1",
			"Паволонь васенце сёрмазо Коринфев 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (myv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (myv)", () => {
		assert.equal(p.parse("2 Кор. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Кор. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Паволонь омбоце сёрмазо Коринфев 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (myv)", () => {
		const samples = [
			"2 Кор. 1:1",
			"2. Кор. 1:1",
			"Паволонь омбоце сёрмазо Коринфев 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (myv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (myv)", () => {
		assert.equal(p.parse("Паволонь сёрмазо Колоссав 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Кол. 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (myv)", () => {
		const samples = [
			"Паволонь сёрмазо Колоссав 1:1",
			"Кол. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (myv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (myv)", () => {
		assert.equal(p.parse("Паволонь сёрмазо Галатияв 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Гал. 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (myv)", () => {
		const samples = [
			"Паволонь сёрмазо Галатияв 1:1",
			"Гал. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (myv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (myv)", () => {
		assert.equal(p.parse("Паволонь сёрмазо Эфесэв 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Эф. 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (myv)", () => {
		const samples = [
			"Паволонь сёрмазо Эфесэв 1:1",
			"Эф. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (myv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (myv)", () => {
		assert.equal(p.parse("Паволонь сёрмазо Филиппав 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Фил. 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (myv)", () => {
		const samples = [
			"Паволонь сёрмазо Филиппав 1:1",
			"Фил. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (myv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (myv)", () => {
		assert.equal(p.parse("1 Фесс. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Фесс. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Паволонь васенце сёрмазо Фессалоникав 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (myv)", () => {
		const samples = [
			"1 Фесс. 1:1",
			"1. Фесс. 1:1",
			"Паволонь васенце сёрмазо Фессалоникав 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (myv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (myv)", () => {
		assert.equal(p.parse("2 Фесс. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Фесс. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Паволонь омбоце сёрмазо Фессалоникав 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (myv)", () => {
		const samples = [
			"2 Фесс. 1:1",
			"2. Фесс. 1:1",
			"Паволонь омбоце сёрмазо Фессалоникав 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (myv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (myv)", () => {
		assert.equal(p.parse("1 Тим. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Тим. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Паволонь васенце сёрмазо Тимофейнень 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (myv)", () => {
		const samples = [
			"1 Тим. 1:1",
			"1. Тим. 1:1",
			"Паволонь васенце сёрмазо Тимофейнень 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (myv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (myv)", () => {
		assert.equal(p.parse("2 Тим. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Тим. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Паволонь омбоце сёрмазо Тимофейнень 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (myv)", () => {
		const samples = [
			"2 Тим. 1:1",
			"2. Тим. 1:1",
			"Паволонь омбоце сёрмазо Тимофейнень 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (myv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (myv)", () => {
		assert.equal(p.parse("Паволонь сёрмазо Титнэнь 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Тит. 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (myv)", () => {
		const samples = [
			"Паволонь сёрмазо Титнэнь 1:1",
			"Тит. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (myv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (myv)", () => {
		assert.equal(p.parse("Паволонь сёрмазо Филемоннэнь 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Филем. 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (myv)", () => {
		const samples = [
			"Паволонь сёрмазо Филемоннэнь 1:1",
			"Филем. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (myv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (myv)", () => {
		assert.equal(p.parse("Еврейтненень сёрмась 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Евр. 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (myv)", () => {
		const samples = [
			"Еврейтненень сёрмась 1:1",
			"Евр. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (myv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (myv)", () => {
		assert.equal(p.parse("Яковонь сёрмазо 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Як. 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (myv)", () => {
		const samples = [
			"Яковонь сёрмазо 1:1",
			"Як. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (myv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (myv)", () => {
		assert.equal(p.parse("1 Петр. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Петр. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Петрань васенце сёрмазо 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (myv)", () => {
		const samples = [
			"1 Петр. 1:1",
			"1. Петр. 1:1",
			"Петрань васенце сёрмазо 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (myv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (myv)", () => {
		assert.equal(p.parse("2 Петр. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Петр. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Петрань омбоце сёрмазо 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (myv)", () => {
		const samples = [
			"2 Петр. 1:1",
			"2. Петр. 1:1",
			"Петрань омбоце сёрмазо 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (myv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (myv)", () => {
		assert.equal(p.parse("Иудань сёрмазо 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Иуд. 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (myv)", () => {
		const samples = [
			"Иудань сёрмазо 1:1",
			"Иуд. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (myv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (myv)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Иоаннонь васенце сёрмазо - Иоаннонь колмоце сёрмазо").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Иоаннонь васенце сёрмазо – Иоаннонь колмоце сёрмазо").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Иоаннонь васенце сёрмазо — Иоаннонь колмоце сёрмазо").osis(), "1John.1-3John.1");
	});
});
