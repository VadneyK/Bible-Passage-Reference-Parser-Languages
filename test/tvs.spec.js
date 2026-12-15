import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/tvs.js";

describe("Localized book Exod (tvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (tvs)", () => {
		assert.equal(p.parse("Kufuma 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (tvs)", () => {
		const samples = [
			"Kufuma 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (tvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (tvs)", () => {
		assert.equal(p.parse("Ujughuo 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ujugh 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (tvs)", () => {
		const samples = [
			"Ujughuo 1:1",
			"Ujugh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (tvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (tvs)", () => {
		assert.equal(p.parse("Malumbo 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (tvs)", () => {
		const samples = [
			"Malumbo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (tvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (tvs)", () => {
		assert.equal(p.parse("Yeremiya 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Yer. 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (tvs)", () => {
		const samples = [
			"Yeremiya 1:1",
			"Yer. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (tvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (tvs)", () => {
		assert.equal(p.parse("Ezekiel 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezek. 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (tvs)", () => {
		const samples = [
			"Ezekiel 1:1",
			"Ezek. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (tvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (tvs)", () => {
		assert.equal(p.parse("Danieli 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan. 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (tvs)", () => {
		const samples = [
			"Danieli 1:1",
			"Dan. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (tvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (tvs)", () => {
		assert.equal(p.parse("Yoel 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (tvs)", () => {
		const samples = [
			"Yoel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (tvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (tvs)", () => {
		assert.equal(p.parse("Mattayo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matt 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (tvs)", () => {
		const samples = [
			"Mattayo 1:1",
			"Matt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (tvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (tvs)", () => {
		assert.equal(p.parse("Marko 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (tvs)", () => {
		const samples = [
			"Marko 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (tvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (tvs)", () => {
		assert.equal(p.parse("Luka 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (tvs)", () => {
		const samples = [
			"Luka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (tvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (tvs)", () => {
		assert.equal(p.parse("1 Wakwe Yohana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yohana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Wakwe Yohana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yohana 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (tvs)", () => {
		const samples = [
			"1 Wakwe Yohana 1:1",
			"1 Yohana 1:1",
			"1. Wakwe Yohana 1:1",
			"1. Yohana 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (tvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (tvs)", () => {
		assert.equal(p.parse("2 Wakwe Yohana 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yohana 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Wakwe Yohana 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yohana 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (tvs)", () => {
		const samples = [
			"2 Wakwe Yohana 1:1",
			"2 Yohana 1:1",
			"2. Wakwe Yohana 1:1",
			"2. Yohana 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (tvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (tvs)", () => {
		assert.equal(p.parse("3 Wakwe Yohana 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yohana 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Wakwe Yohana 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yohana 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (tvs)", () => {
		const samples = [
			"3 Wakwe Yohana 1:1",
			"3 Yohana 1:1",
			"3. Wakwe Yohana 1:1",
			"3. Yohana 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (tvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (tvs)", () => {
		assert.equal(p.parse("Yohana 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yohan 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (tvs)", () => {
		const samples = [
			"Yohana 1:1",
			"Yohan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (tvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (tvs)", () => {
		assert.equal(p.parse("Mihiro ya Waondo 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Mihiro 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (tvs)", () => {
		const samples = [
			"Mihiro ya Waondo 1:1",
			"Mihiro 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (tvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (tvs)", () => {
		assert.equal(p.parse("Hena Waroma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("waRoma 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (tvs)", () => {
		const samples = [
			"Hena Waroma 1:1",
			"waRoma 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (tvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (tvs)", () => {
		assert.equal(p.parse("1 Hena Wakorintho 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Wakor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Hena Wakorintho 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Wakor 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (tvs)", () => {
		const samples = [
			"1 Hena Wakorintho 1:1",
			"1 Wakor 1:1",
			"1. Hena Wakorintho 1:1",
			"1. Wakor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (tvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (tvs)", () => {
		assert.equal(p.parse("2 Hena Wakorintho 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Wakor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Hena Wakorintho 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Wakor 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (tvs)", () => {
		const samples = [
			"2 Hena Wakorintho 1:1",
			"2 Wakor 1:1",
			"2. Hena Wakorintho 1:1",
			"2. Wakor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (tvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (tvs)", () => {
		assert.equal(p.parse("Hena Wakolossai 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Wakol 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (tvs)", () => {
		const samples = [
			"Hena Wakolossai 1:1",
			"Wakol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (tvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (tvs)", () => {
		assert.equal(p.parse("Hena Wagalatia 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Wagal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (tvs)", () => {
		const samples = [
			"Hena Wagalatia 1:1",
			"Wagal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (tvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (tvs)", () => {
		assert.equal(p.parse("Hena Waefeso 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Waefeso 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (tvs)", () => {
		const samples = [
			"Hena Waefeso 1:1",
			"Waefeso 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (tvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (tvs)", () => {
		assert.equal(p.parse("Hena Wafilipi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("waFilipi 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (tvs)", () => {
		const samples = [
			"Hena Wafilipi 1:1",
			"waFilipi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (tvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (tvs)", () => {
		assert.equal(p.parse("1 Hena Wathessaloniki 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Wathess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Hena Wathessaloniki 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Wathess 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (tvs)", () => {
		const samples = [
			"1 Hena Wathessaloniki 1:1",
			"1 Wathess 1:1",
			"1. Hena Wathessaloniki 1:1",
			"1. Wathess 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (tvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (tvs)", () => {
		assert.equal(p.parse("2 Hena Wathessaloniki 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Wathess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Hena Wathessaloniki 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Wathess 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (tvs)", () => {
		const samples = [
			"2 Hena Wathessaloniki 1:1",
			"2 Wathess 1:1",
			"2. Hena Wathessaloniki 1:1",
			"2. Wathess 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (tvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (tvs)", () => {
		assert.equal(p.parse("1 Hena Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Hena Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (tvs)", () => {
		const samples = [
			"1 Hena Timoteo 1:1",
			"1 Tim 1:1",
			"1. Hena Timoteo 1:1",
			"1. Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (tvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (tvs)", () => {
		assert.equal(p.parse("2 Hena Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Hena Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (tvs)", () => {
		const samples = [
			"2 Hena Timoteo 1:1",
			"2 Tim 1:1",
			"2. Hena Timoteo 1:1",
			"2. Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (tvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (tvs)", () => {
		assert.equal(p.parse("Hena Tito 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tito 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (tvs)", () => {
		const samples = [
			"Hena Tito 1:1",
			"Tito 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (tvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (tvs)", () => {
		assert.equal(p.parse("Hena Filemon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filemon 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (tvs)", () => {
		const samples = [
			"Hena Filemon 1:1",
			"Filemon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (tvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (tvs)", () => {
		assert.equal(p.parse("Hena Waebrania 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Waebr 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (tvs)", () => {
		const samples = [
			"Hena Waebrania 1:1",
			"Waebr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (tvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (tvs)", () => {
		assert.equal(p.parse("Wakwe Yakobo 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yakobo 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (tvs)", () => {
		const samples = [
			"Wakwe Yakobo 1:1",
			"Yakobo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (tvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (tvs)", () => {
		assert.equal(p.parse("1 Wakwe Petro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Petro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Wakwe Petro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Petro 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (tvs)", () => {
		const samples = [
			"1 Wakwe Petro 1:1",
			"1 Petro 1:1",
			"1. Wakwe Petro 1:1",
			"1. Petro 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (tvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (tvs)", () => {
		assert.equal(p.parse("2 Wakwe Petro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Petro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Wakwe Petro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Petro 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (tvs)", () => {
		const samples = [
			"2 Wakwe Petro 1:1",
			"2 Petro 1:1",
			"2. Wakwe Petro 1:1",
			"2. Petro 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (tvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (tvs)", () => {
		assert.equal(p.parse("Warake Wakwe Yuda 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yuda 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (tvs)", () => {
		const samples = [
			"Warake Wakwe Yuda 1:1",
			"Yuda 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (tvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (tvs)", () => {
		assert.equal(p.parse("Matt 1-2").osis(), "Matt.1-Matt.2");
		assert.equal(p.parse("Matt 1–2").osis(), "Matt.1-Matt.2");
		assert.equal(p.parse("Matt 1—2").osis(), "Matt.1-Matt.2");
	});
});
describe("Parser helper should handle chapters (tvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (tvs)", () => {
		assert.equal(p.parse("Matt 3:4 chapter 6").osis(), "Matt.3.4,Matt.6");
	});
});
describe("Parser helper should handle book ranges (tvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (tvs)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Wakwe Yohana - 3 Wakwe Yohana").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Wakwe Yohana – 3 Wakwe Yohana").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Wakwe Yohana — 3 Wakwe Yohana").osis(), "1John.1-3John.1");
	});
});
describe("Parser helper should handle boundaries (tvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle boundaries (tvs)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("—Matt—").osis(), "Matt.1-Matt.28");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("“Matt 1:1”").osis(), "Matt.1.1");
	});
});
