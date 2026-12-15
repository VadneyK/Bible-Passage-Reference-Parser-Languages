import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/mpe.js";

describe("Localized book Rev (mpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (mpe)", () => {
		assert.equal(p.parse("Dɛnɛɛ Pɛrka Yowanisik 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Dpy 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (mpe)", () => {
		const samples = [
			"Dɛnɛɛ Pɛrka Yowanisik 1:1",
			"Dpy 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (mpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (mpe)", () => {
		assert.equal(p.parse("Maatiyoos 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Maa. 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (mpe)", () => {
		const samples = [
			"Maatiyoos 1:1",
			"Maa. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (mpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (mpe)", () => {
		assert.equal(p.parse("Markoos 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mar. 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (mpe)", () => {
		const samples = [
			"Markoos 1:1",
			"Mar. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (mpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (mpe)", () => {
		assert.equal(p.parse("Lukaas 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk. 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (mpe)", () => {
		const samples = [
			"Lukaas 1:1",
			"Luk. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (mpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (mpe)", () => {
		assert.equal(p.parse("Jiiteen Yowanisik 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yow 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (mpe)", () => {
		const samples = [
			"Jiiteen Yowanisik 1:1",
			"3 Yow 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (mpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (mpe)", () => {
		assert.equal(p.parse("1 Yowanisik 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yow 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yowanisik 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yow 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Omoŋ Yowanisik 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Omoŋ Yow 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Omoŋ. Yowanisik 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Omoŋ. Yow 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (mpe)", () => {
		const samples = [
			"1 Yowanisik 1:1",
			"1 Yow 1:1",
			"1. Yowanisik 1:1",
			"1. Yow 1:1",
			"Omoŋ Yowanisik 1:1",
			"Omoŋ Yow 1:1",
			"Omoŋ. Yowanisik 1:1",
			"Omoŋ. Yow 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (mpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (mpe)", () => {
		assert.equal(p.parse("2 Yowanisik 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yow 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yowanisik 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yow 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Pɛɛyeen Yowanisik 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Pɛɛyeen Yow 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Pɛɛyeen. Yowanisik 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Pɛɛyeen. Yow 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (mpe)", () => {
		const samples = [
			"2 Yowanisik 1:1",
			"2 Yow 1:1",
			"2. Yowanisik 1:1",
			"2. Yow 1:1",
			"Pɛɛyeen Yowanisik 1:1",
			"Pɛɛyeen Yow 1:1",
			"Pɛɛyeen. Yowanisik 1:1",
			"Pɛɛyeen. Yow 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (mpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (mpe)", () => {
		assert.equal(p.parse("Yowanis 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yow. 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (mpe)", () => {
		const samples = [
			"Yowanis 1:1",
			"Yow. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (mpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (mpe)", () => {
		assert.equal(p.parse("Ijaag Wosɛytaanakoŋk 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Ija. 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (mpe)", () => {
		const samples = [
			"Ijaag Wosɛytaanakoŋk 1:1",
			"Ija. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (mpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (mpe)", () => {
		assert.equal(p.parse("Roome 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Roo 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (mpe)", () => {
		const samples = [
			"Roome 1:1",
			"Roo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (mpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (mpe)", () => {
		assert.equal(p.parse("1 Korontoosuk 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korontoosuk 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Omoŋ Korontoosuk 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Omoŋ Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Omoŋ. Korontoosuk 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Omoŋ. Kor 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (mpe)", () => {
		const samples = [
			"1 Korontoosuk 1:1",
			"1 Kor 1:1",
			"1. Korontoosuk 1:1",
			"1. Kor 1:1",
			"Omoŋ Korontoosuk 1:1",
			"Omoŋ Kor 1:1",
			"Omoŋ. Korontoosuk 1:1",
			"Omoŋ. Kor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (mpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (mpe)", () => {
		assert.equal(p.parse("2 Korontoosuk 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korontoosuk 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Pɛɛyeen Korontoosuk 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Pɛɛyeen Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Pɛɛyeen. Korontoosuk 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Pɛɛyeen. Kor 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (mpe)", () => {
		const samples = [
			"2 Korontoosuk 1:1",
			"2 Kor 1:1",
			"2. Korontoosuk 1:1",
			"2. Kor 1:1",
			"Pɛɛyeen Korontoosuk 1:1",
			"Pɛɛyeen Kor 1:1",
			"Pɛɛyeen. Korontoosuk 1:1",
			"Pɛɛyeen. Kor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (mpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (mpe)", () => {
		assert.equal(p.parse("Kolasiis 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (mpe)", () => {
		const samples = [
			"Kolasiis 1:1",
			"Kol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (mpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (mpe)", () => {
		assert.equal(p.parse("Gɛlatiyaa 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gɛl 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (mpe)", () => {
		const samples = [
			"Gɛlatiyaa 1:1",
			"Gɛl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (mpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (mpe)", () => {
		assert.equal(p.parse("Epesoon 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Epe 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (mpe)", () => {
		const samples = [
			"Epesoon 1:1",
			"Epe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (mpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (mpe)", () => {
		assert.equal(p.parse("Pilipisiyoos 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Phi 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (mpe)", () => {
		const samples = [
			"Pilipisiyoos 1:1",
			"Phi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (mpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (mpe)", () => {
		assert.equal(p.parse("1 Tɛsɛlonkeek 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tɛs 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tɛsɛlonkeek 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tɛs 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Omoŋ Tɛsɛlonkeek 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Omoŋ Tɛs 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Omoŋ. Tɛsɛlonkeek 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Omoŋ. Tɛs 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (mpe)", () => {
		const samples = [
			"1 Tɛsɛlonkeek 1:1",
			"1 Tɛs 1:1",
			"1. Tɛsɛlonkeek 1:1",
			"1. Tɛs 1:1",
			"Omoŋ Tɛsɛlonkeek 1:1",
			"Omoŋ Tɛs 1:1",
			"Omoŋ. Tɛsɛlonkeek 1:1",
			"Omoŋ. Tɛs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (mpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (mpe)", () => {
		assert.equal(p.parse("2 Tɛsɛlonkeek 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tɛs 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tɛsɛlonkeek 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tɛs 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Pɛɛyeen Tɛsɛlonkeek 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Pɛɛyeen Tɛs 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Pɛɛyeen. Tɛsɛlonkeek 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Pɛɛyeen. Tɛs 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (mpe)", () => {
		const samples = [
			"2 Tɛsɛlonkeek 1:1",
			"2 Tɛs 1:1",
			"2. Tɛsɛlonkeek 1:1",
			"2. Tɛs 1:1",
			"Pɛɛyeen Tɛsɛlonkeek 1:1",
			"Pɛɛyeen Tɛs 1:1",
			"Pɛɛyeen. Tɛsɛlonkeek 1:1",
			"Pɛɛyeen. Tɛs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (mpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (mpe)", () => {
		assert.equal(p.parse("1 Timotiyoosuk 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timotiyoosuk 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Omoŋ Timotiyoosuk 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Omoŋ Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Omoŋ. Timotiyoosuk 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Omoŋ. Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (mpe)", () => {
		const samples = [
			"1 Timotiyoosuk 1:1",
			"1 Tim 1:1",
			"1. Timotiyoosuk 1:1",
			"1. Tim 1:1",
			"Omoŋ Timotiyoosuk 1:1",
			"Omoŋ Tim 1:1",
			"Omoŋ. Timotiyoosuk 1:1",
			"Omoŋ. Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (mpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (mpe)", () => {
		assert.equal(p.parse("2 Timotiyoosuk 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timotiyoosuk 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Pɛɛyeen Timotiyoosuk 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Pɛɛyeen Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Pɛɛyeen. Timotiyoosuk 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Pɛɛyeen. Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (mpe)", () => {
		const samples = [
			"2 Timotiyoosuk 1:1",
			"2 Tim 1:1",
			"2. Timotiyoosuk 1:1",
			"2. Tim 1:1",
			"Pɛɛyeen Timotiyoosuk 1:1",
			"Pɛɛyeen Tim 1:1",
			"Pɛɛyeen. Timotiyoosuk 1:1",
			"Pɛɛyeen. Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (mpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (mpe)", () => {
		assert.equal(p.parse("Tiito 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tii 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (mpe)", () => {
		const samples = [
			"Tiito 1:1",
			"Tii 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (mpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (mpe)", () => {
		assert.equal(p.parse("Pilimoona 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Phm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (mpe)", () => {
		const samples = [
			"Pilimoona 1:1",
			"Phm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (mpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (mpe)", () => {
		assert.equal(p.parse("Ibirawiyaan 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ibi 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (mpe)", () => {
		const samples = [
			"Ibirawiyaan 1:1",
			"Ibi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (mpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (mpe)", () => {
		assert.equal(p.parse("Yaykoob 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yay 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (mpe)", () => {
		const samples = [
			"Yaykoob 1:1",
			"Yay 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (mpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (mpe)", () => {
		assert.equal(p.parse("1 Petrosuk 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Petrosuk 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Omoŋ Petrosuk 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Omoŋ Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Omoŋ. Petrosuk 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Omoŋ. Pet 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (mpe)", () => {
		const samples = [
			"1 Petrosuk 1:1",
			"1 Pet 1:1",
			"1. Petrosuk 1:1",
			"1. Pet 1:1",
			"Omoŋ Petrosuk 1:1",
			"Omoŋ Pet 1:1",
			"Omoŋ. Petrosuk 1:1",
			"Omoŋ. Pet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (mpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (mpe)", () => {
		assert.equal(p.parse("2 Petrosuk 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Petrosuk 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Pɛɛyeen Petrosuk 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Pɛɛyeen Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Pɛɛyeen. Petrosuk 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Pɛɛyeen. Pet 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (mpe)", () => {
		const samples = [
			"2 Petrosuk 1:1",
			"2 Pet 1:1",
			"2. Petrosuk 1:1",
			"2. Pet 1:1",
			"Pɛɛyeen Petrosuk 1:1",
			"Pɛɛyeen Pet 1:1",
			"Pɛɛyeen. Petrosuk 1:1",
			"Pɛɛyeen. Pet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (mpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (mpe)", () => {
		assert.equal(p.parse("Yuuda 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yuu 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (mpe)", () => {
		const samples = [
			"Yuuda 1:1",
			"Yuu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (mpe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (mpe)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yowanisik - Jiiteen Yowanisik").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yowanisik – Jiiteen Yowanisik").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yowanisik — Jiiteen Yowanisik").osis(), "1John.1-3John.1");
	});
});
