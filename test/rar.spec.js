import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/rar.js";

describe("Localized book Gen (rar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (rar)", () => {
		assert.equal(p.parse("Genese 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gene 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (rar)", () => {
		const samples = [
			"Genese 1:1",
			"Gene 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (rar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (rar)", () => {
		assert.equal(p.parse("Exodo 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Exo 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (rar)", () => {
		const samples = [
			"Exodo 1:1",
			"Exo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (rar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (rar)", () => {
		assert.equal(p.parse("Levitiku 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Levi 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (rar)", () => {
		const samples = [
			"Levitiku 1:1",
			"Levi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (rar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (rar)", () => {
		assert.equal(p.parse("Numero 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Nume 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (rar)", () => {
		const samples = [
			"Numero 1:1",
			"Nume 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (rar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (rar)", () => {
		assert.equal(p.parse("Te Aue A Ieremia 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Aue 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (rar)", () => {
		const samples = [
			"Te Aue A Ieremia 1:1",
			"Aue 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (rar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (rar)", () => {
		assert.equal(p.parse("Apokalupo 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Apo 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (rar)", () => {
		const samples = [
			"Apokalupo 1:1",
			"Apo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (rar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (rar)", () => {
		assert.equal(p.parse("Deuteronomi 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deu 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (rar)", () => {
		const samples = [
			"Deuteronomi 1:1",
			"Deu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (rar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (rar)", () => {
		assert.equal(p.parse("Iosua 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Iosu 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (rar)", () => {
		const samples = [
			"Iosua 1:1",
			"Iosu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (rar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (rar)", () => {
		assert.equal(p.parse("Te Au Akava 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Aka 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (rar)", () => {
		const samples = [
			"Te Au Akava 1:1",
			"Aka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (rar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (rar)", () => {
		assert.equal(p.parse("Ruta 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (rar)", () => {
		const samples = [
			"Ruta 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (rar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (rar)", () => {
		assert.equal(p.parse("Isaia 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isa 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (rar)", () => {
		const samples = [
			"Isaia 1:1",
			"Isa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (rar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (rar)", () => {
		assert.equal(p.parse("1 Samuela 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Samu 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuela 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samu 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (rar)", () => {
		const samples = [
			"1 Samuela 1:1",
			"1 Samu 1:1",
			"1. Samuela 1:1",
			"1. Samu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (rar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (rar)", () => {
		assert.equal(p.parse("2 Samuela 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Samu 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuela 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samu 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (rar)", () => {
		const samples = [
			"2 Samuela 1:1",
			"2 Samu 1:1",
			"2. Samuela 1:1",
			"2. Samu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (rar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (rar)", () => {
		assert.equal(p.parse("1 Ariki 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Ari 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Ariki 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Ari 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (rar)", () => {
		const samples = [
			"1 Ariki 1:1",
			"1 Ari 1:1",
			"1. Ariki 1:1",
			"1. Ari 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (rar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (rar)", () => {
		assert.equal(p.parse("2 Ariki 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Ari 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Ariki 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Ari 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (rar)", () => {
		const samples = [
			"2 Ariki 1:1",
			"2 Ari 1:1",
			"2. Ariki 1:1",
			"2. Ari 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (rar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (rar)", () => {
		assert.equal(p.parse("1 Paraleipomeno 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Para 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Paraleipomeno 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Para 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (rar)", () => {
		const samples = [
			"1 Paraleipomeno 1:1",
			"1 Para 1:1",
			"1. Paraleipomeno 1:1",
			"1. Para 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (rar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (rar)", () => {
		assert.equal(p.parse("2 Paraleipomeno 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Para 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Paraleipomeno 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Para 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (rar)", () => {
		const samples = [
			"2 Paraleipomeno 1:1",
			"2 Para 1:1",
			"2. Paraleipomeno 1:1",
			"2. Para 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (rar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (rar)", () => {
		assert.equal(p.parse("Ezera 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (rar)", () => {
		const samples = [
			"Ezera 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (rar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (rar)", () => {
		assert.equal(p.parse("Nehemia 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nehe 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (rar)", () => {
		const samples = [
			"Nehemia 1:1",
			"Nehe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (rar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (rar)", () => {
		assert.equal(p.parse("Esetera 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Esete 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (rar)", () => {
		const samples = [
			"Esetera 1:1",
			"Esete 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (rar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (rar)", () => {
		assert.equal(p.parse("Iobu 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (rar)", () => {
		const samples = [
			"Iobu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (rar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (rar)", () => {
		assert.equal(p.parse("Salamo 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Sala 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (rar)", () => {
		const samples = [
			"Salamo 1:1",
			"Sala 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (rar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (rar)", () => {
		assert.equal(p.parse("Maseli 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Mase 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (rar)", () => {
		const samples = [
			"Maseli 1:1",
			"Mase 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (rar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (rar)", () => {
		assert.equal(p.parse("Koheleta 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Kohe 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (rar)", () => {
		const samples = [
			"Koheleta 1:1",
			"Kohe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (rar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (rar)", () => {
		assert.equal(p.parse("Te Imene A Solomona 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Ime 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (rar)", () => {
		const samples = [
			"Te Imene A Solomona 1:1",
			"Ime 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (rar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (rar)", () => {
		assert.equal(p.parse("Ieremia 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Iere 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (rar)", () => {
		const samples = [
			"Ieremia 1:1",
			"Iere 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (rar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (rar)", () => {
		assert.equal(p.parse("Ezekiela 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Eze 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (rar)", () => {
		const samples = [
			"Ezekiela 1:1",
			"Eze 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (rar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (rar)", () => {
		assert.equal(p.parse("Daniela 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dani 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (rar)", () => {
		const samples = [
			"Daniela 1:1",
			"Dani 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (rar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (rar)", () => {
		assert.equal(p.parse("Hosea 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hose 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (rar)", () => {
		const samples = [
			"Hosea 1:1",
			"Hose 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (rar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (rar)", () => {
		assert.equal(p.parse("Ioela 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (rar)", () => {
		const samples = [
			"Ioela 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (rar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (rar)", () => {
		assert.equal(p.parse("Amosa 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amo 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (rar)", () => {
		const samples = [
			"Amosa 1:1",
			"Amo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (rar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (rar)", () => {
		assert.equal(p.parse("Obadia 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Oba 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (rar)", () => {
		const samples = [
			"Obadia 1:1",
			"Oba 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (rar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (rar)", () => {
		assert.equal(p.parse("Iona 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (rar)", () => {
		const samples = [
			"Iona 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (rar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (rar)", () => {
		assert.equal(p.parse("Mika 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (rar)", () => {
		const samples = [
			"Mika 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (rar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (rar)", () => {
		assert.equal(p.parse("Nahuma 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nahu 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (rar)", () => {
		const samples = [
			"Nahuma 1:1",
			"Nahu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (rar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (rar)", () => {
		assert.equal(p.parse("Habakuka 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Haba 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (rar)", () => {
		const samples = [
			"Habakuka 1:1",
			"Haba 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (rar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (rar)", () => {
		assert.equal(p.parse("Zephania 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zepha 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (rar)", () => {
		const samples = [
			"Zephania 1:1",
			"Zepha 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (rar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (rar)", () => {
		assert.equal(p.parse("Hagai 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Haga 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (rar)", () => {
		const samples = [
			"Hagai 1:1",
			"Haga 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (rar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (rar)", () => {
		assert.equal(p.parse("Zekaria 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zeka 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (rar)", () => {
		const samples = [
			"Zekaria 1:1",
			"Zeka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (rar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (rar)", () => {
		assert.equal(p.parse("Malaki 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mala 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (rar)", () => {
		const samples = [
			"Malaki 1:1",
			"Mala 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (rar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (rar)", () => {
		assert.equal(p.parse("Mataio 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mātaio 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mata 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Māt 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (rar)", () => {
		const samples = [
			"Mataio 1:1",
			"Mātaio 1:1",
			"Mata 1:1",
			"Māt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (rar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (rar)", () => {
		assert.equal(p.parse("Mareko 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Māreko 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mare 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mār 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (rar)", () => {
		const samples = [
			"Mareko 1:1",
			"Māreko 1:1",
			"Mare 1:1",
			"Mār 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (rar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (rar)", () => {
		assert.equal(p.parse("Luka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (rar)", () => {
		const samples = [
			"Luka 1:1",
			"Luk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (rar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (rar)", () => {
		assert.equal(p.parse("1 Ioane 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Ioa 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Ioane 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Ioa 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (rar)", () => {
		const samples = [
			"1 Ioane 1:1",
			"1 Ioa 1:1",
			"1. Ioane 1:1",
			"1. Ioa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (rar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (rar)", () => {
		assert.equal(p.parse("2 Ioane 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Ioa 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Ioane 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Ioa 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (rar)", () => {
		const samples = [
			"2 Ioane 1:1",
			"2 Ioa 1:1",
			"2. Ioane 1:1",
			"2. Ioa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (rar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (rar)", () => {
		assert.equal(p.parse("3 Ioane 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Ioa 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Ioane 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Ioa 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (rar)", () => {
		const samples = [
			"3 Ioane 1:1",
			"3 Ioa 1:1",
			"3. Ioane 1:1",
			"3. Ioa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (rar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (rar)", () => {
		assert.equal(p.parse("Ioane 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Ioa 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (rar)", () => {
		const samples = [
			"Ioane 1:1",
			"Ioa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (rar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (rar)", () => {
		assert.equal(p.parse("'Anga'anga 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Angaanga 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Anga 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (rar)", () => {
		const samples = [
			"'Anga'anga 1:1",
			"Angaanga 1:1",
			"Anga 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (rar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (rar)", () => {
		assert.equal(p.parse("Roma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rōma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rōm 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (rar)", () => {
		const samples = [
			"Roma 1:1",
			"Rōma 1:1",
			"Rōm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (rar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (rar)", () => {
		assert.equal(p.parse("1 Korinetia 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kōrīnētia 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kori 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kōr 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korinetia 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kōrīnētia 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kori 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kōr 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (rar)", () => {
		const samples = [
			"1 Korinetia 1:1",
			"1 Kōrīnētia 1:1",
			"1 Kori 1:1",
			"1 Kōr 1:1",
			"1. Korinetia 1:1",
			"1. Kōrīnētia 1:1",
			"1. Kori 1:1",
			"1. Kōr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (rar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (rar)", () => {
		assert.equal(p.parse("2 Korinetia 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kōrīnētia 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kori 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kōr 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korinetia 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kōrīnētia 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kori 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kōr 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (rar)", () => {
		const samples = [
			"2 Korinetia 1:1",
			"2 Kōrīnētia 1:1",
			"2 Kori 1:1",
			"2 Kōr 1:1",
			"2. Korinetia 1:1",
			"2. Kōrīnētia 1:1",
			"2. Kori 1:1",
			"2. Kōr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (rar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (rar)", () => {
		assert.equal(p.parse("Kolosa 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kolo 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (rar)", () => {
		const samples = [
			"Kolosa 1:1",
			"Kolo 1:1",
			"Kol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (rar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (rar)", () => {
		assert.equal(p.parse("Galatia 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gala 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (rar)", () => {
		const samples = [
			"Galatia 1:1",
			"Gala 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (rar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (rar)", () => {
		assert.equal(p.parse("Ephesia 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ephe 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Eph 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (rar)", () => {
		const samples = [
			"Ephesia 1:1",
			"Ephe 1:1",
			"Eph 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (rar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (rar)", () => {
		assert.equal(p.parse("Philipi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Phili 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Phil 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (rar)", () => {
		const samples = [
			"Philipi 1:1",
			"Phili 1:1",
			"Phil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (rar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (rar)", () => {
		assert.equal(p.parse("1 Tesalonia 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tesalōnia 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tesa 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesalonia 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesalōnia 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesa 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (rar)", () => {
		const samples = [
			"1 Tesalonia 1:1",
			"1 Tesalōnia 1:1",
			"1 Tesa 1:1",
			"1. Tesalonia 1:1",
			"1. Tesalōnia 1:1",
			"1. Tesa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (rar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (rar)", () => {
		assert.equal(p.parse("2 Tesalonia 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tesalōnia 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tesa 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesalonia 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesalōnia 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesa 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (rar)", () => {
		const samples = [
			"2 Tesalonia 1:1",
			"2 Tesalōnia 1:1",
			"2 Tesa 1:1",
			"2. Tesalonia 1:1",
			"2. Tesalōnia 1:1",
			"2. Tesa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (rar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (rar)", () => {
		assert.equal(p.parse("1 Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timōteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timōteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timo 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (rar)", () => {
		const samples = [
			"1 Timoteo 1:1",
			"1 Timōteo 1:1",
			"1 Timo 1:1",
			"1. Timoteo 1:1",
			"1. Timōteo 1:1",
			"1. Timo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (rar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (rar)", () => {
		assert.equal(p.parse("2 Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timōteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timōteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timo 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (rar)", () => {
		const samples = [
			"2 Timoteo 1:1",
			"2 Timōteo 1:1",
			"2 Timo 1:1",
			"2. Timoteo 1:1",
			"2. Timōteo 1:1",
			"2. Timo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (rar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (rar)", () => {
		assert.equal(p.parse("Tito 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (rar)", () => {
		const samples = [
			"Tito 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (rar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (rar)", () => {
		assert.equal(p.parse("Philemona 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Phile 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Phlm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (rar)", () => {
		const samples = [
			"Philemona 1:1",
			"Phile 1:1",
			"Phlm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (rar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (rar)", () => {
		assert.equal(p.parse("Ebera 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ebe 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (rar)", () => {
		const samples = [
			"Ebera 1:1",
			"Ebe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (rar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (rar)", () => {
		assert.equal(p.parse("Iakobo 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Iako 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (rar)", () => {
		const samples = [
			"Iakobo 1:1",
			"Iako 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (rar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (rar)", () => {
		assert.equal(p.parse("1 Petero 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pete 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Petero 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pete 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pet 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (rar)", () => {
		const samples = [
			"1 Petero 1:1",
			"1 Pete 1:1",
			"1 Pet 1:1",
			"1. Petero 1:1",
			"1. Pete 1:1",
			"1. Pet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (rar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (rar)", () => {
		assert.equal(p.parse("2 Petero 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pete 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Petero 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pete 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pet 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (rar)", () => {
		const samples = [
			"2 Petero 1:1",
			"2 Pete 1:1",
			"2 Pet 1:1",
			"2. Petero 1:1",
			"2. Pete 1:1",
			"2. Pet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (rar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (rar)", () => {
		assert.equal(p.parse("Iuda 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (rar)", () => {
		const samples = [
			"Iuda 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (rar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (rar)", () => {
		assert.equal(p.parse("Phlm 2 - 3").osis(), "Phlm.1.2-Phlm.1.3");
		assert.equal(p.parse("Phlm 2 – 3").osis(), "Phlm.1.2-Phlm.1.3");
		assert.equal(p.parse("Phlm 2 — 3").osis(), "Phlm.1.2-Phlm.1.3");
	});
});
describe("Parser helper should handle verses (rar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle verses (rar)", () => {
		assert.equal(p.parse("Phlm verse 6").osis(), "Phlm.1.6");
	});
});
describe("Parser helper should handle 'and' (rar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'and' (rar)", () => {
		assert.equal(p.parse("Phlm 2 & 6").osis(), "Phlm.1.2,Phlm.1.6");
	});
});
describe("Parser helper should handle book ranges (rar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (rar)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Ioane - 3 Ioane").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Ioane – 3 Ioane").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Ioane — 3 Ioane").osis(), "1John.1-3John.1");
	});
});
