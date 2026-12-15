import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/rmy.js";

describe("Localized book Gen (rmy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (rmy)", () => {
		assert.equal(p.parse("Англунимос 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Англунимо 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Jenesis 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Кэздэто 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Genesa 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gen. 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Jen 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Анг 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Кд 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (rmy)", () => {
		const samples = [
			"Англунимос 1:1",
			"Англунимо 1:1",
			"Jenesis 1:1",
			"Кэздэто 1:1",
			"Genesa 1:1",
			"Gen. 1:1",
			"Jen 1:1",
			"Анг 1:1",
			"Кд 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (rmy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (rmy)", () => {
		assert.equal(p.parse("Eksodo 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Exodul 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Exod. 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Ek 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (rmy)", () => {
		const samples = [
			"Eksodo 1:1",
			"Exodul 1:1",
			"Exod. 1:1",
			"Ek 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (rmy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (rmy)", () => {
		assert.equal(p.parse("Levetiko 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Levitiko 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lev. 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lv 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (rmy)", () => {
		const samples = [
			"Levetiko 1:1",
			"Levitiko 1:1",
			"Lev. 1:1",
			"Lv 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (rmy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (rmy)", () => {
		assert.equal(p.parse("Numeros 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Numeri 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Num. 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Nm 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (rmy)", () => {
		const samples = [
			"Numeros 1:1",
			"Numeri 1:1",
			"Num. 1:1",
			"Nm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (rmy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (rmy)", () => {
		assert.equal(p.parse("Lamentasiones 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Roimata 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Roim. 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Lm 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (rmy)", () => {
		const samples = [
			"Lamentasiones 1:1",
			"Roimata 1:1",
			"Roim. 1:1",
			"Lm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (rmy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (rmy)", () => {
		assert.equal(p.parse("Apokalipsis 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Sîkadimos 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Sikavimos 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Sikav 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Apok 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Sîk. 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Apo 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (rmy)", () => {
		const samples = [
			"Apokalipsis 1:1",
			"Sîkadimos 1:1",
			"Sikavimos 1:1",
			"Sikav 1:1",
			"Apok 1:1",
			"Sîk. 1:1",
			"Apo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (rmy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (rmy)", () => {
		assert.equal(p.parse("Deuteronomio 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deutronomul 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deut. 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Dt 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (rmy)", () => {
		const samples = [
			"Deuteronomio 1:1",
			"Deutronomul 1:1",
			"Deut. 1:1",
			"Dt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (rmy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (rmy)", () => {
		assert.equal(p.parse("Iosua 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Josue 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Ios. 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Jos 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (rmy)", () => {
		const samples = [
			"Iosua 1:1",
			"Josue 1:1",
			"Ios. 1:1",
			"Jos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (rmy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (rmy)", () => {
		assert.equal(p.parse("Krisînitorea 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Jueses 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Kris. 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Jue 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (rmy)", () => {
		const samples = [
			"Krisînitorea 1:1",
			"Jueses 1:1",
			"Kris. 1:1",
			"Jue 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (rmy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (rmy)", () => {
		assert.equal(p.parse("Руфь 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rut 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Рут 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rt 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (rmy)", () => {
		const samples = [
			"Руфь 1:1",
			"Rut 1:1",
			"Рут 1:1",
			"Rt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (rmy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (rmy)", () => {
		assert.equal(p.parse("Isaias 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isaia 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Is. 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Is 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (rmy)", () => {
		const samples = [
			"Isaias 1:1",
			"Isaia 1:1",
			"Is. 1:1",
			"Is 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (rmy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (rmy)", () => {
		assert.equal(p.parse("1 Samuelohko 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 S 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuelohko 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. S 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sam. 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (rmy)", () => {
		const samples = [
			"1 Samuelohko 1:1",
			"1 Samuel 1:1",
			"1 S 1:1",
			"1. Samuelohko 1:1",
			"1. Samuel 1:1",
			"1. S 1:1",
			"1Sam. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (rmy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (rmy)", () => {
		assert.equal(p.parse("2 Samuelohko 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 S 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuelohko 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. S 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sam. 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (rmy)", () => {
		const samples = [
			"2 Samuelohko 1:1",
			"2 Samuel 1:1",
			"2 S 1:1",
			"2. Samuelohko 1:1",
			"2. Samuel 1:1",
			"2. S 1:1",
			"2Sam. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (rmy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (rmy)", () => {
		assert.equal(p.parse("1 Thagarengo 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Relles 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 R 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Thagarengo 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Relles 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. R 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Thag. 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (rmy)", () => {
		const samples = [
			"1 Thagarengo 1:1",
			"1 Relles 1:1",
			"1 R 1:1",
			"1. Thagarengo 1:1",
			"1. Relles 1:1",
			"1. R 1:1",
			"1Thag. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (rmy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (rmy)", () => {
		assert.equal(p.parse("2 Thagarengo 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Relles 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 R 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Thagarengo 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Relles 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. R 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Thag. 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (rmy)", () => {
		const samples = [
			"2 Thagarengo 1:1",
			"2 Relles 1:1",
			"2 R 1:1",
			"2. Thagarengo 1:1",
			"2. Relles 1:1",
			"2. R 1:1",
			"2Thag. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (rmy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (rmy)", () => {
		assert.equal(p.parse("1 Kroničengo 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Kronikas 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Kr 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Kroničengo 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Kronikas 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Kr 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Kron. 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (rmy)", () => {
		const samples = [
			"1 Kroničengo 1:1",
			"1 Kronikas 1:1",
			"1 Kr 1:1",
			"1. Kroničengo 1:1",
			"1. Kronikas 1:1",
			"1. Kr 1:1",
			"1Kron. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (rmy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (rmy)", () => {
		assert.equal(p.parse("2 Kroničengo 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Kronikas 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Kr 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Kroničengo 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Kronikas 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Kr 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Kron. 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (rmy)", () => {
		const samples = [
			"2 Kroničengo 1:1",
			"2 Kronikas 1:1",
			"2 Kr 1:1",
			"2. Kroničengo 1:1",
			"2. Kronikas 1:1",
			"2. Kr 1:1",
			"2Kron. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (rmy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (rmy)", () => {
		assert.equal(p.parse("Esdras 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezra 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Esd 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (rmy)", () => {
		const samples = [
			"Esdras 1:1",
			"Ezra 1:1",
			"Esd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (rmy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (rmy)", () => {
		assert.equal(p.parse("Nejemias 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neemia 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neem. 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nej 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (rmy)", () => {
		const samples = [
			"Nejemias 1:1",
			"Neemia 1:1",
			"Neem. 1:1",
			"Nej 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (rmy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (rmy)", () => {
		assert.equal(p.parse("Estera 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Ester 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Est. 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Est 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (rmy)", () => {
		const samples = [
			"Estera 1:1",
			"Ester 1:1",
			"Est. 1:1",
			"Est 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (rmy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (rmy)", () => {
		assert.equal(p.parse("Iov 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Job 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (rmy)", () => {
		const samples = [
			"Iov 1:1",
			"Job 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (rmy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (rmy)", () => {
		assert.equal(p.parse("Psalmea 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Psalmo 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Salmos 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Ps. 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Sal 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Salmo 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (rmy)", () => {
		const samples = [
			"Psalmea 1:1",
			"Psalmo 1:1",
			"Salmos 1:1",
			"Ps. 1:1",
			"Sal 1:1",
			"Salmo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (rmy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (rmy)", () => {
		assert.equal(p.parse("Proverbios 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Le Pilde 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Pilde 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Pr 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (rmy)", () => {
		const samples = [
			"Proverbios 1:1",
			"Le Pilde 1:1",
			"Pilde 1:1",
			"Pr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (rmy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (rmy)", () => {
		assert.equal(p.parse("Eklesiastes 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eclesaiato 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ecl. 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ekl 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (rmy)", () => {
		const samples = [
			"Eklesiastes 1:1",
			"Eclesaiato 1:1",
			"Ecl. 1:1",
			"Ekl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (rmy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (rmy)", () => {
		assert.equal(p.parse("Dilabaimos Le Dilibaimatăngo 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Kantares 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Dilab. 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Knt 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (rmy)", () => {
		const samples = [
			"Dilabaimos Le Dilibaimatăngo 1:1",
			"Kantares 1:1",
			"Dilab. 1:1",
			"Knt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (rmy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (rmy)", () => {
		assert.equal(p.parse("Jeremias 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Ieremia 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Ier. 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (rmy)", () => {
		const samples = [
			"Jeremias 1:1",
			"Ieremia 1:1",
			"Ier. 1:1",
			"Jer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (rmy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (rmy)", () => {
		assert.equal(p.parse("Ezechiel 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezekiel 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezec. 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ez 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (rmy)", () => {
		const samples = [
			"Ezechiel 1:1",
			"Ezekiel 1:1",
			"Ezec. 1:1",
			"Ez 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (rmy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (rmy)", () => {
		assert.equal(p.parse("Daniel 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan. 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dn 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (rmy)", () => {
		const samples = [
			"Daniel 1:1",
			"Dan. 1:1",
			"Dn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (rmy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (rmy)", () => {
		assert.equal(p.parse("Oseas 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Osea 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Os 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (rmy)", () => {
		const samples = [
			"Oseas 1:1",
			"Osea 1:1",
			"Os 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (rmy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (rmy)", () => {
		assert.equal(p.parse("Ioel 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Joel 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Jl 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (rmy)", () => {
		const samples = [
			"Ioel 1:1",
			"Joel 1:1",
			"Jl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (rmy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (rmy)", () => {
		assert.equal(p.parse("Amos 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Am 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (rmy)", () => {
		const samples = [
			"Amos 1:1",
			"Am 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (rmy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (rmy)", () => {
		assert.equal(p.parse("Abdias 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obadia 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obad. 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Abd 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (rmy)", () => {
		const samples = [
			"Abdias 1:1",
			"Obadia 1:1",
			"Obad. 1:1",
			"Abd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (rmy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (rmy)", () => {
		assert.equal(p.parse("Jonas 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Iona 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Иона 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jon 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (rmy)", () => {
		const samples = [
			"Jonas 1:1",
			"Iona 1:1",
			"Иона 1:1",
			"Jon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (rmy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (rmy)", () => {
		assert.equal(p.parse("Mikeas 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mika 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("MiK 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (rmy)", () => {
		const samples = [
			"Mikeas 1:1",
			"Mika 1:1",
			"MiK 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (rmy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (rmy)", () => {
		assert.equal(p.parse("Najum 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Naxum 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nax. 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Naj 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (rmy)", () => {
		const samples = [
			"Najum 1:1",
			"Naxum 1:1",
			"Nax. 1:1",
			"Naj 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (rmy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (rmy)", () => {
		assert.equal(p.parse("Jabakuk 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Xabakuk 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Xab. 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Jab 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (rmy)", () => {
		const samples = [
			"Jabakuk 1:1",
			"Xabakuk 1:1",
			"Xab. 1:1",
			"Jab 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (rmy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (rmy)", () => {
		assert.equal(p.parse("Sofonias 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Çefania 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Çef. 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sof 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (rmy)", () => {
		const samples = [
			"Sofonias 1:1",
			"Çefania 1:1",
			"Çef. 1:1",
			"Sof 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (rmy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (rmy)", () => {
		assert.equal(p.parse("Jageo 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Xagai 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Xag. 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Jag 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (rmy)", () => {
		const samples = [
			"Jageo 1:1",
			"Xagai 1:1",
			"Xag. 1:1",
			"Jag 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (rmy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (rmy)", () => {
		assert.equal(p.parse("Zakarias 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zaxaria 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zax. 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zak 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (rmy)", () => {
		const samples = [
			"Zakarias 1:1",
			"Zaxaria 1:1",
			"Zax. 1:1",
			"Zak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (rmy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (rmy)", () => {
		assert.equal(p.parse("Malakias 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Maleaxi 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal. 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (rmy)", () => {
		const samples = [
			"Malakias 1:1",
			"Maleaxi 1:1",
			"Mal. 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (rmy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (rmy)", () => {
		assert.equal(p.parse("Matei 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mateo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat. 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mt 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (rmy)", () => {
		const samples = [
			"Matei 1:1",
			"Mateo 1:1",
			"Mat. 1:1",
			"Mt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (rmy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (rmy)", () => {
		assert.equal(p.parse("Markos 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Marco 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Marko 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mk 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (rmy)", () => {
		const samples = [
			"Markos 1:1",
			"Marco 1:1",
			"Marko 1:1",
			"Mk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (rmy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (rmy)", () => {
		assert.equal(p.parse("Лукастар 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Лукатар 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lukas 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lk 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Лк 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (rmy)", () => {
		const samples = [
			"Лукастар 1:1",
			"Лукатар 1:1",
			"Lukas 1:1",
			"Luka 1:1",
			"Lk 1:1",
			"Лк 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (rmy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (rmy)", () => {
		assert.equal(p.parse("1Ioan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1Jono 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Ioanohko 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Johannes 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Jono 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Juan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Jn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Ioanohko 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Johannes 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jono 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Juan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jn 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (rmy)", () => {
		const samples = [
			"1Ioan 1:1",
			"1Jono 1:1",
			"1 Ioanohko 1:1",
			"1 Johannes 1:1",
			"1 Jono 1:1",
			"1 Juan 1:1",
			"1 Jn 1:1",
			"1. Ioanohko 1:1",
			"1. Johannes 1:1",
			"1. Jono 1:1",
			"1. Juan 1:1",
			"1. Jn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (rmy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (rmy)", () => {
		assert.equal(p.parse("2Ioan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2Jono 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Ioanohko 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Jono 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Juan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Jn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Ioanohko 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jono 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Juan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jn 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (rmy)", () => {
		const samples = [
			"2Ioan 1:1",
			"2Jono 1:1",
			"2 Ioanohko 1:1",
			"2 Jono 1:1",
			"2 Juan 1:1",
			"2 Jn 1:1",
			"2. Ioanohko 1:1",
			"2. Jono 1:1",
			"2. Juan 1:1",
			"2. Jn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (rmy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (rmy)", () => {
		assert.equal(p.parse("3 Ioanohko 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Jono 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Juan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Ioan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Jono 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Jn 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (rmy)", () => {
		const samples = [
			"3 Ioanohko 1:1",
			"3 Jono 1:1",
			"3 Juan 1:1",
			"3Ioan 1:1",
			"3Jono 1:1",
			"3 Jn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (rmy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (rmy)", () => {
		assert.equal(p.parse("Johannes 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Ioan 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jono 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Juan 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jn 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (rmy)", () => {
		const samples = [
			"Johannes 1:1",
			"Ioan 1:1",
			"Jono 1:1",
			"Juan 1:1",
			"Jn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (rmy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (rmy)", () => {
		assert.equal(p.parse("Kărdimata Le Apostolengă 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Apostole 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Apostoli 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Рындоря 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Apost 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Echos 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Kărd. 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Бути 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Рынд 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Ech 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (rmy)", () => {
		const samples = [
			"Kărdimata Le Apostolengă 1:1",
			"Apostole 1:1",
			"Apostoli 1:1",
			"Рындоря 1:1",
			"Apost 1:1",
			"Echos 1:1",
			"Kărd. 1:1",
			"Бути 1:1",
			"Рынд 1:1",
			"Ech 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (rmy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (rmy)", () => {
		assert.equal(p.parse("Romanuri 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Romanos 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Romaia 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Roman 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom. 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rm 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Ro 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (rmy)", () => {
		const samples = [
			"Romanuri 1:1",
			"Romanos 1:1",
			"Romaia 1:1",
			"Roman 1:1",
			"Rom. 1:1",
			"Rm 1:1",
			"Ro 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (rmy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (rmy)", () => {
		assert.equal(p.parse("1 Korintianuri 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Korintenea 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Korintios 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Ko 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korintianuri 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korintenea 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korintios 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Ko 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Kor. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Kor 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (rmy)", () => {
		const samples = [
			"1 Korintianuri 1:1",
			"1 Korintenea 1:1",
			"1 Korintios 1:1",
			"1 Kor 1:1",
			"1 Ko 1:1",
			"1. Korintianuri 1:1",
			"1. Korintenea 1:1",
			"1. Korintios 1:1",
			"1. Kor 1:1",
			"1. Ko 1:1",
			"1Kor. 1:1",
			"1Kor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (rmy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (rmy)", () => {
		assert.equal(p.parse("2 Korintianuri 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Korintenea 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Korintios 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Ko 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korintianuri 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korintenea 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korintios 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Ko 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Kor. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Kor 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (rmy)", () => {
		const samples = [
			"2 Korintianuri 1:1",
			"2 Korintenea 1:1",
			"2 Korintios 1:1",
			"2 Kor 1:1",
			"2 Ko 1:1",
			"2. Korintianuri 1:1",
			"2. Korintenea 1:1",
			"2. Korintios 1:1",
			"2. Kor 1:1",
			"2. Ko 1:1",
			"2Kor. 1:1",
			"2Kor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (rmy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (rmy)", () => {
		assert.equal(p.parse("Kolosianuri 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kolosenses 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kolosenea 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kolos 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol. 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kols 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (rmy)", () => {
		const samples = [
			"Kolosianuri 1:1",
			"Kolosenses 1:1",
			"Kolosenea 1:1",
			"Kolos 1:1",
			"Kol. 1:1",
			"Kols 1:1",
			"Kol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (rmy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (rmy)", () => {
		assert.equal(p.parse("Galatenea 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Galatian 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Galatas 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal. 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gl 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (rmy)", () => {
		const samples = [
			"Galatenea 1:1",
			"Galatian 1:1",
			"Galatas 1:1",
			"Gal. 1:1",
			"Gal 1:1",
			"Gl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (rmy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (rmy)", () => {
		assert.equal(p.parse("Efesenea 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efesian 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efesios 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efes. 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efes 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efs 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ef 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (rmy)", () => {
		const samples = [
			"Efesenea 1:1",
			"Efesian 1:1",
			"Efesios 1:1",
			"Efes. 1:1",
			"Efes 1:1",
			"Efs 1:1",
			"Ef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (rmy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (rmy)", () => {
		assert.equal(p.parse("Filipenses 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filipenea 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filipian 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filip. 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filip 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filp 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Flp 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (rmy)", () => {
		const samples = [
			"Filipenses 1:1",
			"Filipenea 1:1",
			"Filipian 1:1",
			"Filip. 1:1",
			"Filip 1:1",
			"Filp 1:1",
			"Flp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (rmy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (rmy)", () => {
		assert.equal(p.parse("1 Tesalonisianuri 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tesalonisenses 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tesaloničenea 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tesalonisense 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tesl 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Ts 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesalonisianuri 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesalonisenses 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesaloničenea 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesalonisense 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesl 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Ts 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Tes. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Tes 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (rmy)", () => {
		const samples = [
			"1 Tesalonisianuri 1:1",
			"1 Tesalonisenses 1:1",
			"1 Tesaloničenea 1:1",
			"1 Tesalonisense 1:1",
			"1 Tesl 1:1",
			"1 Ts 1:1",
			"1. Tesalonisianuri 1:1",
			"1. Tesalonisenses 1:1",
			"1. Tesaloničenea 1:1",
			"1. Tesalonisense 1:1",
			"1. Tesl 1:1",
			"1. Ts 1:1",
			"1Tes. 1:1",
			"1Tes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (rmy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (rmy)", () => {
		assert.equal(p.parse("2 Tesalonisianuri 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tesalonisenses 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tesaloničenea 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tesalonisense 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tesl 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Ts 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesalonisianuri 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesalonisenses 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesaloničenea 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesalonisense 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesl 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Ts 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Tes. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Tes 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (rmy)", () => {
		const samples = [
			"2 Tesalonisianuri 1:1",
			"2 Tesalonisenses 1:1",
			"2 Tesaloničenea 1:1",
			"2 Tesalonisense 1:1",
			"2 Tesl 1:1",
			"2 Ts 1:1",
			"2. Tesalonisianuri 1:1",
			"2. Tesalonisenses 1:1",
			"2. Tesaloničenea 1:1",
			"2. Tesalonisense 1:1",
			"2. Tesl 1:1",
			"2. Ts 1:1",
			"2Tes. 1:1",
			"2Tes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (rmy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (rmy)", () => {
		assert.equal(p.parse("1 Timotei 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Ti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timotei 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Ti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (rmy)", () => {
		const samples = [
			"1 Timotei 1:1",
			"1 Timoteo 1:1",
			"1 Ti 1:1",
			"1. Timotei 1:1",
			"1. Timoteo 1:1",
			"1. Ti 1:1",
			"1Tim. 1:1",
			"1Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (rmy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (rmy)", () => {
		assert.equal(p.parse("2 Timotei 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Ti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timotei 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Ti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (rmy)", () => {
		const samples = [
			"2 Timotei 1:1",
			"2 Timoteo 1:1",
			"2 Ti 1:1",
			"2. Timotei 1:1",
			"2. Timoteo 1:1",
			"2. Ti 1:1",
			"2Tim. 1:1",
			"2Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (rmy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (rmy)", () => {
		assert.equal(p.parse("Titus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tito 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (rmy)", () => {
		const samples = [
			"Titus 1:1",
			"Tito 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (rmy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (rmy)", () => {
		assert.equal(p.parse("Filimono 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filemon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filim. 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filem 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Flm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (rmy)", () => {
		const samples = [
			"Filimono 1:1",
			"Filemon 1:1",
			"Filim. 1:1",
			"Filem 1:1",
			"Flm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (rmy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (rmy)", () => {
		assert.equal(p.parse("Židovuri 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ebreos 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Evreia 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Židov 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Evr. 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ebr 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (rmy)", () => {
		const samples = [
			"Židovuri 1:1",
			"Ebreos 1:1",
			"Evreia 1:1",
			"Židov 1:1",
			"Evr. 1:1",
			"Ebr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (rmy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (rmy)", () => {
		assert.equal(p.parse("Iakovohko 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Santiago 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jakob 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Iak. 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jak 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Stg 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (rmy)", () => {
		const samples = [
			"Iakovohko 1:1",
			"Santiago 1:1",
			"Jakob 1:1",
			"Iak. 1:1",
			"Jak 1:1",
			"Stg 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (rmy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (rmy)", () => {
		assert.equal(p.parse("1 Petrohko 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pedro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Petri 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 P 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Petrohko 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pedro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Petri 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. P 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pet. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pet 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (rmy)", () => {
		const samples = [
			"1 Petrohko 1:1",
			"1 Pedro 1:1",
			"1 Petri 1:1",
			"1 P 1:1",
			"1. Petrohko 1:1",
			"1. Pedro 1:1",
			"1. Petri 1:1",
			"1. P 1:1",
			"1Pet. 1:1",
			"1Pet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (rmy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (rmy)", () => {
		assert.equal(p.parse("2 Petrohko 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pedro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Petri 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 P 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Petrohko 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pedro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Petri 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. P 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pet. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pet 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (rmy)", () => {
		const samples = [
			"2 Petrohko 1:1",
			"2 Pedro 1:1",
			"2 Petri 1:1",
			"2 P 1:1",
			"2. Petrohko 1:1",
			"2. Pedro 1:1",
			"2. Petri 1:1",
			"2. P 1:1",
			"2Pet. 1:1",
			"2Pet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (rmy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (rmy)", () => {
		assert.equal(p.parse("Iudahko 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Judas 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Iuda 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jud 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (rmy)", () => {
		const samples = [
			"Iudahko 1:1",
			"Judas 1:1",
			"Iuda 1:1",
			"Jud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (rmy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (rmy)", () => {
		assert.equal(p.parse("Titus 1:1 - 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Titus 1:1 – 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Titus 1:1 — 2").osis(), "Titus.1.1-Titus.1.2");
	});
});
describe("Parser helper should handle chapters (rmy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (rmy)", () => {
		assert.equal(p.parse("Titus 1:1, chapter 2").osis(), "Titus.1.1,Titus.2");
	});
});
describe("Parser helper should handle book ranges (rmy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (rmy)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Ioan - 3 Ioanohko").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Ioan – 3 Ioanohko").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Ioan — 3 Ioanohko").osis(), "1John.1-3John.1");
	});
});
