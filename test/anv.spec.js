import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/anv.js";

describe("Localized book Rev (anv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (anv)", () => {
		assert.equal(p.parse("Amɛ gejya Jɔn 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Agj 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (anv)", () => {
		const samples = [
			"Amɛ gejya Jɔn 1:1",
			"Agj 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (anv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (anv)", () => {
		assert.equal(p.parse("Matyo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (anv)", () => {
		const samples = [
			"Matyo 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (anv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (anv)", () => {
		assert.equal(p.parse("Makɔs 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mak 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (anv)", () => {
		const samples = [
			"Makɔs 1:1",
			"Mak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (anv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (anv)", () => {
		assert.equal(p.parse("Lukase 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (anv)", () => {
		const samples = [
			"Lukase 1:1",
			"Luk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (anv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (anv)", () => {
		assert.equal(p.parse("III Jɔn 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Jɔn 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (anv)", () => {
		const samples = [
			"III Jɔn 1:1",
			"3 Jɔn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (anv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (anv)", () => {
		assert.equal(p.parse("1 Jɔn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jɔn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Jɔn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Jɔn 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (anv)", () => {
		const samples = [
			"1 Jɔn 1:1",
			"1. Jɔn 1:1",
			"I Jɔn 1:1",
			"I. Jɔn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (anv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (anv)", () => {
		assert.equal(p.parse("2 Jɔn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jɔn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Jɔn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Jɔn 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (anv)", () => {
		const samples = [
			"2 Jɔn 1:1",
			"2. Jɔn 1:1",
			"II Jɔn 1:1",
			"II. Jɔn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (anv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (anv)", () => {
		assert.equal(p.parse("Jɔn 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (anv)", () => {
		const samples = [
			"Jɔn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (anv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (anv)", () => {
		assert.equal(p.parse("Utɔɔ́ Aŋgbá Jisɔs 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Aŋg 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (anv)", () => {
		const samples = [
			"Utɔɔ́ Aŋgbá Jisɔs 1:1",
			"Aŋg 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (anv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (anv)", () => {
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (anv)", () => {
		const samples = [
			"Rom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (anv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (anv)", () => {
		assert.equal(p.parse("1 Kɔrɛnt 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kɔr 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kɔrɛnt 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kɔr 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Kɔrɛnt 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Kɔr 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Kɔrɛnt 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Kɔr 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (anv)", () => {
		const samples = [
			"1 Kɔrɛnt 1:1",
			"1 Kɔr 1:1",
			"1. Kɔrɛnt 1:1",
			"1. Kɔr 1:1",
			"I Kɔrɛnt 1:1",
			"I Kɔr 1:1",
			"I. Kɔrɛnt 1:1",
			"I. Kɔr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (anv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (anv)", () => {
		assert.equal(p.parse("2 Kɔrɛnt 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kɔr 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kɔrɛnt 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kɔr 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Kɔrɛnt 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Kɔr 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Kɔrɛnt 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Kɔr 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (anv)", () => {
		const samples = [
			"2 Kɔrɛnt 1:1",
			"2 Kɔr 1:1",
			"2. Kɔrɛnt 1:1",
			"2. Kɔr 1:1",
			"II Kɔrɛnt 1:1",
			"II Kɔr 1:1",
			"II. Kɔrɛnt 1:1",
			"II. Kɔr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (anv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (anv)", () => {
		assert.equal(p.parse("Kolosiya 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (anv)", () => {
		const samples = [
			"Kolosiya 1:1",
			"Kol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (anv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (anv)", () => {
		assert.equal(p.parse("Galasiya 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (anv)", () => {
		const samples = [
			"Galasiya 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (anv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (anv)", () => {
		assert.equal(p.parse("Ɛfɛsɔs 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ɛfɛ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (anv)", () => {
		const samples = [
			"Ɛfɛsɔs 1:1",
			"Ɛfɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (anv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (anv)", () => {
		assert.equal(p.parse("Filipi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fil 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (anv)", () => {
		const samples = [
			"Filipi 1:1",
			"Fil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (anv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (anv)", () => {
		assert.equal(p.parse("1 Tɛssalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tɛs 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tɛssalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tɛs 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Tɛssalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Tɛs 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Tɛssalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Tɛs 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (anv)", () => {
		const samples = [
			"1 Tɛssalonika 1:1",
			"1 Tɛs 1:1",
			"1. Tɛssalonika 1:1",
			"1. Tɛs 1:1",
			"I Tɛssalonika 1:1",
			"I Tɛs 1:1",
			"I. Tɛssalonika 1:1",
			"I. Tɛs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (anv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (anv)", () => {
		assert.equal(p.parse("2 Tɛssalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tɛs 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tɛssalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tɛs 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Tɛssalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Tɛs 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Tɛssalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Tɛs 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (anv)", () => {
		const samples = [
			"2 Tɛssalonika 1:1",
			"2 Tɛs 1:1",
			"2. Tɛssalonika 1:1",
			"2. Tɛs 1:1",
			"II Tɛssalonika 1:1",
			"II Tɛs 1:1",
			"II. Tɛssalonika 1:1",
			"II. Tɛs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (anv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (anv)", () => {
		assert.equal(p.parse("1 Timɔti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timɔti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Timɔti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Timɔti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (anv)", () => {
		const samples = [
			"1 Timɔti 1:1",
			"1 Tim 1:1",
			"1. Timɔti 1:1",
			"1. Tim 1:1",
			"I Timɔti 1:1",
			"I Tim 1:1",
			"I. Timɔti 1:1",
			"I. Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (anv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (anv)", () => {
		assert.equal(p.parse("2 Timɔti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timɔti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Timɔti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Timɔti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (anv)", () => {
		const samples = [
			"2 Timɔti 1:1",
			"2 Tim 1:1",
			"2. Timɔti 1:1",
			"2. Tim 1:1",
			"II Timɔti 1:1",
			"II Tim 1:1",
			"II. Timɔti 1:1",
			"II. Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (anv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (anv)", () => {
		assert.equal(p.parse("Titɔs 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (anv)", () => {
		const samples = [
			"Titɔs 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (anv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (anv)", () => {
		assert.equal(p.parse("Filɛmɔn 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Fim 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (anv)", () => {
		const samples = [
			"Filɛmɔn 1:1",
			"Fim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (anv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (anv)", () => {
		assert.equal(p.parse("Hibrus 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hib 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (anv)", () => {
		const samples = [
			"Hibrus 1:1",
			"Hib 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (anv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (anv)", () => {
		assert.equal(p.parse("Jɛmsi 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jɛm 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (anv)", () => {
		const samples = [
			"Jɛmsi 1:1",
			"Jɛm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (anv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (anv)", () => {
		assert.equal(p.parse("1 Pita 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pta 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pita 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pta 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Pita 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Pta 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Pita 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Pta 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (anv)", () => {
		const samples = [
			"1 Pita 1:1",
			"1 Pta 1:1",
			"1. Pita 1:1",
			"1. Pta 1:1",
			"I Pita 1:1",
			"I Pta 1:1",
			"I. Pita 1:1",
			"I. Pta 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (anv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (anv)", () => {
		assert.equal(p.parse("2 Pita 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pta 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pita 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pta 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Pita 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Pta 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Pita 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Pta 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (anv)", () => {
		const samples = [
			"2 Pita 1:1",
			"2 Pta 1:1",
			"2. Pita 1:1",
			"2. Pta 1:1",
			"II Pita 1:1",
			"II Pta 1:1",
			"II. Pita 1:1",
			"II. Pta 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (anv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (anv)", () => {
		assert.equal(p.parse("Jud 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (anv)", () => {
		const samples = [
			"Jud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (anv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (anv)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jɔn - III Jɔn").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jɔn – III Jɔn").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jɔn — III Jɔn").osis(), "1John.1-3John.1");
	});
});
