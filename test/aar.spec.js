import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/aar.js";

describe("Localized book Josh (aar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (aar)", () => {
		assert.equal(p.parse("Yoosuwa 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (aar)", () => {
		const samples = [
			"Yoosuwa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (aar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (aar)", () => {
		assert.equal(p.parse("Makaabon 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (aar)", () => {
		const samples = [
			"Makaabon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (aar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (aar)", () => {
		assert.equal(p.parse("Ruut 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (aar)", () => {
		const samples = [
			"Ruut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (aar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (aar)", () => {
		assert.equal(p.parse("Yasaqya 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (aar)", () => {
		const samples = [
			"Yasaqya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (aar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (aar)", () => {
		assert.equal(p.parse("1 Samuwel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuwel 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (aar)", () => {
		const samples = [
			"1 Samuwel 1:1",
			"1. Samuwel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (aar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (aar)", () => {
		assert.equal(p.parse("2 Samuwel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuwel 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (aar)", () => {
		const samples = [
			"2 Samuwel 1:1",
			"2. Samuwel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (aar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (aar)", () => {
		assert.equal(p.parse("1 Malikwa 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Malikwa 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (aar)", () => {
		const samples = [
			"1 Malikwa 1:1",
			"1. Malikwa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (aar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (aar)", () => {
		assert.equal(p.parse("2 Malikwa 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Malikwa 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (aar)", () => {
		const samples = [
			"2 Malikwa 1:1",
			"2. Malikwa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (aar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (aar)", () => {
		assert.equal(p.parse("1 Aydaad 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Aydaad 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (aar)", () => {
		const samples = [
			"1 Aydaad 1:1",
			"1. Aydaad 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (aar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (aar)", () => {
		assert.equal(p.parse("2 Aydaad 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Aydaad 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (aar)", () => {
		const samples = [
			"2 Aydaad 1:1",
			"2. Aydaad 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (aar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (aar)", () => {
		assert.equal(p.parse("Qedra 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (aar)", () => {
		const samples = [
			"Qedra 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (aar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (aar)", () => {
		assert.equal(p.parse("Nacmiya 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (aar)", () => {
		const samples = [
			"Nacmiya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (aar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (aar)", () => {
		assert.equal(p.parse("Aster 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (aar)", () => {
		const samples = [
			"Aster 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (aar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (aar)", () => {
		assert.equal(p.parse("Ermiyaas 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (aar)", () => {
		const samples = [
			"Ermiyaas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (aar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (aar)", () => {
		assert.equal(p.parse("Yacedkel 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (aar)", () => {
		const samples = [
			"Yacedkel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (aar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (aar)", () => {
		assert.equal(p.parse("Daaniyel 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (aar)", () => {
		const samples = [
			"Daaniyel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (aar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (aar)", () => {
		assert.equal(p.parse("Hosiqa 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (aar)", () => {
		const samples = [
			"Hosiqa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (aar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (aar)", () => {
		assert.equal(p.parse("Ayyuqel 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (aar)", () => {
		const samples = [
			"Ayyuqel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (aar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (aar)", () => {
		assert.equal(p.parse("Qaamus 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (aar)", () => {
		const samples = [
			"Qaamus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (aar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (aar)", () => {
		assert.equal(p.parse("Qobadya 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (aar)", () => {
		const samples = [
			"Qobadya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (aar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (aar)", () => {
		assert.equal(p.parse("Yoonas 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (aar)", () => {
		const samples = [
			"Yoonas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (aar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (aar)", () => {
		assert.equal(p.parse("Miika 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (aar)", () => {
		const samples = [
			"Miika 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (aar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (aar)", () => {
		assert.equal(p.parse("Naacum 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (aar)", () => {
		const samples = [
			"Naacum 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (aar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (aar)", () => {
		assert.equal(p.parse("Cabakkuk 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (aar)", () => {
		const samples = [
			"Cabakkuk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (aar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (aar)", () => {
		assert.equal(p.parse("Xafanya 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (aar)", () => {
		const samples = [
			"Xafanya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (aar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (aar)", () => {
		assert.equal(p.parse("Caggay 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (aar)", () => {
		const samples = [
			"Caggay 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (aar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (aar)", () => {
		assert.equal(p.parse("Zakariyya 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (aar)", () => {
		const samples = [
			"Zakariyya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (aar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (aar)", () => {
		assert.equal(p.parse("Malaaki 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (aar)", () => {
		const samples = [
			"Malaaki 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
