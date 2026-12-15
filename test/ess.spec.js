import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/ess.js";

describe("Localized book Rev (ess)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (ess)", () => {
		assert.equal(p.parse("Откровение 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (ess)", () => {
		const samples = [
			"Откровение 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (ess)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (ess)", () => {
		assert.equal(p.parse("От Матфея 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (ess)", () => {
		const samples = [
			"От Матфея 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (ess)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (ess)", () => {
		assert.equal(p.parse("От Марка 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (ess)", () => {
		const samples = [
			"От Марка 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (ess)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (ess)", () => {
		assert.equal(p.parse("От Луки 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (ess)", () => {
		const samples = [
			"От Луки 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (ess)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (ess)", () => {
		assert.equal(p.parse("От Иоанна 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (ess)", () => {
		const samples = [
			"От Иоанна 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (ess)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (ess)", () => {
		assert.equal(p.parse("1е Иоанна 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1е. Иоанна 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (ess)", () => {
		const samples = [
			"1е Иоанна 1:1",
			"1е. Иоанна 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (ess)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (ess)", () => {
		assert.equal(p.parse("2е Иоанна 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2е. Иоанна 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (ess)", () => {
		const samples = [
			"2е Иоанна 1:1",
			"2е. Иоанна 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (ess)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (ess)", () => {
		assert.equal(p.parse("3е Иоанна 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3е. Иоанна 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (ess)", () => {
		const samples = [
			"3е Иоанна 1:1",
			"3е. Иоанна 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (ess)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (ess)", () => {
		assert.equal(p.parse("Деяния 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (ess)", () => {
		const samples = [
			"Деяния 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (ess)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (ess)", () => {
		assert.equal(p.parse("К Римлянам 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (ess)", () => {
		const samples = [
			"К Римлянам 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (ess)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (ess)", () => {
		assert.equal(p.parse("1е Коринфянам 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1е. Коринфянам 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (ess)", () => {
		const samples = [
			"1е Коринфянам 1:1",
			"1е. Коринфянам 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (ess)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (ess)", () => {
		assert.equal(p.parse("2е Коринфянам 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2е. Коринфянам 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (ess)", () => {
		const samples = [
			"2е Коринфянам 1:1",
			"2е. Коринфянам 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (ess)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (ess)", () => {
		assert.equal(p.parse("К Колоссянам 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (ess)", () => {
		const samples = [
			"К Колоссянам 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (ess)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (ess)", () => {
		assert.equal(p.parse("К Галатам 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (ess)", () => {
		const samples = [
			"К Галатам 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (ess)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (ess)", () => {
		assert.equal(p.parse("К Ефесянам 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (ess)", () => {
		const samples = [
			"К Ефесянам 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (ess)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (ess)", () => {
		assert.equal(p.parse("К Филиппийцам 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (ess)", () => {
		const samples = [
			"К Филиппийцам 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (ess)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (ess)", () => {
		assert.equal(p.parse("1е Фессалоникийцам 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1е. Фессалоникийцам 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (ess)", () => {
		const samples = [
			"1е Фессалоникийцам 1:1",
			"1е. Фессалоникийцам 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (ess)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (ess)", () => {
		assert.equal(p.parse("2е Фессалоникийцам 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2е. Фессалоникийцам 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (ess)", () => {
		const samples = [
			"2е Фессалоникийцам 1:1",
			"2е. Фессалоникийцам 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (ess)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (ess)", () => {
		assert.equal(p.parse("1е Тимофею 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1е. Тимофею 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (ess)", () => {
		const samples = [
			"1е Тимофею 1:1",
			"1е. Тимофею 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (ess)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (ess)", () => {
		assert.equal(p.parse("2е Тимофею 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2е. Тимофею 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (ess)", () => {
		const samples = [
			"2е Тимофею 1:1",
			"2е. Тимофею 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (ess)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (ess)", () => {
		assert.equal(p.parse("К Титу 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (ess)", () => {
		const samples = [
			"К Титу 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (ess)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (ess)", () => {
		assert.equal(p.parse("К Филимону 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (ess)", () => {
		const samples = [
			"К Филимону 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (ess)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (ess)", () => {
		assert.equal(p.parse("К Евреям 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (ess)", () => {
		const samples = [
			"К Евреям 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (ess)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (ess)", () => {
		assert.equal(p.parse("От Иакова 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (ess)", () => {
		const samples = [
			"От Иакова 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (ess)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (ess)", () => {
		assert.equal(p.parse("1е Петра 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1е. Петра 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (ess)", () => {
		const samples = [
			"1е Петра 1:1",
			"1е. Петра 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (ess)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (ess)", () => {
		assert.equal(p.parse("2е Петра 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2е. Петра 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (ess)", () => {
		const samples = [
			"2е Петра 1:1",
			"2е. Петра 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (ess)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (ess)", () => {
		assert.equal(p.parse("От Иуды 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (ess)", () => {
		const samples = [
			"От Иуды 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (ess)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (ess)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1е Иоанна - 3е Иоанна").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1е Иоанна – 3е Иоанна").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1е Иоанна — 3е Иоанна").osis(), "1John.1-3John.1");
	});
});
