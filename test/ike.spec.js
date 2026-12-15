import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/ike.js";

describe("Localized book Gen (ike)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (ike)", () => {
		assert.equal(p.parse("ᒨᓯᓯ ᓯᕗᓪᓖᑦ 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Genesis 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gen. 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (ike)", () => {
		const samples = [
			"ᒨᓯᓯ ᓯᕗᓪᓖᑦ 1:1",
			"Genesis 1:1",
			"Gen. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (ike)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (ike)", () => {
		assert.equal(p.parse("ᒨᓯᓯ ᐂᑉᐸᖏᑦ 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Exodus 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Ex. 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (ike)", () => {
		const samples = [
			"ᒨᓯᓯ ᐂᑉᐸᖏᑦ 1:1",
			"Exodus 1:1",
			"Ex. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (ike)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (ike)", () => {
		assert.equal(p.parse("Leviticus 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("ᒨᓯᓯ ᐱᖓᔪᖏᑦ 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lev. 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (ike)", () => {
		const samples = [
			"Leviticus 1:1",
			"ᒨᓯᓯ ᐱᖓᔪᖏᑦ 1:1",
			"Lev. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (ike)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (ike)", () => {
		assert.equal(p.parse("ᒨᓯᓯ ᓯᑕᒪᖏᑦ 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Numbers 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Num. 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (ike)", () => {
		const samples = [
			"ᒨᓯᓯ ᓯᑕᒪᖏᑦ 1:1",
			"Numbers 1:1",
			"Num. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (ike)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (ike)", () => {
		assert.equal(p.parse("Jeremiab Ogguarutigijangit 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("ᔨᕆᒤᐊᐅᑉ ᐅᒡᒍᐊᕐᓂᖏᑦ 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("ᐅᒡᒍᐊᕐᓃᑦ 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (ike)", () => {
		const samples = [
			"Jeremiab Ogguarutigijangit 1:1",
			"ᔨᕆᒤᐊᐅᑉ ᐅᒡᒍᐊᕐᓂᖏᑦ 1:1",
			"ᐅᒡᒍᐊᕐᓃᑦ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (ike)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (ike)", () => {
		assert.equal(p.parse("Takotitaunermik 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("ᔪᐊᓇᓯᐅᑉ ᑕᑯᑎᑕᐅᓂᖏᑦ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Takot. 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("ᑕᑯᑎ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (ike)", () => {
		const samples = [
			"Takotitaunermik 1:1",
			"ᔪᐊᓇᓯᐅᑉ ᑕᑯᑎᑕᐅᓂᖏᑦ 1:1",
			"Takot. 1:1",
			"ᑕᑯᑎ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (ike)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (ike)", () => {
		assert.equal(p.parse("Deuteronomy 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("ᒨᓯᓯ ᑕᓪᓕᒪᖏᑦ 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deut. 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (ike)", () => {
		const samples = [
			"Deuteronomy 1:1",
			"ᒨᓯᓯ ᑕᓪᓕᒪᖏᑦ 1:1",
			"Deut. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (ike)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (ike)", () => {
		assert.equal(p.parse("ᔮᓱᐊᑉ ᐊᒡᓚᖏᑦ 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Josua 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Jos. 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("ᔮᓱᐊ 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (ike)", () => {
		const samples = [
			"ᔮᓱᐊᑉ ᐊᒡᓚᖏᑦ 1:1",
			"Josua 1:1",
			"Jos. 1:1",
			"ᔮᓱᐊ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (ike)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (ike)", () => {
		assert.equal(p.parse("ᐃᓗᐊᕐᓮᔩᑦ ᐊᒡᓚᖏᑦ 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Idluarsaijut 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("ᐃᓗᐊᕐᓮᔩᑦ 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Idl. 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (ike)", () => {
		const samples = [
			"ᐃᓗᐊᕐᓮᔩᑦ ᐊᒡᓚᖏᑦ 1:1",
			"Idluarsaijut 1:1",
			"ᐃᓗᐊᕐᓮᔩᑦ 1:1",
			"Idl. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (ike)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (ike)", () => {
		assert.equal(p.parse("ᕉᑎᐅᑉ ᐅᓂᒃᑲᐅᓯᓂᖓ 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Ruth 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("ᕉᑎᐅᑉ 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (ike)", () => {
		const samples = [
			"ᕉᑎᐅᑉ ᐅᓂᒃᑲᐅᓯᓂᖓ 1:1",
			"Ruth 1:1",
			"ᕉᑎᐅᑉ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (ike)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (ike)", () => {
		assert.equal(p.parse("ᐂᓮᐊᓯᐅᑉ ᐊᒡᓚᖏᑦ 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Jesaiase 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Jes. 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("ᐂᓮᐊᓯ 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (ike)", () => {
		const samples = [
			"ᐂᓮᐊᓯᐅᑉ ᐊᒡᓚᖏᑦ 1:1",
			"Jesaiase 1:1",
			"Jes. 1:1",
			"ᐂᓮᐊᓯ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (ike)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (ike)", () => {
		assert.equal(p.parse("1 Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sam. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sam. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I Sam. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. Sam. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("ᓴᒧᐃᓕ ᓯᕗᓪᓖᑦ 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (ike)", () => {
		const samples = [
			"1 Samuel 1:1",
			"1 Sam. 1:1",
			"1. Samuel 1:1",
			"1. Sam. 1:1",
			"I Samuel 1:1",
			"I Sam. 1:1",
			"I. Samuel 1:1",
			"I. Sam. 1:1",
			"ᓴᒧᐃᓕ ᓯᕗᓪᓖᑦ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (ike)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (ike)", () => {
		assert.equal(p.parse("2 Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sam. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sam. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II Sam. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Sam. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("ᓴᒧᐃᓕ ᐂᑉᐸᖏᑦ 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (ike)", () => {
		const samples = [
			"2 Samuel 1:1",
			"2 Sam. 1:1",
			"2. Samuel 1:1",
			"2. Sam. 1:1",
			"II Samuel 1:1",
			"II Sam. 1:1",
			"II. Samuel 1:1",
			"II. Sam. 1:1",
			"ᓴᒧᐃᓕ ᐂᑉᐸᖏᑦ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (ike)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (ike)", () => {
		assert.equal(p.parse("1 Atannit 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Atan. 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Atannit 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Atan. 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I Atannit 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I Atan. 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I. Atannit 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I. Atan. 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("ᐊᑕᓃᑦ ᓯᕗᓪᓖᑦ 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (ike)", () => {
		const samples = [
			"1 Atannit 1:1",
			"1 Atan. 1:1",
			"1. Atannit 1:1",
			"1. Atan. 1:1",
			"I Atannit 1:1",
			"I Atan. 1:1",
			"I. Atannit 1:1",
			"I. Atan. 1:1",
			"ᐊᑕᓃᑦ ᓯᕗᓪᓖᑦ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (ike)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (ike)", () => {
		assert.equal(p.parse("2 Atannit 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Atan. 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Atannit 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Atan. 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II Atannit 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II Atan. 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II. Atannit 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II. Atan. 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("ᐊᑕᓃᑦ ᐂᑉᐸᖏᑦ 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (ike)", () => {
		const samples = [
			"2 Atannit 1:1",
			"2 Atan. 1:1",
			"2. Atannit 1:1",
			"2. Atan. 1:1",
			"II Atannit 1:1",
			"II Atan. 1:1",
			"II. Atannit 1:1",
			"II. Atan. 1:1",
			"ᐊᑕᓃᑦ ᐂᑉᐸᖏᑦ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (ike)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (ike)", () => {
		assert.equal(p.parse("1 Kronika 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Kronika 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I Kronika 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Kronika 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("ᑯᕉᓂᑲ ᓯᕗᓪᓖᑦ 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (ike)", () => {
		const samples = [
			"1 Kronika 1:1",
			"1. Kronika 1:1",
			"I Kronika 1:1",
			"I. Kronika 1:1",
			"ᑯᕉᓂᑲ ᓯᕗᓪᓖᑦ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (ike)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (ike)", () => {
		assert.equal(p.parse("2 Kronika 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Kronika 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Kronika 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Kronika 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("ᑯᕉᓂᑲ ᐂᑉᐸᖏᑦ 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (ike)", () => {
		const samples = [
			"2 Kronika 1:1",
			"2. Kronika 1:1",
			"II Kronika 1:1",
			"II. Kronika 1:1",
			"ᑯᕉᓂᑲ ᐂᑉᐸᖏᑦ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (ike)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (ike)", () => {
		assert.equal(p.parse("ᐄᓱᕋᐅᑉ ᐊᒡᓚᖏᑦ 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Esra 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("ᐄᓱᕋ 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (ike)", () => {
		const samples = [
			"ᐄᓱᕋᐅᑉ ᐊᒡᓚᖏᑦ 1:1",
			"Esra 1:1",
			"ᐄᓱᕋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (ike)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (ike)", () => {
		assert.equal(p.parse("ᓂᕼᐃᒤᐊᐅᑉ ᐊᒡᓚᖏᑦ 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nehemia 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("ᓂᕼᐃᒤᐊ 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (ike)", () => {
		const samples = [
			"ᓂᕼᐃᒤᐊᐅᑉ ᐊᒡᓚᖏᑦ 1:1",
			"Nehemia 1:1",
			"ᓂᕼᐃᒤᐊ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (ike)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (ike)", () => {
		assert.equal(p.parse("ᐃᔅᑕᐅᑉ ᐊᒡᓚᖏᑦ 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Ester 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("ᐃᔅᑕᕐ 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (ike)", () => {
		const samples = [
			"ᐃᔅᑕᐅᑉ ᐊᒡᓚᖏᑦ 1:1",
			"Ester 1:1",
			"ᐃᔅᑕᕐ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (ike)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (ike)", () => {
		assert.equal(p.parse("ᔫᐱᐅᑉ ᐊᒡᓚᖏᑦ 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Hiobe. 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Hiobe 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("ᔫᐱ 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (ike)", () => {
		const samples = [
			"ᔫᐱᐅᑉ ᐊᒡᓚᖏᑦ 1:1",
			"Hiobe. 1:1",
			"Hiobe 1:1",
			"ᔫᐱ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (ike)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (ike)", () => {
		assert.equal(p.parse("Imgerut 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("ᐃᓐᖏᕈᑎᑦ 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("ᐃᓐᖏᕈᑦ 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Img. 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (ike)", () => {
		const samples = [
			"Imgerut 1:1",
			"ᐃᓐᖏᕈᑎᑦ 1:1",
			"ᐃᓐᖏᕈᑦ 1:1",
			"Img. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (ike)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (ike)", () => {
		assert.equal(p.parse("ᓲᓗᒨᓂᐅᑉ ᐅᖃᓪᓚᖕᓂᖏᑦ 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Salomob Okâl 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Sal. oᴋâl. 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("ᓲᓗᒨᓂ 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (ike)", () => {
		const samples = [
			"ᓲᓗᒨᓂᐅᑉ ᐅᖃᓪᓚᖕᓂᖏᑦ 1:1",
			"Salomob Okâl 1:1",
			"Sal. oᴋâl. 1:1",
			"ᓲᓗᒨᓂ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (ike)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (ike)", () => {
		assert.equal(p.parse("ᐃᓕᓯᒪᓃᑦ ᐃᒃᓖᓯᐊᓯᑏᔅ 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Okaluktok 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("ᐃᒃᓕᓯᐊᔅᑏᔅ 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (ike)", () => {
		const samples = [
			"ᐃᓕᓯᒪᓃᑦ ᐃᒃᓖᓯᐊᓯᑏᔅ 1:1",
			"Okaluktok 1:1",
			"ᐃᒃᓕᓯᐊᔅᑏᔅ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (ike)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (ike)", () => {
		assert.equal(p.parse("ᓲᓗᒨᓂᐅᑉ ᐃᓐᖏᕈᓯᖏᑦ 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Imgerusersoak 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("ᐃᓐᖏᕈᓰᑦ 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (ike)", () => {
		const samples = [
			"ᓲᓗᒨᓂᐅᑉ ᐃᓐᖏᕈᓯᖏᑦ 1:1",
			"Imgerusersoak 1:1",
			"ᐃᓐᖏᕈᓰᑦ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (ike)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (ike)", () => {
		assert.equal(p.parse("ᔨᕆᒤᐊᐅᑉ ᐊᒡᓚᖏᑦ 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jeremia 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer. 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("ᔨᕆᒤᐊ 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (ike)", () => {
		const samples = [
			"ᔨᕆᒤᐊᐅᑉ ᐊᒡᓚᖏᑦ 1:1",
			"Jeremia 1:1",
			"Jer. 1:1",
			"ᔨᕆᒤᐊ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (ike)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (ike)", () => {
		assert.equal(p.parse("ᐃᓯᑭᐊᓕᐅᑉ ᐊᒡᓚᖏᑦ 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Hesekiel 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("ᐃᓯᑭᐊᓕ 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Hes. 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (ike)", () => {
		const samples = [
			"ᐃᓯᑭᐊᓕᐅᑉ ᐊᒡᓚᖏᑦ 1:1",
			"Hesekiel 1:1",
			"ᐃᓯᑭᐊᓕ 1:1",
			"Hes. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (ike)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (ike)", () => {
		assert.equal(p.parse("ᑖᓂᐊᓕᐅᑉ ᐊᒡᓚᖏᑦ 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Daniel 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("ᑖᓂᐊᓕ 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (ike)", () => {
		const samples = [
			"ᑖᓂᐊᓕᐅᑉ ᐊᒡᓚᖏᑦ 1:1",
			"Daniel 1:1",
			"ᑖᓂᐊᓕ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (ike)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (ike)", () => {
		assert.equal(p.parse("ᕼᐆᓯᐊᑉ ᐊᒡᓚᖏᑦ 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hosea 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos. 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("ᕼᐆᓯᐊ 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (ike)", () => {
		const samples = [
			"ᕼᐆᓯᐊᑉ ᐊᒡᓚᖏᑦ 1:1",
			"Hosea 1:1",
			"Hos. 1:1",
			"ᕼᐆᓯᐊ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (ike)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (ike)", () => {
		assert.equal(p.parse("ᔪᐃᓕᐅᑉ ᐊᒡᓚᖏᑦ 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Joel 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("ᔪᐃᓕ 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (ike)", () => {
		const samples = [
			"ᔪᐃᓕᐅᑉ ᐊᒡᓚᖏᑦ 1:1",
			"Joel 1:1",
			"ᔪᐃᓕ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (ike)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (ike)", () => {
		assert.equal(p.parse("ᐂᒨᓯᐅᑉ ᐊᒡᓚᖏᑦ 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amos 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("ᐂᒨᓯ 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (ike)", () => {
		const samples = [
			"ᐂᒨᓯᐅᑉ ᐊᒡᓚᖏᑦ 1:1",
			"Amos 1:1",
			"ᐂᒨᓯ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (ike)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (ike)", () => {
		assert.equal(p.parse("ᐅᐸᑍᐊᑉ ᐊᒡᓚᖏᑦ 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obadia 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("ᐅᐸᑍᐊ 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (ike)", () => {
		const samples = [
			"ᐅᐸᑍᐊᑉ ᐊᒡᓚᖏᑦ 1:1",
			"Obadia 1:1",
			"ᐅᐸᑍᐊ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (ike)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (ike)", () => {
		assert.equal(p.parse("ᔫᓇᐅᑉ ᐊᒡᓚᖏᑦ 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jona 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("ᔫᓇ 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (ike)", () => {
		const samples = [
			"ᔫᓇᐅᑉ ᐊᒡᓚᖏᑦ 1:1",
			"Jona 1:1",
			"ᔫᓇ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (ike)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (ike)", () => {
		assert.equal(p.parse("ᒤᑲᐅᑉ ᐊᒡᓚᖏᑦ 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Migga 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("ᒤᑲ 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (ike)", () => {
		const samples = [
			"ᒤᑲᐅᑉ ᐊᒡᓚᖏᑦ 1:1",
			"Migga 1:1",
			"ᒤᑲ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (ike)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (ike)", () => {
		assert.equal(p.parse("ᓇᕼᐅᒥᐅᑉ ᐊᒡᓚᖏᑦ 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nahum 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("ᓇᕼᐅᒥ 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (ike)", () => {
		const samples = [
			"ᓇᕼᐅᒥᐅᑉ ᐊᒡᓚᖏᑦ 1:1",
			"Nahum 1:1",
			"ᓇᕼᐅᒥ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (ike)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (ike)", () => {
		assert.equal(p.parse("ᕼᐊᐸᑲᐅᑉ ᐊᒡᓚᖏᑦ 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Habakûb 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab. 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("ᕼᐊᐸᑲ 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (ike)", () => {
		const samples = [
			"ᕼᐊᐸᑲᐅᑉ ᐊᒡᓚᖏᑦ 1:1",
			"Habakûb 1:1",
			"Hab. 1:1",
			"ᕼᐊᐸᑲ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (ike)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (ike)", () => {
		assert.equal(p.parse("ᔨᐸᓁᐊᐅᑉ ᐊᒡᓚᖏᑦ 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sefania 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("ᔨᐸᓁᐊ 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (ike)", () => {
		const samples = [
			"ᔨᐸᓁᐊᐅᑉ ᐊᒡᓚᖏᑦ 1:1",
			"Sefania 1:1",
			"ᔨᐸᓁᐊ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (ike)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (ike)", () => {
		assert.equal(p.parse("ᕼᐊᒊᑉ ᐊᒡᓚᖏᑦ 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Haggai 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hagg. 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("ᕼᐊᒊ 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (ike)", () => {
		const samples = [
			"ᕼᐊᒊᑉ ᐊᒡᓚᖏᑦ 1:1",
			"Haggai 1:1",
			"Hagg. 1:1",
			"ᕼᐊᒊ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (ike)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (ike)", () => {
		assert.equal(p.parse("ᓴᑲᕅᐊᐅᑉ ᐊᒡᓚᖏᑦ 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Saggaria 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Sagg. 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("ᓴᑲᕅᐊ 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (ike)", () => {
		const samples = [
			"ᓴᑲᕅᐊᐅᑉ ᐊᒡᓚᖏᑦ 1:1",
			"Saggaria 1:1",
			"Sagg. 1:1",
			"ᓴᑲᕅᐊ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (ike)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (ike)", () => {
		assert.equal(p.parse("ᒪᓚᑬᑉ ᐊᒡᓚᖏᑦ 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mâlaki 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal. 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("ᒪᓚᑬ 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (ike)", () => {
		const samples = [
			"ᒪᓚᑬᑉ ᐊᒡᓚᖏᑦ 1:1",
			"Mâlaki 1:1",
			"Mal. 1:1",
			"ᒪᓚᑬ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (ike)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (ike)", () => {
		assert.equal(p.parse("Maatiusiup Aglangit 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("ᒫᑎᐅᓯᐅᑉ ᐊᒡᓚᖏᑦ 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Maatiusi 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mattêuse 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matt. 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("ᒫᑎᐅᓯ 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (ike)", () => {
		const samples = [
			"Maatiusiup Aglangit 1:1",
			"ᒫᑎᐅᓯᐅᑉ ᐊᒡᓚᖏᑦ 1:1",
			"Maatiusi 1:1",
			"Mattêuse 1:1",
			"Matt. 1:1",
			"ᒫᑎᐅᓯ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (ike)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (ike)", () => {
		assert.equal(p.parse("Maakusiup Aglangit 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("ᒫᑯᓯᐅᑉ ᐊᒡᓚᖏᑦ 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Maakusi 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Markuse 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mark. 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("ᒫᑯᓯ 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (ike)", () => {
		const samples = [
			"Maakusiup Aglangit 1:1",
			"ᒫᑯᓯᐅᑉ ᐊᒡᓚᖏᑦ 1:1",
			"Maakusi 1:1",
			"Markuse 1:1",
			"Mark. 1:1",
			"ᒫᑯᓯ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (ike)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (ike)", () => {
		assert.equal(p.parse("Luukasiup Aglangit 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("ᓘᑲᓯᐅᑉ ᐊᒡᓚᖏᑦ 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luukasi 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lukase 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk. 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("ᓘᑲᓯ 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (ike)", () => {
		const samples = [
			"Luukasiup Aglangit 1:1",
			"ᓘᑲᓯᐅᑉ ᐊᒡᓚᖏᑦ 1:1",
			"Luukasi 1:1",
			"Lukase 1:1",
			"Luk. 1:1",
			"ᓘᑲᓯ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (ike)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (ike)", () => {
		assert.equal(p.parse("ᔪᐊᓇᓯ ᓯᕗᓪᓖᑦ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Johannesib 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 ᔪᐊᓇᓯ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Johannesib 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. ᔪᐊᓇᓯ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Johannesib 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I ᔪᐊᓇᓯ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Johannesib 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. ᔪᐊᓇᓯ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (ike)", () => {
		const samples = [
			"ᔪᐊᓇᓯ ᓯᕗᓪᓖᑦ 1:1",
			"1 Johannesib 1:1",
			"1 ᔪᐊᓇᓯ 1:1",
			"1. Johannesib 1:1",
			"1. ᔪᐊᓇᓯ 1:1",
			"I Johannesib 1:1",
			"I ᔪᐊᓇᓯ 1:1",
			"I. Johannesib 1:1",
			"I. ᔪᐊᓇᓯ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (ike)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (ike)", () => {
		assert.equal(p.parse("ᔪᐊᓇᓯᐅᑉ ᐂᑉᐸᖏᑦ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Johannesib 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 ᔪᐊᓇᓯ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Johannesib 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. ᔪᐊᓇᓯ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Johannesib 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II ᔪᐊᓇᓯ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Johannesib 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. ᔪᐊᓇᓯ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (ike)", () => {
		const samples = [
			"ᔪᐊᓇᓯᐅᑉ ᐂᑉᐸᖏᑦ 1:1",
			"2 Johannesib 1:1",
			"2 ᔪᐊᓇᓯ 1:1",
			"2. Johannesib 1:1",
			"2. ᔪᐊᓇᓯ 1:1",
			"II Johannesib 1:1",
			"II ᔪᐊᓇᓯ 1:1",
			"II. Johannesib 1:1",
			"II. ᔪᐊᓇᓯ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (ike)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (ike)", () => {
		assert.equal(p.parse("III Johannesib 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("ᔪᐊᓇᓯᐅᑉ ᐱᖓᔪᖏᑦ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 ᔪᐊᓇᓯ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (ike)", () => {
		const samples = [
			"III Johannesib 1:1",
			"ᔪᐊᓇᓯᐅᑉ ᐱᖓᔪᖏᑦ 1:1",
			"3 ᔪᐊᓇᓯ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (ike)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (ike)", () => {
		assert.equal(p.parse("Juanasiup Aglangit 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ᔪᐊᓇᓯᐅᑉ ᐊᒡᓚᖏᑦ 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Johannese 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Juanasi 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Joh. 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ᔪᐊᓇᓯ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (ike)", () => {
		const samples = [
			"Juanasiup Aglangit 1:1",
			"ᔪᐊᓇᓯᐅᑉ ᐊᒡᓚᖏᑦ 1:1",
			"Johannese 1:1",
			"Juanasi 1:1",
			"Joh. 1:1",
			"ᔪᐊᓇᓯ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (ike)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (ike)", () => {
		assert.equal(p.parse("Apostelit Piniarningit 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("ᐋᐴᓯᑕᓖᑦ ᐱᓂᐊᕐᓂᖏᑦ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Ap. pin. 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("ᐋᐴᓯᑕᓖᑦ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (ike)", () => {
		const samples = [
			"Apostelit Piniarningit 1:1",
			"ᐋᐴᓯᑕᓖᑦ ᐱᓂᐊᕐᓂᖏᑦ 1:1",
			"Ap. pin. 1:1",
			"ᐋᐴᓯᑕᓖᑦ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (ike)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (ike)", () => {
		assert.equal(p.parse("Rômiunut 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("ᕉᒪᒥᐅᓄᑦ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom. 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (ike)", () => {
		const samples = [
			"Rômiunut 1:1",
			"ᕉᒪᒥᐅᓄᑦ 1:1",
			"Rom. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (ike)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (ike)", () => {
		assert.equal(p.parse("1 Korintemiunut 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kor. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 ᑯᕆᓐᑎ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korintemiunut 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kor. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. ᑯᕆᓐᑎ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Korintemiunut 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Kor. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I ᑯᕆᓐᑎ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Korintemiunut 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Kor. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. ᑯᕆᓐᑎ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("ᑯᕆᓐᑎᐊᒥᐅᓄᑦ ᓯᕗᓪᓖᑦ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (ike)", () => {
		const samples = [
			"1 Korintemiunut 1:1",
			"1 Kor. 1:1",
			"1 ᑯᕆᓐᑎ 1:1",
			"1. Korintemiunut 1:1",
			"1. Kor. 1:1",
			"1. ᑯᕆᓐᑎ 1:1",
			"I Korintemiunut 1:1",
			"I Kor. 1:1",
			"I ᑯᕆᓐᑎ 1:1",
			"I. Korintemiunut 1:1",
			"I. Kor. 1:1",
			"I. ᑯᕆᓐᑎ 1:1",
			"ᑯᕆᓐᑎᐊᒥᐅᓄᑦ ᓯᕗᓪᓖᑦ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (ike)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (ike)", () => {
		assert.equal(p.parse("2 Korintemiunut 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kor. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 ᑯᕆᓐᑎ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korintemiunut 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kor. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. ᑯᕆᓐᑎ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Korintemiunut 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Kor. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II ᑯᕆᓐᑎ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Korintemiunut 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Kor. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. ᑯᕆᓐᑎ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("ᑯᕆᓐᑎᐊᒥᐅᓄᑦ ᐂᑉᐸᖏᑦ 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (ike)", () => {
		const samples = [
			"2 Korintemiunut 1:1",
			"2 Kor. 1:1",
			"2 ᑯᕆᓐᑎ 1:1",
			"2. Korintemiunut 1:1",
			"2. Kor. 1:1",
			"2. ᑯᕆᓐᑎ 1:1",
			"II Korintemiunut 1:1",
			"II Kor. 1:1",
			"II ᑯᕆᓐᑎ 1:1",
			"II. Korintemiunut 1:1",
			"II. Kor. 1:1",
			"II. ᑯᕆᓐᑎ 1:1",
			"ᑯᕆᓐᑎᐊᒥᐅᓄᑦ ᐂᑉᐸᖏᑦ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (ike)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (ike)", () => {
		assert.equal(p.parse("Kolossamiunut 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("ᑯᓘᓯᐊᒥᐅᓄᑦ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("ᑯᓘᓯ 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (ike)", () => {
		const samples = [
			"Kolossamiunut 1:1",
			"ᑯᓘᓯᐊᒥᐅᓄᑦ 1:1",
			"ᑯᓘᓯ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (ike)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (ike)", () => {
		assert.equal(p.parse("Galâtsiamiunut 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("ᒐᓔᑎᐊᒥᐅᓄᑦ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("ᒐᓔᑎ 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (ike)", () => {
		const samples = [
			"Galâtsiamiunut 1:1",
			"ᒐᓔᑎᐊᒥᐅᓄᑦ 1:1",
			"ᒐᓔᑎ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (ike)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (ike)", () => {
		assert.equal(p.parse("Efêsusemiunut 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ᐃᐱᓯᒥᐅᓄᑦ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ᐃᐱᓯ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (ike)", () => {
		const samples = [
			"Efêsusemiunut 1:1",
			"ᐃᐱᓯᒥᐅᓄᑦ 1:1",
			"ᐃᐱᓯ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (ike)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (ike)", () => {
		assert.equal(p.parse("Filippimiunut 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ᐱᓕᐱᒥᐅᓄᑦ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ᐱᓕᐱ 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (ike)", () => {
		const samples = [
			"Filippimiunut 1:1",
			"ᐱᓕᐱᒥᐅᓄᑦ 1:1",
			"ᐱᓕᐱ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (ike)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (ike)", () => {
		assert.equal(p.parse("1 Tessalônikamiunut 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 ᑎᓴᓗᓁ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tessalônikamiunut 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. ᑎᓴᓗᓁ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Tessalônikamiunut 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I ᑎᓴᓗᓁ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Tessalônikamiunut 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. ᑎᓴᓗᓁ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("ᑎᓴᓗᓁᑲᒥᐅᓄᑦ ᓯᕗᓪᓖᑦ 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (ike)", () => {
		const samples = [
			"1 Tessalônikamiunut 1:1",
			"1 ᑎᓴᓗᓁ 1:1",
			"1. Tessalônikamiunut 1:1",
			"1. ᑎᓴᓗᓁ 1:1",
			"I Tessalônikamiunut 1:1",
			"I ᑎᓴᓗᓁ 1:1",
			"I. Tessalônikamiunut 1:1",
			"I. ᑎᓴᓗᓁ 1:1",
			"ᑎᓴᓗᓁᑲᒥᐅᓄᑦ ᓯᕗᓪᓖᑦ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (ike)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (ike)", () => {
		assert.equal(p.parse("2 Tessalônikamiunut 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 ᑎᓴᓗᓁ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tessalônikamiunut 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. ᑎᓴᓗᓁ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Tessalônikamiunut 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II ᑎᓴᓗᓁ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Tessalônikamiunut 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. ᑎᓴᓗᓁ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("ᑎᓴᓗᓁᑲᒥᐅᓄᑦ ᐂᑉᐸᖏᑦ 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (ike)", () => {
		const samples = [
			"2 Tessalônikamiunut 1:1",
			"2 ᑎᓴᓗᓁ 1:1",
			"2. Tessalônikamiunut 1:1",
			"2. ᑎᓴᓗᓁ 1:1",
			"II Tessalônikamiunut 1:1",
			"II ᑎᓴᓗᓁ 1:1",
			"II. Tessalônikamiunut 1:1",
			"II. ᑎᓴᓗᓁ 1:1",
			"ᑎᓴᓗᓁᑲᒥᐅᓄᑦ ᐂᑉᐸᖏᑦ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (ike)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (ike)", () => {
		assert.equal(p.parse("1 Timôteusemut 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 ᑎᒧᑎ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timôteusemut 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. ᑎᒧᑎ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Timôteusemut 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I ᑎᒧᑎ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Timôteusemut 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. ᑎᒧᑎ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("ᑎᒧᑎᒧᑦ ᓯᕗᓪᓖᑦ 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (ike)", () => {
		const samples = [
			"1 Timôteusemut 1:1",
			"1 ᑎᒧᑎ 1:1",
			"1. Timôteusemut 1:1",
			"1. ᑎᒧᑎ 1:1",
			"I Timôteusemut 1:1",
			"I ᑎᒧᑎ 1:1",
			"I. Timôteusemut 1:1",
			"I. ᑎᒧᑎ 1:1",
			"ᑎᒧᑎᒧᑦ ᓯᕗᓪᓖᑦ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (ike)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (ike)", () => {
		assert.equal(p.parse("2 Timôteusemut 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 ᑎᒧᑎ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timôteusemut 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. ᑎᒧᑎ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Timôteusemut 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II ᑎᒧᑎ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Timôteusemut 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. ᑎᒧᑎ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("ᑎᒧᑎᒧᑦ ᐂᑉᐸᖏᑦ 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (ike)", () => {
		const samples = [
			"2 Timôteusemut 1:1",
			"2 ᑎᒧᑎ 1:1",
			"2. Timôteusemut 1:1",
			"2. ᑎᒧᑎ 1:1",
			"II Timôteusemut 1:1",
			"II ᑎᒧᑎ 1:1",
			"II. Timôteusemut 1:1",
			"II. ᑎᒧᑎ 1:1",
			"ᑎᒧᑎᒧᑦ ᐂᑉᐸᖏᑦ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (ike)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (ike)", () => {
		assert.equal(p.parse("Titusemut 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("ᑍᑑᓯᒧᑦ 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("ᑍᑑᓯᑦ 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (ike)", () => {
		const samples = [
			"Titusemut 1:1",
			"ᑍᑑᓯᒧᑦ 1:1",
			"ᑍᑑᓯᑦ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (ike)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (ike)", () => {
		assert.equal(p.parse("Filemônemut 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ᐰᓕᒨᓂᒧᑦ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ᐰᓕᒨ 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (ike)", () => {
		const samples = [
			"Filemônemut 1:1",
			"ᐰᓕᒨᓂᒧᑦ 1:1",
			"ᐰᓕᒨ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (ike)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (ike)", () => {
		assert.equal(p.parse("Ebrêerinut 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ᐄᑉᕈᐃᓄᑦ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ebr. 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (ike)", () => {
		const samples = [
			"Ebrêerinut 1:1",
			"ᐄᑉᕈᐃᓄᑦ 1:1",
			"Ebr. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (ike)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (ike)", () => {
		assert.equal(p.parse("ᔧᒥᓯᐅᑉ ᐊᒡᓚᖏᑦ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jâkobusib 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ᔧᒥᓯ 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (ike)", () => {
		const samples = [
			"ᔧᒥᓯᐅᑉ ᐊᒡᓚᖏᑦ 1:1",
			"Jâkobusib 1:1",
			"ᔧᒥᓯ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (ike)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (ike)", () => {
		assert.equal(p.parse("ᐲᑦᑐᕉᓯ ᓯᕗᓪᓖᑦ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pêtrusib 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Petr. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 ᐲᑦᑐᕉᓯ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pêtrusib 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Petr. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. ᐲᑦᑐᕉᓯ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Pêtrusib 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Petr. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I ᐲᑦᑐᕉᓯ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Pêtrusib 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Petr. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. ᐲᑦᑐᕉᓯ 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (ike)", () => {
		const samples = [
			"ᐲᑦᑐᕉᓯ ᓯᕗᓪᓖᑦ 1:1",
			"1 Pêtrusib 1:1",
			"1 Petr. 1:1",
			"1 ᐲᑦᑐᕉᓯ 1:1",
			"1. Pêtrusib 1:1",
			"1. Petr. 1:1",
			"1. ᐲᑦᑐᕉᓯ 1:1",
			"I Pêtrusib 1:1",
			"I Petr. 1:1",
			"I ᐲᑦᑐᕉᓯ 1:1",
			"I. Pêtrusib 1:1",
			"I. Petr. 1:1",
			"I. ᐲᑦᑐᕉᓯ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (ike)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (ike)", () => {
		assert.equal(p.parse("ᐲᑦᑐᕉᓯ ᐂᑉᐸᖏᑦ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pêtrusib 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Petr. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 ᐲᑦᑐᕉᓯ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pêtrusib 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Petr. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. ᐲᑦᑐᕉᓯ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Pêtrusib 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Petr. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II ᐲᑦᑐᕉᓯ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Pêtrusib 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Petr. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. ᐲᑦᑐᕉᓯ 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (ike)", () => {
		const samples = [
			"ᐲᑦᑐᕉᓯ ᐂᑉᐸᖏᑦ 1:1",
			"2 Pêtrusib 1:1",
			"2 Petr. 1:1",
			"2 ᐲᑦᑐᕉᓯ 1:1",
			"2. Pêtrusib 1:1",
			"2. Petr. 1:1",
			"2. ᐲᑦᑐᕉᓯ 1:1",
			"II Pêtrusib 1:1",
			"II Petr. 1:1",
			"II ᐲᑦᑐᕉᓯ 1:1",
			"II. Pêtrusib 1:1",
			"II. Petr. 1:1",
			"II. ᐲᑦᑐᕉᓯ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (ike)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (ike)", () => {
		assert.equal(p.parse("ᔫᑎᐅᑉ ᐊᒡᓚᖏᑦ 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jûdasib 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("ᔫᑎᐅᑉ 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (ike)", () => {
		const samples = [
			"ᔫᑎᐅᑉ ᐊᒡᓚᖏᑦ 1:1",
			"Jûdasib 1:1",
			"ᔫᑎᐅᑉ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (ike)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (ike)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("ᔪᐊᓇᓯ ᓯᕗᓪᓖᑦ - III Johannesib").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("ᔪᐊᓇᓯ ᓯᕗᓪᓖᑦ – III Johannesib").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("ᔪᐊᓇᓯ ᓯᕗᓪᓖᑦ — III Johannesib").osis(), "1John.1-3John.1");
	});
});
