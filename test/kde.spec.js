import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/kde.js";

describe("Localized book Gen (kde)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (kde)", () => {
		assert.equal(p.parse("Ntandiliko 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (kde)", () => {
		const samples = [
			"Ntandiliko 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (kde)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (kde)", () => {
		assert.equal(p.parse("Uhunulo 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Maono 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Rev 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (kde)", () => {
		const samples = [
			"Uhunulo 1:1",
			"Maono 1:1",
			"Rev 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (kde)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (kde)", () => {
		assert.equal(p.parse("Matayo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mateu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (kde)", () => {
		const samples = [
			"Matayo 1:1",
			"Mateu 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (kde)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (kde)", () => {
		assert.equal(p.parse("Malukushi 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mako 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mar 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (kde)", () => {
		const samples = [
			"Malukushi 1:1",
			"Mako 1:1",
			"Mar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (kde)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (kde)", () => {
		assert.equal(p.parse("Lukashi 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (kde)", () => {
		const samples = [
			"Lukashi 1:1",
			"Luka 1:1",
			"Luk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (kde)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (kde)", () => {
		assert.equal(p.parse("1Jn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Nshuwau 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yohana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Nshuwau 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yohana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Nshuwau 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Yohana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Nshuwau 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Yohana 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (kde)", () => {
		const samples = [
			"1Jn 1:1",
			"1 Nshuwau 1:1",
			"1 Yohana 1:1",
			"1. Nshuwau 1:1",
			"1. Yohana 1:1",
			"I Nshuwau 1:1",
			"I Yohana 1:1",
			"I. Nshuwau 1:1",
			"I. Yohana 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (kde)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (kde)", () => {
		assert.equal(p.parse("2Jn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Nshuwau 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yohana 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Nshuwau 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yohana 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Nshuwau 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Yohana 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Nshuwau 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Yohana 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (kde)", () => {
		const samples = [
			"2Jn 1:1",
			"2 Nshuwau 1:1",
			"2 Yohana 1:1",
			"2. Nshuwau 1:1",
			"2. Yohana 1:1",
			"II Nshuwau 1:1",
			"II Yohana 1:1",
			"II. Nshuwau 1:1",
			"II. Yohana 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (kde)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (kde)", () => {
		assert.equal(p.parse("III Nshuwau 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yohana 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Jn 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (kde)", () => {
		const samples = [
			"III Nshuwau 1:1",
			"3 Yohana 1:1",
			"3Jn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (kde)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (kde)", () => {
		assert.equal(p.parse("Nshuwau 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yohana 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jhn 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (kde)", () => {
		const samples = [
			"Nshuwau 1:1",
			"Yohana 1:1",
			"Jhn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (kde)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (kde)", () => {
		assert.equal(p.parse("Matendo 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Vitendo 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Act 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (kde)", () => {
		const samples = [
			"Matendo 1:1",
			"Vitendo 1:1",
			"Act 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (kde)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (kde)", () => {
		assert.equal(p.parse("VaLoma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (kde)", () => {
		const samples = [
			"VaLoma 1:1",
			"Rom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (kde)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (kde)", () => {
		assert.equal(p.parse("1 Vakolinso 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Vakolintu 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Vakolinso 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Vakolintu 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Vakolinso 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Vakolintu 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Vakolinso 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Vakolintu 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Co 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (kde)", () => {
		const samples = [
			"1 Vakolinso 1:1",
			"1 Vakolintu 1:1",
			"1. Vakolinso 1:1",
			"1. Vakolintu 1:1",
			"I Vakolinso 1:1",
			"I Vakolintu 1:1",
			"I. Vakolinso 1:1",
			"I. Vakolintu 1:1",
			"1Co 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (kde)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (kde)", () => {
		assert.equal(p.parse("2 Vakolinso 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Vakolintu 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Vakolinso 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Vakolintu 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Vakolinso 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Vakolintu 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Vakolinso 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Vakolintu 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Co 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (kde)", () => {
		const samples = [
			"2 Vakolinso 1:1",
			"2 Vakolintu 1:1",
			"2. Vakolinso 1:1",
			"2. Vakolintu 1:1",
			"II Vakolinso 1:1",
			"II Vakolintu 1:1",
			"II. Vakolinso 1:1",
			"II. Vakolintu 1:1",
			"2Co 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (kde)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (kde)", () => {
		assert.equal(p.parse("Vakolosayi 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Vakoloshu 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Col 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (kde)", () => {
		const samples = [
			"Vakolosayi 1:1",
			"Vakoloshu 1:1",
			"Col 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (kde)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (kde)", () => {
		assert.equal(p.parse("Vagalatiya 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Vagalata 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (kde)", () => {
		const samples = [
			"Vagalatiya 1:1",
			"Vagalata 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (kde)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (kde)", () => {
		assert.equal(p.parse("Vaepeshu 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("VaEfeso 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Eph 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (kde)", () => {
		const samples = [
			"Vaepeshu 1:1",
			"VaEfeso 1:1",
			"Eph 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (kde)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (kde)", () => {
		assert.equal(p.parse("Vafilipi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Vapilipo 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Php 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (kde)", () => {
		const samples = [
			"Vafilipi 1:1",
			"Vapilipo 1:1",
			"Php 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (kde)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (kde)", () => {
		assert.equal(p.parse("1 Vateshalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Vasesalonike 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Vateshalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Vasesalonike 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Vateshalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Vasesalonike 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Vateshalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Vasesalonike 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Th 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (kde)", () => {
		const samples = [
			"1 Vateshalonika 1:1",
			"1 Vasesalonike 1:1",
			"1. Vateshalonika 1:1",
			"1. Vasesalonike 1:1",
			"I Vateshalonika 1:1",
			"I Vasesalonike 1:1",
			"I. Vateshalonika 1:1",
			"I. Vasesalonike 1:1",
			"1Th 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (kde)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (kde)", () => {
		assert.equal(p.parse("2 Vateshalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Vasesalonike 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Vateshalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Vasesalonike 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Vateshalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Vasesalonike 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Vateshalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Vasesalonike 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Th 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (kde)", () => {
		const samples = [
			"2 Vateshalonika 1:1",
			"2 Vasesalonike 1:1",
			"2. Vateshalonika 1:1",
			"2. Vasesalonike 1:1",
			"II Vateshalonika 1:1",
			"II Vasesalonike 1:1",
			"II. Vateshalonika 1:1",
			"II. Vasesalonike 1:1",
			"2Th 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (kde)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (kde)", () => {
		assert.equal(p.parse("1 Timoseo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoseo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Timoseo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Timoseo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Ti 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (kde)", () => {
		const samples = [
			"1 Timoseo 1:1",
			"1 Timoti 1:1",
			"1. Timoseo 1:1",
			"1. Timoti 1:1",
			"I Timoseo 1:1",
			"I Timoti 1:1",
			"I. Timoseo 1:1",
			"I. Timoti 1:1",
			"1Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (kde)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (kde)", () => {
		assert.equal(p.parse("2 Timoseo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoseo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Timoseo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Timoseo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Ti 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (kde)", () => {
		const samples = [
			"2 Timoseo 1:1",
			"2 Timoti 1:1",
			"2. Timoseo 1:1",
			"2. Timoti 1:1",
			"II Timoseo 1:1",
			"II Timoti 1:1",
			"II. Timoseo 1:1",
			"II. Timoti 1:1",
			"2Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (kde)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (kde)", () => {
		assert.equal(p.parse("Tito 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Titu 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (kde)", () => {
		const samples = [
			"Tito 1:1",
			"Titu 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (kde)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (kde)", () => {
		assert.equal(p.parse("Filimoni 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Pilemoni 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Phm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (kde)", () => {
		const samples = [
			"Filimoni 1:1",
			"Pilemoni 1:1",
			"Phm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (kde)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (kde)", () => {
		assert.equal(p.parse("Vabalaniya 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Vaeblaniya 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (kde)", () => {
		const samples = [
			"Vabalaniya 1:1",
			"Vaeblaniya 1:1",
			"Heb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (kde)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (kde)", () => {
		assert.equal(p.parse("Tiyagu 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yakobo 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jas 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (kde)", () => {
		const samples = [
			"Tiyagu 1:1",
			"Yakobo 1:1",
			"Jas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (kde)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (kde)", () => {
		assert.equal(p.parse("1 Patulu 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Petulo 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Patulu 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Petulo 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Patulu 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Petulo 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Patulu 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Petulo 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pe 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (kde)", () => {
		const samples = [
			"1 Patulu 1:1",
			"1 Petulo 1:1",
			"1. Patulu 1:1",
			"1. Petulo 1:1",
			"I Patulu 1:1",
			"I Petulo 1:1",
			"I. Patulu 1:1",
			"I. Petulo 1:1",
			"1Pe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (kde)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (kde)", () => {
		assert.equal(p.parse("2 Patulu 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Petulo 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Patulu 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Petulo 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Patulu 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Petulo 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Patulu 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Petulo 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pe 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (kde)", () => {
		const samples = [
			"2 Patulu 1:1",
			"2 Petulo 1:1",
			"2. Patulu 1:1",
			"2. Petulo 1:1",
			"II Patulu 1:1",
			"II Petulo 1:1",
			"II. Patulu 1:1",
			"II. Petulo 1:1",
			"2Pe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (kde)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (kde)", () => {
		assert.equal(p.parse("Yudashi 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yuda 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jud 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (kde)", () => {
		const samples = [
			"Yudashi 1:1",
			"Yuda 1:1",
			"Jud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle 'ff' (kde)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'ff' (kde)", () => {
		assert.equal(p.parse("Rev 3ff, 4:2ff").osis(), "Rev.3-Rev.22,Rev.4.2-Rev.4.11");
	});
});
describe("Parser helper should handle book ranges (kde)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (kde)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Jn - III Nshuwau").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Jn – III Nshuwau").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Jn — III Nshuwau").osis(), "1John.1-3John.1");
	});
});
