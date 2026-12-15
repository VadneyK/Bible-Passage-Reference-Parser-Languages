import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/gug.js";

describe("Localized book Gen (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (gug)", () => {
		assert.equal(p.parse("Génesis 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gn 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (gug)", () => {
		const samples = [
			"Génesis 1:1",
			"Gn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (gug)", () => {
		assert.equal(p.parse("Éxodo 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Ex 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (gug)", () => {
		const samples = [
			"Éxodo 1:1",
			"Ex 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (gug)", () => {
		assert.equal(p.parse("Levítico 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lv 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (gug)", () => {
		const samples = [
			"Levítico 1:1",
			"Lv 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (gug)", () => {
		assert.equal(p.parse("Números 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Nm 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (gug)", () => {
		const samples = [
			"Números 1:1",
			"Nm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (gug)", () => {
		assert.equal(p.parse("Eclesiástico 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Eclo 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (gug)", () => {
		const samples = [
			"Eclesiástico 1:1",
			"Eclo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (gug)", () => {
		assert.equal(p.parse("Sabiduría 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Sab 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (gug)", () => {
		const samples = [
			"Sabiduría 1:1",
			"Sab 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (gug)", () => {
		assert.equal(p.parse("Lamentaciones 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Lamentaciónes 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Lm 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (gug)", () => {
		const samples = [
			"Lamentaciones 1:1",
			"Lamentaciónes 1:1",
			"Lm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (gug)", () => {
		assert.equal(p.parse("Apocalipsis 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Apocalípsis 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Apoc 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ap 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (gug)", () => {
		const samples = [
			"Apocalipsis 1:1",
			"Apocalípsis 1:1",
			"Apoc 1:1",
			"Ap 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (gug)", () => {
		assert.equal(p.parse("Deuteronomio 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deuteronómio 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Dt 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (gug)", () => {
		const samples = [
			"Deuteronomio 1:1",
			"Deuteronómio 1:1",
			"Dt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (gug)", () => {
		assert.equal(p.parse("Josue 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Josué 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Jos 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (gug)", () => {
		const samples = [
			"Josue 1:1",
			"Josué 1:1",
			"Jos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (gug)", () => {
		assert.equal(p.parse("Jueces 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Juéces 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Jue 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (gug)", () => {
		const samples = [
			"Jueces 1:1",
			"Juéces 1:1",
			"Jue 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (gug)", () => {
		assert.equal(p.parse("Rut 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rt 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (gug)", () => {
		const samples = [
			"Rut 1:1",
			"Rt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (gug)", () => {
		assert.equal(p.parse("Isaías 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Is 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (gug)", () => {
		const samples = [
			"Isaías 1:1",
			"Is 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (gug)", () => {
		assert.equal(p.parse("1 Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 S 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. S 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (gug)", () => {
		const samples = [
			"1 Samuel 1:1",
			"1 S 1:1",
			"1. Samuel 1:1",
			"1. S 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (gug)", () => {
		assert.equal(p.parse("2 Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 S 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. S 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (gug)", () => {
		const samples = [
			"2 Samuel 1:1",
			"2 S 1:1",
			"2. Samuel 1:1",
			"2. S 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (gug)", () => {
		assert.equal(p.parse("1 Reyes 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Réyes 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 R 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Reyes 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Réyes 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. R 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (gug)", () => {
		const samples = [
			"1 Reyes 1:1",
			"1 Réyes 1:1",
			"1 R 1:1",
			"1. Reyes 1:1",
			"1. Réyes 1:1",
			"1. R 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (gug)", () => {
		assert.equal(p.parse("2 Reyes 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Réyes 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 R 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Reyes 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Réyes 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. R 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (gug)", () => {
		const samples = [
			"2 Reyes 1:1",
			"2 Réyes 1:1",
			"2 R 1:1",
			"2. Reyes 1:1",
			"2. Réyes 1:1",
			"2. R 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (gug)", () => {
		assert.equal(p.parse("1 Crónicas 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Cr 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Crónicas 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Cr 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (gug)", () => {
		const samples = [
			"1 Crónicas 1:1",
			"1 Cr 1:1",
			"1. Crónicas 1:1",
			"1. Cr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (gug)", () => {
		assert.equal(p.parse("2 Crónicas 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Cr 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Crónicas 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Cr 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (gug)", () => {
		const samples = [
			"2 Crónicas 1:1",
			"2 Cr 1:1",
			"2. Crónicas 1:1",
			"2. Cr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (gug)", () => {
		assert.equal(p.parse("Esdras 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ésdras 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Esd 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (gug)", () => {
		const samples = [
			"Esdras 1:1",
			"Ésdras 1:1",
			"Esd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (gug)", () => {
		assert.equal(p.parse("Nehemías 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (gug)", () => {
		const samples = [
			"Nehemías 1:1",
			"Neh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (gug)", () => {
		assert.equal(p.parse("Ester 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Est 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (gug)", () => {
		const samples = [
			"Ester 1:1",
			"Est 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (gug)", () => {
		assert.equal(p.parse("Job 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (gug)", () => {
		const samples = [
			"Job 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (gug)", () => {
		assert.equal(p.parse("Salmokuéra 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Salmos 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Sal 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Salmo 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (gug)", () => {
		const samples = [
			"Salmokuéra 1:1",
			"Salmos 1:1",
			"Sal 1:1",
			"Salmo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (gug)", () => {
		assert.equal(p.parse("Proverbios 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Provérbios 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Pr 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (gug)", () => {
		const samples = [
			"Proverbios 1:1",
			"Provérbios 1:1",
			"Pr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (gug)", () => {
		assert.equal(p.parse("Eclesiastés 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eclesiástes 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ec 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (gug)", () => {
		const samples = [
			"Eclesiastés 1:1",
			"Eclesiástes 1:1",
			"Ec 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (gug)", () => {
		assert.equal(p.parse("Cantar de los cantáres 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Cantares 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Cnt 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (gug)", () => {
		const samples = [
			"Cantar de los cantáres 1:1",
			"Cantares 1:1",
			"Cnt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (gug)", () => {
		assert.equal(p.parse("Jeremías 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (gug)", () => {
		const samples = [
			"Jeremías 1:1",
			"Jer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (gug)", () => {
		assert.equal(p.parse("Ezequiel 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ez 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (gug)", () => {
		const samples = [
			"Ezequiel 1:1",
			"Ez 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (gug)", () => {
		assert.equal(p.parse("Daniel 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dn 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (gug)", () => {
		const samples = [
			"Daniel 1:1",
			"Dn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (gug)", () => {
		assert.equal(p.parse("Oseas 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Oséas 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Os 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (gug)", () => {
		const samples = [
			"Oseas 1:1",
			"Oséas 1:1",
			"Os 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (gug)", () => {
		assert.equal(p.parse("Joel 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Jl 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (gug)", () => {
		const samples = [
			"Joel 1:1",
			"Jl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (gug)", () => {
		assert.equal(p.parse("Amos 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amós 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Am 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (gug)", () => {
		const samples = [
			"Amos 1:1",
			"Amós 1:1",
			"Am 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (gug)", () => {
		assert.equal(p.parse("Abdías 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Abd 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (gug)", () => {
		const samples = [
			"Abdías 1:1",
			"Abd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (gug)", () => {
		assert.equal(p.parse("Jonas 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jonás 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jon 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (gug)", () => {
		const samples = [
			"Jonas 1:1",
			"Jonás 1:1",
			"Jon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (gug)", () => {
		assert.equal(p.parse("Miqueas 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Miquéas 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Miq 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (gug)", () => {
		const samples = [
			"Miqueas 1:1",
			"Miquéas 1:1",
			"Miq 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (gug)", () => {
		assert.equal(p.parse("Nahum 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nahúm 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (gug)", () => {
		const samples = [
			"Nahum 1:1",
			"Nahúm 1:1",
			"Nah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (gug)", () => {
		assert.equal(p.parse("Habacuc 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (gug)", () => {
		const samples = [
			"Habacuc 1:1",
			"Hab 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (gug)", () => {
		assert.equal(p.parse("Sofonías 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sof 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (gug)", () => {
		const samples = [
			"Sofonías 1:1",
			"Sof 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (gug)", () => {
		assert.equal(p.parse("Hagéo 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Ageo 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Ag 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (gug)", () => {
		const samples = [
			"Hagéo 1:1",
			"Ageo 1:1",
			"Ag 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (gug)", () => {
		assert.equal(p.parse("Zacarías 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zac 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (gug)", () => {
		const samples = [
			"Zacarías 1:1",
			"Zac 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (gug)", () => {
		assert.equal(p.parse("Malaquías 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (gug)", () => {
		const samples = [
			"Malaquías 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (gug)", () => {
		assert.equal(p.parse("San Mateo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matéo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mt 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (gug)", () => {
		const samples = [
			"San Mateo 1:1",
			"Matéo 1:1",
			"Mat 1:1",
			"Mt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (gug)", () => {
		assert.equal(p.parse("San Marcos 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Márcos 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Marc 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mc 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (gug)", () => {
		const samples = [
			"San Marcos 1:1",
			"Márcos 1:1",
			"Marc 1:1",
			"Mc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (gug)", () => {
		assert.equal(p.parse("San Lucas 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lúcas 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luc 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lc 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (gug)", () => {
		const samples = [
			"San Lucas 1:1",
			"Lúcas 1:1",
			"Luc 1:1",
			"Lc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (gug)", () => {
		assert.equal(p.parse("1Juan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Juan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 J 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Juan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. J 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (gug)", () => {
		const samples = [
			"1Juan 1:1",
			"1 Juan 1:1",
			"1 J 1:1",
			"1. Juan 1:1",
			"1. J 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (gug)", () => {
		assert.equal(p.parse("2Juan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Juan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 J 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Juan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. J 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (gug)", () => {
		const samples = [
			"2Juan 1:1",
			"2 Juan 1:1",
			"2 J 1:1",
			"2. Juan 1:1",
			"2. J 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (gug)", () => {
		assert.equal(p.parse("3 Juan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Juan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 J 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (gug)", () => {
		const samples = [
			"3 Juan 1:1",
			"3Juan 1:1",
			"3 J 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (gug)", () => {
		assert.equal(p.parse("San Juan 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Juan 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jn 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (gug)", () => {
		const samples = [
			"San Juan 1:1",
			"Juan 1:1",
			"Jn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (gug)", () => {
		assert.equal(p.parse("Apostolkuéra 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Rembiapocue 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Hechos 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Hch 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Rem 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (gug)", () => {
		const samples = [
			"Apostolkuéra 1:1",
			"Rembiapocue 1:1",
			"Hechos 1:1",
			"Hch 1:1",
			"Rem 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (gug)", () => {
		assert.equal(p.parse("Romaýguape Guare 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Romayguakuérape 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Romanos 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Ro 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (gug)", () => {
		const samples = [
			"Romaýguape Guare 1:1",
			"Romayguakuérape 1:1",
			"Romanos 1:1",
			"Rom 1:1",
			"Ro 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (gug)", () => {
		assert.equal(p.parse("1 Corintoyguakuérape 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Corintoýgua 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Corintios 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Co 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Corintoyguakuérape 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Corintoýgua 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Corintios 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Co 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Cor 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (gug)", () => {
		const samples = [
			"1 Corintoyguakuérape 1:1",
			"1 Corintoýgua 1:1",
			"1 Corintios 1:1",
			"1 Co 1:1",
			"1. Corintoyguakuérape 1:1",
			"1. Corintoýgua 1:1",
			"1. Corintios 1:1",
			"1. Co 1:1",
			"1Cor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (gug)", () => {
		assert.equal(p.parse("2 Corintoyguakuérape 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Corintoýgua 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Corintios 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Co 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Corintoyguakuérape 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Corintoýgua 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Corintios 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Co 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Cor 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (gug)", () => {
		const samples = [
			"2 Corintoyguakuérape 1:1",
			"2 Corintoýgua 1:1",
			"2 Corintios 1:1",
			"2 Co 1:1",
			"2. Corintoyguakuérape 1:1",
			"2. Corintoýgua 1:1",
			"2. Corintios 1:1",
			"2. Co 1:1",
			"2Cor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (gug)", () => {
		assert.equal(p.parse("Colosayguakuérape 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Colosseýgua 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Colosenses 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Col 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (gug)", () => {
		const samples = [
			"Colosayguakuérape 1:1",
			"Colosseýgua 1:1",
			"Colosenses 1:1",
			"Col 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (gug)", () => {
		assert.equal(p.parse("Galaciayguakuérape 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Galaciaýgua 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gálatas 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gl 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (gug)", () => {
		const samples = [
			"Galaciayguakuérape 1:1",
			"Galaciaýgua 1:1",
			"Gálatas 1:1",
			"Gal 1:1",
			"Gl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (gug)", () => {
		assert.equal(p.parse("Efesoyguakuérape 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efesoýgua 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efesios 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efes 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ef 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (gug)", () => {
		const samples = [
			"Efesoyguakuérape 1:1",
			"Efesoýgua 1:1",
			"Efesios 1:1",
			"Efes 1:1",
			"Ef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (gug)", () => {
		assert.equal(p.parse("Filipoyguakuérape 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filiposýgua 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filipenses 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filip 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fil 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Flp 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (gug)", () => {
		const samples = [
			"Filipoyguakuérape 1:1",
			"Filiposýgua 1:1",
			"Filipenses 1:1",
			"Filip 1:1",
			"Fil 1:1",
			"Flp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (gug)", () => {
		assert.equal(p.parse("1 Tesalonicayguakuérape 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tesalonicenses 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Teselónicaýgua 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Ts 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesalonicayguakuérape 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesalonicenses 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Teselónicaýgua 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Ts 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Tes 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (gug)", () => {
		const samples = [
			"1 Tesalonicayguakuérape 1:1",
			"1 Tesalonicenses 1:1",
			"1 Teselónicaýgua 1:1",
			"1 Ts 1:1",
			"1. Tesalonicayguakuérape 1:1",
			"1. Tesalonicenses 1:1",
			"1. Teselónicaýgua 1:1",
			"1. Ts 1:1",
			"1Tes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (gug)", () => {
		assert.equal(p.parse("2 Tesalonicayguakuérape 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tesalónicaýgua 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tesalonicenses 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Ts 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesalonicayguakuérape 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesalónicaýgua 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesalonicenses 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Ts 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Tes 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (gug)", () => {
		const samples = [
			"2 Tesalonicayguakuérape 1:1",
			"2 Tesalónicaýgua 1:1",
			"2 Tesalonicenses 1:1",
			"2 Ts 1:1",
			"2. Tesalonicayguakuérape 1:1",
			"2. Tesalónicaýgua 1:1",
			"2. Tesalonicenses 1:1",
			"2. Ts 1:1",
			"2Tes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (gug)", () => {
		assert.equal(p.parse("1 Timotéope 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tit 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Ti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timotéope 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tit 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Ti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (gug)", () => {
		const samples = [
			"1 Timotéope 1:1",
			"1 Timoteo 1:1",
			"1 Tit 1:1",
			"1 Ti 1:1",
			"1. Timotéope 1:1",
			"1. Timoteo 1:1",
			"1. Tit 1:1",
			"1. Ti 1:1",
			"1Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (gug)", () => {
		assert.equal(p.parse("2 Timotéope 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tit 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Ti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timotéope 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tit 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Ti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (gug)", () => {
		const samples = [
			"2 Timotéope 1:1",
			"2 Timoteo 1:1",
			"2 Tit 1:1",
			"2 Ti 1:1",
			"2. Timotéope 1:1",
			"2. Timoteo 1:1",
			"2. Tit 1:1",
			"2. Ti 1:1",
			"2Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (gug)", () => {
		assert.equal(p.parse("Títope 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tito 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (gug)", () => {
		const samples = [
			"Títope 1:1",
			"Tito 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (gug)", () => {
		assert.equal(p.parse("Filemónpe 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filemon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filemón 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filem 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Flm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (gug)", () => {
		const samples = [
			"Filemónpe 1:1",
			"Filemon 1:1",
			"Filemón 1:1",
			"Filem 1:1",
			"Flm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (gug)", () => {
		assert.equal(p.parse("Hebreoyguakuérape 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hebreocuera 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hebreos 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (gug)", () => {
		const samples = [
			"Hebreoyguakuérape 1:1",
			"Hebreocuera 1:1",
			"Hebreos 1:1",
			"Heb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (gug)", () => {
		assert.equal(p.parse("Santiago 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Tiágo 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Sant 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Stg 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (gug)", () => {
		const samples = [
			"Santiago 1:1",
			"Tiágo 1:1",
			"Sant 1:1",
			"Stg 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (gug)", () => {
		assert.equal(p.parse("1 Pedro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pédro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 P 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pedro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pédro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. P 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Ped 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (gug)", () => {
		const samples = [
			"1 Pedro 1:1",
			"1 Pédro 1:1",
			"1 P 1:1",
			"1. Pedro 1:1",
			"1. Pédro 1:1",
			"1. P 1:1",
			"1Ped 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (gug)", () => {
		assert.equal(p.parse("2 Pedro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pédro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 P 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pedro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pédro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. P 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Ped 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (gug)", () => {
		const samples = [
			"2 Pedro 1:1",
			"2 Pédro 1:1",
			"2 P 1:1",
			"2. Pedro 1:1",
			"2. Pédro 1:1",
			"2. P 1:1",
			"2Ped 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (gug)", () => {
		assert.equal(p.parse("San Judas 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Judas 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Júdas 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jud 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (gug)", () => {
		const samples = [
			"San Judas 1:1",
			"Judas 1:1",
			"Júdas 1:1",
			"Jud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (gug)", () => {
		assert.equal(p.parse("Tobit 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tob 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (gug)", () => {
		const samples = [
			"Tobit 1:1",
			"Tob 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (gug)", () => {
		assert.equal(p.parse("Judit 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Jdt 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (gug)", () => {
		const samples = [
			"Judit 1:1",
			"Jdt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (gug)", () => {
		assert.equal(p.parse("Baruc 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Bar 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (gug)", () => {
		const samples = [
			"Baruc 1:1",
			"Bar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (gug)", () => {
		assert.equal(p.parse("1 Macabeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Mac 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Macabeos 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Mac 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (gug)", () => {
		const samples = [
			"1 Macabeos 1:1",
			"1 Mac 1:1",
			"1. Macabeos 1:1",
			"1. Mac 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (gug)", () => {
		assert.equal(p.parse("2 Macabeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Mac 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Macabeos 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Mac 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (gug)", () => {
		const samples = [
			"2 Macabeos 1:1",
			"2 Mac 1:1",
			"2. Macabeos 1:1",
			"2. Mac 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (gug)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (gug)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Juan - 3 Juan").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Juan – 3 Juan").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Juan — 3 Juan").osis(), "1John.1-3John.1");
	});
});
