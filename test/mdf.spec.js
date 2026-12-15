import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/mdf.js";

describe("Localized book Rev (mdf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (mdf)", () => {
		assert.equal(p.parse("Иоаннонди панчф няйфкс 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Иоанн. няйфкс 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (mdf)", () => {
		const samples = [
			"Иоаннонди панчф няйфкс 1:1",
			"Иоанн. няйфкс 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (mdf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (mdf)", () => {
		assert.equal(p.parse("Матфей 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Матф. 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (mdf)", () => {
		const samples = [
			"Матфей 1:1",
			"Матф. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (mdf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (mdf)", () => {
		assert.equal(p.parse("Марк 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (mdf)", () => {
		const samples = [
			"Марк 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (mdf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (mdf)", () => {
		assert.equal(p.parse("Лук. 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Лука 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (mdf)", () => {
		const samples = [
			"Лук. 1:1",
			"Лука 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (mdf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (mdf)", () => {
		assert.equal(p.parse("Иоаннонь васенце сёрмац 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Иоанн. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Иоанн. 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (mdf)", () => {
		const samples = [
			"Иоаннонь васенце сёрмац 1:1",
			"1 Иоанн. 1:1",
			"1. Иоанн. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (mdf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (mdf)", () => {
		assert.equal(p.parse("Иоаннонь омбоце сёрмац 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Иоанн. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Иоанн. 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (mdf)", () => {
		const samples = [
			"Иоаннонь омбоце сёрмац 1:1",
			"2 Иоанн. 1:1",
			"2. Иоанн. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (mdf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (mdf)", () => {
		assert.equal(p.parse("Иоаннонь колмоце сёрмац 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Иоанн. 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (mdf)", () => {
		const samples = [
			"Иоаннонь колмоце сёрмац 1:1",
			"3 Иоанн. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (mdf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (mdf)", () => {
		assert.equal(p.parse("Иоанн 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (mdf)", () => {
		const samples = [
			"Иоанн 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (mdf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (mdf)", () => {
		assert.equal(p.parse("Апостолхнень тевсна 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Апост. т. 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (mdf)", () => {
		const samples = [
			"Апостолхнень тевсна 1:1",
			"Апост. т. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (mdf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (mdf)", () => {
		assert.equal(p.parse("Павелонь сёрмац Риму 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Рим. 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (mdf)", () => {
		const samples = [
			"Павелонь сёрмац Риму 1:1",
			"Рим. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (mdf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (mdf)", () => {
		assert.equal(p.parse("1 Кор. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Кор. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Павелонь васенце сёрмац Коринфу 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (mdf)", () => {
		const samples = [
			"1 Кор. 1:1",
			"1. Кор. 1:1",
			"Павелонь васенце сёрмац Коринфу 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (mdf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (mdf)", () => {
		assert.equal(p.parse("2 Кор. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Кор. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Павелонь омбоце сёрмац Коринфу 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (mdf)", () => {
		const samples = [
			"2 Кор. 1:1",
			"2. Кор. 1:1",
			"Павелонь омбоце сёрмац Коринфу 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (mdf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (mdf)", () => {
		assert.equal(p.parse("Павелонь сёрмац Колоссав 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Кол. 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (mdf)", () => {
		const samples = [
			"Павелонь сёрмац Колоссав 1:1",
			"Кол. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (mdf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (mdf)", () => {
		assert.equal(p.parse("Павелонь сёрмац Галатияв 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Гал. 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (mdf)", () => {
		const samples = [
			"Павелонь сёрмац Галатияв 1:1",
			"Гал. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (mdf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (mdf)", () => {
		assert.equal(p.parse("Павелонь сёрмац Ефесу 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Еф. 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (mdf)", () => {
		const samples = [
			"Павелонь сёрмац Ефесу 1:1",
			"Еф. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (mdf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (mdf)", () => {
		assert.equal(p.parse("Павелонь сёрмац Филиппав 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Фил. 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (mdf)", () => {
		const samples = [
			"Павелонь сёрмац Филиппав 1:1",
			"Фил. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (mdf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (mdf)", () => {
		assert.equal(p.parse("1 Фесс. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Фесс. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Павелонь васенце сёрмац Фессалоникав 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (mdf)", () => {
		const samples = [
			"1 Фесс. 1:1",
			"1. Фесс. 1:1",
			"Павелонь васенце сёрмац Фессалоникав 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (mdf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (mdf)", () => {
		assert.equal(p.parse("2 Фесс. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Фесс. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Павелонь омбоце сёрмац Фессалоникав 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (mdf)", () => {
		const samples = [
			"2 Фесс. 1:1",
			"2. Фесс. 1:1",
			"Павелонь омбоце сёрмац Фессалоникав 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (mdf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (mdf)", () => {
		assert.equal(p.parse("1 Тим. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Тим. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Павелонь васенце сёрмац Тимофеенди 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (mdf)", () => {
		const samples = [
			"1 Тим. 1:1",
			"1. Тим. 1:1",
			"Павелонь васенце сёрмац Тимофеенди 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (mdf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (mdf)", () => {
		assert.equal(p.parse("2 Тим. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Тим. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Павелонь омбоце сёрмац Тимофеенди 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (mdf)", () => {
		const samples = [
			"2 Тим. 1:1",
			"2. Тим. 1:1",
			"Павелонь омбоце сёрмац Тимофеенди 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (mdf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (mdf)", () => {
		assert.equal(p.parse("Павелонь сёрмац Титонди 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Тит. 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (mdf)", () => {
		const samples = [
			"Павелонь сёрмац Титонди 1:1",
			"Тит. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (mdf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (mdf)", () => {
		assert.equal(p.parse("Павелонь сёрмац Филимононди 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Филим. 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (mdf)", () => {
		const samples = [
			"Павелонь сёрмац Филимононди 1:1",
			"Филим. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (mdf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (mdf)", () => {
		assert.equal(p.parse("Еврейхненди сёрмась 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Евр. 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (mdf)", () => {
		const samples = [
			"Еврейхненди сёрмась 1:1",
			"Евр. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (mdf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (mdf)", () => {
		assert.equal(p.parse("Иаковонь сёрмац 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Иак. 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (mdf)", () => {
		const samples = [
			"Иаковонь сёрмац 1:1",
			"Иак. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (mdf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (mdf)", () => {
		assert.equal(p.parse("1 Пётр. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Пётр. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Пёторонь васенце сёрмац 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (mdf)", () => {
		const samples = [
			"1 Пётр. 1:1",
			"1. Пётр. 1:1",
			"Пёторонь васенце сёрмац 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (mdf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (mdf)", () => {
		assert.equal(p.parse("2 Пётр. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Пётр. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Пёторонь омбоце сёрмац 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (mdf)", () => {
		const samples = [
			"2 Пётр. 1:1",
			"2. Пётр. 1:1",
			"Пёторонь омбоце сёрмац 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (mdf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (mdf)", () => {
		assert.equal(p.parse("Иудань сёрмац 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Иуд. 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (mdf)", () => {
		const samples = [
			"Иудань сёрмац 1:1",
			"Иуд. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (mdf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (mdf)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Иоаннонь васенце сёрмац - Иоаннонь колмоце сёрмац").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Иоаннонь васенце сёрмац – Иоаннонь колмоце сёрмац").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Иоаннонь васенце сёрмац — Иоаннонь колмоце сёрмац").osis(), "1John.1-3John.1");
	});
});
