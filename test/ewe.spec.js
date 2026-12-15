import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/ewe.js";

describe("Localized book Gen (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (ewe)", () => {
		assert.equal(p.parse("1 Mose 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Mos I, 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Mose I 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Mo I 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("1Mo 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (ewe)", () => {
		const samples = [
			"1 Mose 1:1",
			"Mos I, 1:1",
			"Mose I 1:1",
			"Mo I 1:1",
			"1Mo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (ewe)", () => {
		assert.equal(p.parse("Mos II, 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Mose II 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("2 Mose 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Mo II 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("2Mo 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (ewe)", () => {
		const samples = [
			"Mos II, 1:1",
			"Mose II 1:1",
			"2 Mose 1:1",
			"Mo II 1:1",
			"2Mo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (ewe)", () => {
		assert.equal(p.parse("Mos III, 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Mose III 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("3 Mose 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Mo III 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("3Mo 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (ewe)", () => {
		const samples = [
			"Mos III, 1:1",
			"Mose III 1:1",
			"3 Mose 1:1",
			"Mo III 1:1",
			"3Mo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (ewe)", () => {
		assert.equal(p.parse("Mos IV, 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Mose IV 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("4 Mose 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Mo IV 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("4Mo 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (ewe)", () => {
		const samples = [
			"Mos IV, 1:1",
			"Mose IV 1:1",
			"4 Mose 1:1",
			"Mo IV 1:1",
			"4Mo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (ewe)", () => {
		assert.equal(p.parse("Eklesiastiko 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Sir 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (ewe)", () => {
		const samples = [
			"Eklesiastiko 1:1",
			"Sir 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (ewe)", () => {
		assert.equal(p.parse("Salomo ƒe Nunya 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (ewe)", () => {
		const samples = [
			"Salomo ƒe Nunya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (ewe)", () => {
		assert.equal(p.parse("Konyifahawo 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Konyi 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Kony 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Kon 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (ewe)", () => {
		const samples = [
			"Konyifahawo 1:1",
			"Konyi 1:1",
			"Kony 1:1",
			"Kon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (ewe)", () => {
		assert.equal(p.parse("Nyaɖeɖefia, si woɖe fia Yohanes 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Nyaɖeɖefia 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Nyaɖ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Nyd 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (ewe)", () => {
		const samples = [
			"Nyaɖeɖefia, si woɖe fia Yohanes 1:1",
			"Nyaɖeɖefia 1:1",
			"Nyaɖ 1:1",
			"Nyd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (ewe)", () => {
		assert.equal(p.parse("5 Mose 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Mos V, 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Mose V 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Mo V 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("5Mo 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (ewe)", () => {
		const samples = [
			"5 Mose 1:1",
			"Mos V, 1:1",
			"Mose V 1:1",
			"Mo V 1:1",
			"5Mo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (ewe)", () => {
		assert.equal(p.parse("Yosua 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Yos 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (ewe)", () => {
		const samples = [
			"Yosua 1:1",
			"Yos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (ewe)", () => {
		assert.equal(p.parse("Ʋɔnudrɔ̃lawo 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Ɖelawo 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Ɖel 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Ʋɔn 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (ewe)", () => {
		const samples = [
			"Ʋɔnudrɔ̃lawo 1:1",
			"Ɖelawo 1:1",
			"Ɖel 1:1",
			"Ʋɔn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (ewe)", () => {
		assert.equal(p.parse("Rut 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (ewe)", () => {
		const samples = [
			"Rut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (ewe)", () => {
		assert.equal(p.parse("Yesaya 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Yes 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (ewe)", () => {
		const samples = [
			"Yesaya 1:1",
			"Yes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (ewe)", () => {
		assert.equal(p.parse("Samuel I 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Sam I, 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Sam I 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sa 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuel 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (ewe)", () => {
		const samples = [
			"Samuel I 1:1",
			"Sam I, 1:1",
			"Sam I 1:1",
			"1Sa 1:1",
			"1 Samuel 1:1",
			"1. Samuel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (ewe)", () => {
		assert.equal(p.parse("Samuel II 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Sam II, 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Sam II 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sa 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuel 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (ewe)", () => {
		const samples = [
			"Samuel II 1:1",
			"Sam II, 1:1",
			"Sam II 1:1",
			"2Sa 1:1",
			"2 Samuel 1:1",
			"2. Samuel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (ewe)", () => {
		assert.equal(p.parse("Fiawo I 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Fia I, 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Fia I 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Fi 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Fiawo 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Fiawo 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (ewe)", () => {
		const samples = [
			"Fiawo I 1:1",
			"Fia I, 1:1",
			"Fia I 1:1",
			"1Fi 1:1",
			"1 Fiawo 1:1",
			"1. Fiawo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (ewe)", () => {
		assert.equal(p.parse("Fiawo II 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Fia II, 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Fia II 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Fi 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Fiawo 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Fiawo 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (ewe)", () => {
		const samples = [
			"Fiawo II 1:1",
			"Fia II, 1:1",
			"Fia II 1:1",
			"2Fi 1:1",
			"2 Fiawo 1:1",
			"2. Fiawo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (ewe)", () => {
		assert.equal(p.parse("Kronika I 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Kron I, 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Kron I 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Kr 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Kronika 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Kronika 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (ewe)", () => {
		const samples = [
			"Kronika I 1:1",
			"Kron I, 1:1",
			"Kron I 1:1",
			"1Kr 1:1",
			"1 Kronika 1:1",
			"1. Kronika 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (ewe)", () => {
		assert.equal(p.parse("Kronika II 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Kron II, 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Kron II 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Kr 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Kronika 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Kronika 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (ewe)", () => {
		const samples = [
			"Kronika II 1:1",
			"Kron II, 1:1",
			"Kron II 1:1",
			"2Kr 1:1",
			"2 Kronika 1:1",
			"2. Kronika 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (ewe)", () => {
		assert.equal(p.parse("Ezra ƒe Agbalẽ 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezra 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezr 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (ewe)", () => {
		const samples = [
			"Ezra ƒe Agbalẽ 1:1",
			"Ezra 1:1",
			"Ezr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (ewe)", () => {
		assert.equal(p.parse("Nexemya ƒe Agbalẽ 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nehemia 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nexemya 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nex 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (ewe)", () => {
		const samples = [
			"Nexemya ƒe Agbalẽ 1:1",
			"Nehemia 1:1",
			"Nexemya 1:1",
			"Neh 1:1",
			"Nex 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (ewe)", () => {
		assert.equal(p.parse("Hiob ƒe Agbalẽ 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Hiob 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Hio 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (ewe)", () => {
		const samples = [
			"Hiob ƒe Agbalẽ 1:1",
			"Hiob 1:1",
			"Hio 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (ewe)", () => {
		assert.equal(p.parse("Psalmowo 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Psa 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Ps 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (ewe)", () => {
		const samples = [
			"Psalmowo 1:1",
			"Psa 1:1",
			"Ps 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (ewe)", () => {
		assert.equal(p.parse("Salomo ƒe Lododowo 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Lododowo 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Lod 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (ewe)", () => {
		const samples = [
			"Salomo ƒe Lododowo 1:1",
			"Lododowo 1:1",
			"Lod 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (ewe)", () => {
		assert.equal(p.parse("Nyagblɔla Salomo 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Nyagblɔla 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Nyagb 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Nyg 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (ewe)", () => {
		const samples = [
			"Nyagblɔla Salomo 1:1",
			"Nyagblɔla 1:1",
			"Nyagb 1:1",
			"Nyg 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (ewe)", () => {
		assert.equal(p.parse("Hawo ƒe ha 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Hawo 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Haw 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (ewe)", () => {
		const samples = [
			"Hawo ƒe ha 1:1",
			"Hawo 1:1",
			"Haw 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (ewe)", () => {
		assert.equal(p.parse("Yeremia 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Yeremya 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Yer 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (ewe)", () => {
		const samples = [
			"Yeremia 1:1",
			"Yeremya 1:1",
			"Yer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (ewe)", () => {
		assert.equal(p.parse("Hezekiel 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Xezekiel 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Hez 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Xez 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (ewe)", () => {
		const samples = [
			"Hezekiel 1:1",
			"Xezekiel 1:1",
			"Hez 1:1",
			"Xez 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (ewe)", () => {
		assert.equal(p.parse("Daniel 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (ewe)", () => {
		const samples = [
			"Daniel 1:1",
			"Dan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (ewe)", () => {
		assert.equal(p.parse("Hosea 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (ewe)", () => {
		const samples = [
			"Hosea 1:1",
			"Hos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (ewe)", () => {
		assert.equal(p.parse("Yoel 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Yol 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (ewe)", () => {
		const samples = [
			"Yoel 1:1",
			"Yol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (ewe)", () => {
		assert.equal(p.parse("Amos 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amo 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (ewe)", () => {
		const samples = [
			"Amos 1:1",
			"Amo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (ewe)", () => {
		assert.equal(p.parse("Obadia 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obadya 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Oba 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (ewe)", () => {
		const samples = [
			"Obadia 1:1",
			"Obadya 1:1",
			"Oba 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (ewe)", () => {
		assert.equal(p.parse("Yona 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Yon 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (ewe)", () => {
		const samples = [
			"Yona 1:1",
			"Yon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (ewe)", () => {
		assert.equal(p.parse("Mika 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mixa 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("MiK 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (ewe)", () => {
		const samples = [
			"Mika 1:1",
			"Mixa 1:1",
			"MiK 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (ewe)", () => {
		assert.equal(p.parse("Nahum 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Naxum 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nax 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (ewe)", () => {
		const samples = [
			"Nahum 1:1",
			"Naxum 1:1",
			"Nah 1:1",
			"Nax 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (ewe)", () => {
		assert.equal(p.parse("Habakuk 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Xabakuk 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Xab 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (ewe)", () => {
		const samples = [
			"Habakuk 1:1",
			"Xabakuk 1:1",
			"Hab 1:1",
			"Xab 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (ewe)", () => {
		assert.equal(p.parse("Zefania 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zefanya 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zef 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (ewe)", () => {
		const samples = [
			"Zefania 1:1",
			"Zefanya 1:1",
			"Zef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (ewe)", () => {
		assert.equal(p.parse("Hagai 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Xagai 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Xag 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (ewe)", () => {
		const samples = [
			"Hagai 1:1",
			"Xagai 1:1",
			"Hag 1:1",
			"Xag 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (ewe)", () => {
		assert.equal(p.parse("Zaxarya 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zekaria 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zax 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zek 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (ewe)", () => {
		const samples = [
			"Zaxarya 1:1",
			"Zekaria 1:1",
			"Zax 1:1",
			"Zek 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (ewe)", () => {
		assert.equal(p.parse("Maleaxi 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Malaki 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (ewe)", () => {
		const samples = [
			"Maleaxi 1:1",
			"Malaki 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (ewe)", () => {
		assert.equal(p.parse("Mateo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (ewe)", () => {
		const samples = [
			"Mateo 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (ewe)", () => {
		assert.equal(p.parse("Marko 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mar 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mrk 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (ewe)", () => {
		const samples = [
			"Marko 1:1",
			"Mar 1:1",
			"Mrk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (ewe)", () => {
		assert.equal(p.parse("Luka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lu 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (ewe)", () => {
		const samples = [
			"Luka 1:1",
			"Luk 1:1",
			"Lu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (ewe)", () => {
		assert.equal(p.parse("Yohanes ƒe Agbalẽ Gbatɔ̃ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Yohanes I 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Yoh I, 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Yoh I 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1Yh 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yohanes 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yohanes 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (ewe)", () => {
		const samples = [
			"Yohanes ƒe Agbalẽ Gbatɔ̃ 1:1",
			"Yohanes I 1:1",
			"Yoh I, 1:1",
			"Yoh I 1:1",
			"1Yh 1:1",
			"1 Yohanes 1:1",
			"1. Yohanes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (ewe)", () => {
		assert.equal(p.parse("Yohanes ƒe Agbalẽ Evelia 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Yohanes II 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Yoh II, 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Yoh II 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2Yh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yohanes 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yohanes 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (ewe)", () => {
		const samples = [
			"Yohanes ƒe Agbalẽ Evelia 1:1",
			"Yohanes II 1:1",
			"Yoh II, 1:1",
			"Yoh II 1:1",
			"2Yh 1:1",
			"2 Yohanes 1:1",
			"2. Yohanes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (ewe)", () => {
		assert.equal(p.parse("Yohanes ƒe Agbalẽ Atɔ̃lia 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Yohanes III 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yohanes 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Yoh III, 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Yoh III 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Yh 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (ewe)", () => {
		const samples = [
			"Yohanes ƒe Agbalẽ Atɔ̃lia 1:1",
			"Yohanes III 1:1",
			"3 Yohanes 1:1",
			"Yoh III, 1:1",
			"Yoh III 1:1",
			"3Yh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (ewe)", () => {
		assert.equal(p.parse("Yohanes 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yoh 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yh 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (ewe)", () => {
		const samples = [
			"Yohanes 1:1",
			"Yoh 1:1",
			"Yh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (ewe)", () => {
		assert.equal(p.parse("Amedɔdɔawo ƒe Dɔwɔwɔwo 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Dɔwɔwɔwo 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Dɔw 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Dɔ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (ewe)", () => {
		const samples = [
			"Amedɔdɔawo ƒe Dɔwɔwɔwo 1:1",
			"Dɔwɔwɔwo 1:1",
			"Dɔw 1:1",
			"Dɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (ewe)", () => {
		assert.equal(p.parse("Romatɔwo 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (ewe)", () => {
		const samples = [
			"Romatɔwo 1:1",
			"Rom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (ewe)", () => {
		assert.equal(p.parse("Korintotɔwo I, 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Korintotɔwo I 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Kor I, 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Kor I 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Ko 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Korintotɔwo 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korintotɔwo 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (ewe)", () => {
		const samples = [
			"Korintotɔwo I, 1:1",
			"Korintotɔwo I 1:1",
			"Kor I, 1:1",
			"Kor I 1:1",
			"1Ko 1:1",
			"1 Korintotɔwo 1:1",
			"1. Korintotɔwo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (ewe)", () => {
		assert.equal(p.parse("Korintotɔwo II, 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Korintotɔwo 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Kor II, 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Kor II 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Ko 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Korintotɔwo 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korintotɔwo 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (ewe)", () => {
		const samples = [
			"Korintotɔwo II, 1:1",
			"Korintotɔwo 1:1",
			"Kor II, 1:1",
			"Kor II 1:1",
			"2Ko 1:1",
			"2 Korintotɔwo 1:1",
			"2. Korintotɔwo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (ewe)", () => {
		assert.equal(p.parse("Kolosetɔwo 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (ewe)", () => {
		const samples = [
			"Kolosetɔwo 1:1",
			"Kol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (ewe)", () => {
		assert.equal(p.parse("Galatiatɔwo 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (ewe)", () => {
		const samples = [
			"Galatiatɔwo 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (ewe)", () => {
		assert.equal(p.parse("Efesotɔwo 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efes 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efe 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ef 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (ewe)", () => {
		const samples = [
			"Efesotɔwo 1:1",
			"Efes 1:1",
			"Efe 1:1",
			"Ef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (ewe)", () => {
		assert.equal(p.parse("Filipitɔwo 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fil 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (ewe)", () => {
		const samples = [
			"Filipitɔwo 1:1",
			"Fil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (ewe)", () => {
		assert.equal(p.parse("Tesalonikatɔwo I 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Tes I, 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Tes I 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Te 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tesalonikatɔwo 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesalonikatɔwo 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (ewe)", () => {
		const samples = [
			"Tesalonikatɔwo I 1:1",
			"Tes I, 1:1",
			"Tes I 1:1",
			"1Te 1:1",
			"1 Tesalonikatɔwo 1:1",
			"1. Tesalonikatɔwo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (ewe)", () => {
		assert.equal(p.parse("Tesalonikatɔwo II 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Tes II, 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Tes II 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Te 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tesalonikatɔwo 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesalonikatɔwo 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (ewe)", () => {
		const samples = [
			"Tesalonikatɔwo II 1:1",
			"Tes II, 1:1",
			"Tes II 1:1",
			"2Te 1:1",
			"2 Tesalonikatɔwo 1:1",
			"2. Tesalonikatɔwo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (ewe)", () => {
		assert.equal(p.parse("Timoteo I 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Tim I, 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Tim I 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Ti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoteo 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (ewe)", () => {
		const samples = [
			"Timoteo I 1:1",
			"Tim I, 1:1",
			"Tim I 1:1",
			"1Ti 1:1",
			"1 Timoteo 1:1",
			"1. Timoteo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (ewe)", () => {
		assert.equal(p.parse("Timoteo II 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Tim II, 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Tim II 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Ti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoteo 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (ewe)", () => {
		const samples = [
			"Timoteo II 1:1",
			"Tim II, 1:1",
			"Tim II 1:1",
			"2Ti 1:1",
			"2 Timoteo 1:1",
			"2. Timoteo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (ewe)", () => {
		assert.equal(p.parse("Tito 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Ti 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (ewe)", () => {
		const samples = [
			"Tito 1:1",
			"Tit 1:1",
			"Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (ewe)", () => {
		assert.equal(p.parse("Paulo ƒe Agbalẽ si woŋlo ɖo ɖe Filemon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filemon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filem 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Film 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Flm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (ewe)", () => {
		const samples = [
			"Paulo ƒe Agbalẽ si woŋlo ɖo ɖe Filemon 1:1",
			"Filemon 1:1",
			"Filem 1:1",
			"Film 1:1",
			"Flm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (ewe)", () => {
		assert.equal(p.parse("Agbalẽ si woŋlo ɖo ɖe Hebritɔwo 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hebritɔwo 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (ewe)", () => {
		const samples = [
			"Agbalẽ si woŋlo ɖo ɖe Hebritɔwo 1:1",
			"Hebritɔwo 1:1",
			"Heb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (ewe)", () => {
		assert.equal(p.parse("Yakobo ƒe Agbalẽ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yakobo 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yak 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (ewe)", () => {
		const samples = [
			"Yakobo ƒe Agbalẽ 1:1",
			"Yakobo 1:1",
			"Yak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (ewe)", () => {
		assert.equal(p.parse("Petro ƒe Agbalẽ Gbatɔ̃ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Petro I 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Pet I, 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Pet I 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pe 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Petro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Petro 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (ewe)", () => {
		const samples = [
			"Petro ƒe Agbalẽ Gbatɔ̃ 1:1",
			"Petro I 1:1",
			"Pet I, 1:1",
			"Pet I 1:1",
			"1Pe 1:1",
			"1 Petro 1:1",
			"1. Petro 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (ewe)", () => {
		assert.equal(p.parse("Petro ƒe Agbalẽ Evelia 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Petro II 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Pet II, 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Pet II 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pe 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Petro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Petro 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (ewe)", () => {
		const samples = [
			"Petro ƒe Agbalẽ Evelia 1:1",
			"Petro II 1:1",
			"Pet II, 1:1",
			"Pet II 1:1",
			"2Pe 1:1",
			"2 Petro 1:1",
			"2. Petro 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (ewe)", () => {
		assert.equal(p.parse("Yuda ƒe Agbalẽ 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yuda 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yud 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (ewe)", () => {
		const samples = [
			"Yuda ƒe Agbalẽ 1:1",
			"Yuda 1:1",
			"Yud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (ewe)", () => {
		assert.equal(p.parse("Tobit 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tob 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (ewe)", () => {
		const samples = [
			"Tobit 1:1",
			"Tob 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (ewe)", () => {
		assert.equal(p.parse("Yudit 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (ewe)", () => {
		const samples = [
			"Yudit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (ewe)", () => {
		assert.equal(p.parse("Barux 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Bar 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (ewe)", () => {
		const samples = [
			"Barux 1:1",
			"Bar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (ewe)", () => {
		assert.equal(p.parse("1Makabeowo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Mak I, 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (ewe)", () => {
		const samples = [
			"1Makabeowo 1:1",
			"Mak I, 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (ewe)", () => {
		assert.equal(p.parse("2Makabeowo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Mak II, 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (ewe)", () => {
		const samples = [
			"2Makabeowo 1:1",
			"Mak II, 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book GkEsth (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (ewe)", () => {
		assert.equal(p.parse("Esta G 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("Est G 1:1").osis(), "GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (ewe)", () => {
		const samples = [
			"Esta G 1:1",
			"Est G 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (ewe)", () => {
		assert.equal(p.parse("Ester 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Est 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (ewe)", () => {
		const samples = [
			"Ester 1:1",
			"Est 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis,Eccl (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis,Eccl (ewe)", () => {
		assert.equal(p.parse("Nya 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis,Eccl (ewe)", () => {
		const samples = [
			"Nya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle titles (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle titles (ewe)", () => {
		assert.equal(p.parse("Ps 3 title, 4:2, 5:title").osis(), "Ps.3.1,Ps.4.2,Ps.5.1");
	});
});
describe("Parser helper should handle book ranges (ewe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (ewe)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Yohanes ƒe Agbalẽ Gbatɔ̃ - Yohanes ƒe Agbalẽ Atɔ̃lia").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Yohanes ƒe Agbalẽ Gbatɔ̃ – Yohanes ƒe Agbalẽ Atɔ̃lia").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Yohanes ƒe Agbalẽ Gbatɔ̃ — Yohanes ƒe Agbalẽ Atɔ̃lia").osis(), "1John.1-3John.1");
	});
});
