import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/udi.js";

describe("Localized book Gen (udi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (udi)", () => {
		assert.equal(p.parse("Burqesun 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Burq. 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (udi)", () => {
		const samples = [
			"Burqesun 1:1",
			"Burq. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (udi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (udi)", () => {
		assert.equal(p.parse("C'eysun 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("C'eys. 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (udi)", () => {
		const samples = [
			"C'eysun 1:1",
			"C'eys. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (udi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (udi)", () => {
		assert.equal(p.parse("Ams'i oç̌ala 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Ams'i oç̌. 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (udi)", () => {
		const samples = [
			"Ams'i oç̌ala 1:1",
			"Ams'i oç̌. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (udi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (udi)", () => {
		assert.equal(p.parse("Ǐvel mə̌ğurxo 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Ǐvel mə̌ğ. 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (udi)", () => {
		const samples = [
			"Ǐvel mə̌ğurxo 1:1",
			"Ǐvel mə̌ğ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (udi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (udi)", () => {
		assert.equal(p.parse("Məsəloox 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Məs. 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (udi)", () => {
		const samples = [
			"Məsəloox 1:1",
			"Məs. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (udi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (udi)", () => {
		assert.equal(p.parse("İon. 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("İona 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (udi)", () => {
		const samples = [
			"İon. 1:1",
			"İona 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (udi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (udi)", () => {
		assert.equal(p.parse("Mat'fey 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat'. 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (udi)", () => {
		const samples = [
			"Mat'fey 1:1",
			"Mat'. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (udi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (udi)", () => {
		assert.equal(p.parse("Mrk'. 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (udi)", () => {
		const samples = [
			"Mrk'. 1:1",
			"Mark 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (udi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (udi)", () => {
		assert.equal(p.parse("Luk'. 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk'a 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (udi)", () => {
		const samples = [
			"Luk'. 1:1",
			"Luk'a 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (udi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (udi)", () => {
		assert.equal(p.parse("1 İoan. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 İoan 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (udi)", () => {
		const samples = [
			"1 İoan. 1:1",
			"1 İoan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (udi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (udi)", () => {
		assert.equal(p.parse("2 İoan. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 İoan 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (udi)", () => {
		const samples = [
			"2 İoan. 1:1",
			"2 İoan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (udi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (udi)", () => {
		assert.equal(p.parse("3 İoan. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 İoan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. İoan. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. İoan 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (udi)", () => {
		const samples = [
			"3 İoan. 1:1",
			"3 İoan 1:1",
			"3. İoan. 1:1",
			"3. İoan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (udi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (udi)", () => {
		assert.equal(p.parse("İoan. 1:1").osis(), "John.1.1");
		assert.equal(p.parse("İoan 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (udi)", () => {
		const samples = [
			"İoan. 1:1",
			"İoan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (udi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (udi)", () => {
		assert.equal(p.parse("Ap'ost'olxo 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Ap'ost'. 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (udi)", () => {
		const samples = [
			"Ap'ost'olxo 1:1",
			"Ap'ost'. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (udi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (udi)", () => {
		assert.equal(p.parse("Əbraniğo 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Əbr. 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (udi)", () => {
		const samples = [
			"Əbraniğo 1:1",
			"Əbr. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (udi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (udi)", () => {
		assert.equal(p.parse("İak'ov 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("İak'. 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (udi)", () => {
		const samples = [
			"İak'ov 1:1",
			"İak'. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (udi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (udi)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 İoan. - 3 İoan.").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 İoan. – 3 İoan.").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 İoan. — 3 İoan.").osis(), "1John.1-3John.1");
	});
});
