import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/gag.js";

describe("Localized book Rev (gag)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (gag)", () => {
		assert.equal(p.parse("Apokalipsis 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Апокалипсис 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (gag)", () => {
		const samples = [
			"Apokalipsis 1:1",
			"Апокалипсис 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (gag)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (gag)", () => {
		assert.equal(p.parse("Matfey 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Матфей 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (gag)", () => {
		const samples = [
			"Matfey 1:1",
			"Матфей 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (gag)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (gag)", () => {
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Марк 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (gag)", () => {
		const samples = [
			"Mark 1:1",
			"Марк 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (gag)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (gag)", () => {
		assert.equal(p.parse("Luka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Лука 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (gag)", () => {
		const samples = [
			"Luka 1:1",
			"Лука 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (gag)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (gag)", () => {
		assert.equal(p.parse("1 İoanın 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Иоанын 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. İoanın 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Иоанын 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (gag)", () => {
		const samples = [
			"1 İoanın 1:1",
			"1 Иоанын 1:1",
			"1. İoanın 1:1",
			"1. Иоанын 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (gag)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (gag)", () => {
		assert.equal(p.parse("2 İoanın 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Иоанын 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. İoanın 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Иоанын 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (gag)", () => {
		const samples = [
			"2 İoanın 1:1",
			"2 Иоанын 1:1",
			"2. İoanın 1:1",
			"2. Иоанын 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (gag)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (gag)", () => {
		assert.equal(p.parse("3 İoanın 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Иоанын 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. İoanın 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Иоанын 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (gag)", () => {
		const samples = [
			"3 İoanın 1:1",
			"3 Иоанын 1:1",
			"3. İoanın 1:1",
			"3. Иоанын 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (gag)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (gag)", () => {
		assert.equal(p.parse("İoan 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Иоан 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (gag)", () => {
		const samples = [
			"İoan 1:1",
			"Иоан 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (gag)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (gag)", () => {
		assert.equal(p.parse("Yaptıklar 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Йаптыклар 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (gag)", () => {
		const samples = [
			"Yaptıklar 1:1",
			"Йаптыклар 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (gag)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (gag)", () => {
		assert.equal(p.parse("Romalılara 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Ромалылара 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (gag)", () => {
		const samples = [
			"Romalılara 1:1",
			"Ромалылара 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (gag)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (gag)", () => {
		assert.equal(p.parse("1 Korinflilerä 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Коринфлилерӓ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korinflilerä 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Коринфлилерӓ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (gag)", () => {
		const samples = [
			"1 Korinflilerä 1:1",
			"1 Коринфлилерӓ 1:1",
			"1. Korinflilerä 1:1",
			"1. Коринфлилерӓ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (gag)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (gag)", () => {
		assert.equal(p.parse("2 Korinflilerä 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Коринфлилерӓ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korinflilerä 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Коринфлилерӓ 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (gag)", () => {
		const samples = [
			"2 Korinflilerä 1:1",
			"2 Коринфлилерӓ 1:1",
			"2. Korinflilerä 1:1",
			"2. Коринфлилерӓ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (gag)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (gag)", () => {
		assert.equal(p.parse("Koloslulara 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Колослулара 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (gag)", () => {
		const samples = [
			"Koloslulara 1:1",
			"Колослулара 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (gag)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (gag)", () => {
		assert.equal(p.parse("Galatiyalılara 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Галатийалылара 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (gag)", () => {
		const samples = [
			"Galatiyalılara 1:1",
			"Галатийалылара 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (gag)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (gag)", () => {
		assert.equal(p.parse("Efeslilerä 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ефеслилерӓ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (gag)", () => {
		const samples = [
			"Efeslilerä 1:1",
			"Ефеслилерӓ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (gag)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (gag)", () => {
		assert.equal(p.parse("Filiplilerä 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Филиплилерӓ 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (gag)", () => {
		const samples = [
			"Filiplilerä 1:1",
			"Филиплилерӓ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (gag)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (gag)", () => {
		assert.equal(p.parse("1 Saloniklilerä 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Салониклилерӓ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Saloniklilerä 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Салониклилерӓ 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (gag)", () => {
		const samples = [
			"1 Saloniklilerä 1:1",
			"1 Салониклилерӓ 1:1",
			"1. Saloniklilerä 1:1",
			"1. Салониклилерӓ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (gag)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (gag)", () => {
		assert.equal(p.parse("2 Saloniklilerä 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Салониклилерӓ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Saloniklilerä 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Салониклилерӓ 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (gag)", () => {
		const samples = [
			"2 Saloniklilerä 1:1",
			"2 Салониклилерӓ 1:1",
			"2. Saloniklilerä 1:1",
			"2. Салониклилерӓ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (gag)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (gag)", () => {
		assert.equal(p.parse("1 Timofeyä 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Тимофейӓ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timofeyä 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Тимофейӓ 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (gag)", () => {
		const samples = [
			"1 Timofeyä 1:1",
			"1 Тимофейӓ 1:1",
			"1. Timofeyä 1:1",
			"1. Тимофейӓ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (gag)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (gag)", () => {
		assert.equal(p.parse("2 Timofeyä 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Тимофейӓ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timofeyä 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Тимофейӓ 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (gag)", () => {
		const samples = [
			"2 Timofeyä 1:1",
			"2 Тимофейӓ 1:1",
			"2. Timofeyä 1:1",
			"2. Тимофейӓ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (gag)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (gag)", () => {
		assert.equal(p.parse("Tita 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Тита 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (gag)", () => {
		const samples = [
			"Tita 1:1",
			"Тита 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (gag)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (gag)", () => {
		assert.equal(p.parse("Filimona 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Филимона 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (gag)", () => {
		const samples = [
			"Filimona 1:1",
			"Филимона 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (gag)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (gag)", () => {
		assert.equal(p.parse("Çıfıtlara 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Чыфытлара 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (gag)", () => {
		const samples = [
			"Çıfıtlara 1:1",
			"Чыфытлара 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (gag)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (gag)", () => {
		assert.equal(p.parse("İakovun 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Иаковун 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (gag)", () => {
		const samples = [
			"İakovun 1:1",
			"Иаковун 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (gag)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (gag)", () => {
		assert.equal(p.parse("1 Petrinin 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Петринин 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Petrinin 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Петринин 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (gag)", () => {
		const samples = [
			"1 Petrinin 1:1",
			"1 Петринин 1:1",
			"1. Petrinin 1:1",
			"1. Петринин 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (gag)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (gag)", () => {
		assert.equal(p.parse("2 Petrinin 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Петринин 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Petrinin 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Петринин 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (gag)", () => {
		const samples = [
			"2 Petrinin 1:1",
			"2 Петринин 1:1",
			"2. Petrinin 1:1",
			"2. Петринин 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (gag)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (gag)", () => {
		assert.equal(p.parse("İudanın 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Иуданын 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (gag)", () => {
		const samples = [
			"İudanın 1:1",
			"Иуданын 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (gag)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (gag)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 İoanın - 3 İoanın").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 İoanın – 3 İoanın").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 İoanın — 3 İoanın").osis(), "1John.1-3John.1");
	});
});
