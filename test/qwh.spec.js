import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/qwh.js";

describe("Localized book Gen (qwh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (qwh)", () => {
		assert.equal(p.parse("Génesis 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gén. 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (qwh)", () => {
		const samples = [
			"Génesis 1:1",
			"Gén. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (qwh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (qwh)", () => {
		assert.equal(p.parse("Éxodo 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Éxo. 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (qwh)", () => {
		const samples = [
			"Éxodo 1:1",
			"Éxo. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (qwh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (qwh)", () => {
		assert.equal(p.parse("Levítico 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lev. 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (qwh)", () => {
		const samples = [
			"Levítico 1:1",
			"Lev. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (qwh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (qwh)", () => {
		assert.equal(p.parse("Números 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Núm. 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (qwh)", () => {
		const samples = [
			"Números 1:1",
			"Núm. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (qwh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (qwh)", () => {
		assert.equal(p.parse("Lamentaciones 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Lam. 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (qwh)", () => {
		const samples = [
			"Lamentaciones 1:1",
			"Lam. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (qwh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (qwh)", () => {
		assert.equal(p.parse("Apocalípsis 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Apokalipsis 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Apoc. 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (qwh)", () => {
		const samples = [
			"Apocalípsis 1:1",
			"Apokalipsis 1:1",
			"Apoc. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (qwh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (qwh)", () => {
		assert.equal(p.parse("Deuteronomio 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deut. 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (qwh)", () => {
		const samples = [
			"Deuteronomio 1:1",
			"Deut. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (qwh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (qwh)", () => {
		assert.equal(p.parse("Josué 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Jos. 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (qwh)", () => {
		const samples = [
			"Josué 1:1",
			"Jos. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (qwh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (qwh)", () => {
		assert.equal(p.parse("Jueces 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Jue. 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (qwh)", () => {
		const samples = [
			"Jueces 1:1",
			"Jue. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (qwh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (qwh)", () => {
		assert.equal(p.parse("Rut 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (qwh)", () => {
		const samples = [
			"Rut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (qwh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (qwh)", () => {
		assert.equal(p.parse("Isaías 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isa. 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (qwh)", () => {
		const samples = [
			"Isaías 1:1",
			"Isa. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (qwh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (qwh)", () => {
		assert.equal(p.parse("1 Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sam. 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (qwh)", () => {
		const samples = [
			"1 Samuel 1:1",
			"1. Samuel 1:1",
			"1Sam. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (qwh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (qwh)", () => {
		assert.equal(p.parse("2 Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sam. 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (qwh)", () => {
		const samples = [
			"2 Samuel 1:1",
			"2. Samuel 1:1",
			"2Sam. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (qwh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (qwh)", () => {
		assert.equal(p.parse("1 Reyes 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Reyes 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Rey. 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (qwh)", () => {
		const samples = [
			"1 Reyes 1:1",
			"1. Reyes 1:1",
			"1Rey. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (qwh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (qwh)", () => {
		assert.equal(p.parse("2 Reyes 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Reyes 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Rey. 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (qwh)", () => {
		const samples = [
			"2 Reyes 1:1",
			"2. Reyes 1:1",
			"2Rey. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (qwh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (qwh)", () => {
		assert.equal(p.parse("1 Crónicas 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Crónicas 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Crón. 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (qwh)", () => {
		const samples = [
			"1 Crónicas 1:1",
			"1. Crónicas 1:1",
			"1Crón. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (qwh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (qwh)", () => {
		assert.equal(p.parse("2 Crónicas 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Crónicas 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Crón. 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (qwh)", () => {
		const samples = [
			"2 Crónicas 1:1",
			"2. Crónicas 1:1",
			"2Crón. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (qwh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (qwh)", () => {
		assert.equal(p.parse("Esdras 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Esd. 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (qwh)", () => {
		const samples = [
			"Esdras 1:1",
			"Esd. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (qwh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (qwh)", () => {
		assert.equal(p.parse("Nehemías 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh. 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (qwh)", () => {
		const samples = [
			"Nehemías 1:1",
			"Neh. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (qwh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (qwh)", () => {
		assert.equal(p.parse("Ester 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Est. 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (qwh)", () => {
		const samples = [
			"Ester 1:1",
			"Est. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (qwh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (qwh)", () => {
		assert.equal(p.parse("Job 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (qwh)", () => {
		const samples = [
			"Job 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (qwh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (qwh)", () => {
		assert.equal(p.parse("Salmo 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Sal. 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (qwh)", () => {
		const samples = [
			"Salmo 1:1",
			"Sal. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (qwh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (qwh)", () => {
		assert.equal(p.parse("Proverbios 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Prov. 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (qwh)", () => {
		const samples = [
			"Proverbios 1:1",
			"Prov. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (qwh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (qwh)", () => {
		assert.equal(p.parse("Eclesiastés 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ecl. 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (qwh)", () => {
		const samples = [
			"Eclesiastés 1:1",
			"Ecl. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (qwh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (qwh)", () => {
		assert.equal(p.parse("Cantares 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Cant. 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (qwh)", () => {
		const samples = [
			"Cantares 1:1",
			"Cant. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (qwh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (qwh)", () => {
		assert.equal(p.parse("Jeremías 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer. 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (qwh)", () => {
		const samples = [
			"Jeremías 1:1",
			"Jer. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (qwh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (qwh)", () => {
		assert.equal(p.parse("Ezequiel 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Eze. 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (qwh)", () => {
		const samples = [
			"Ezequiel 1:1",
			"Eze. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (qwh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (qwh)", () => {
		assert.equal(p.parse("Daniel 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan. 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (qwh)", () => {
		const samples = [
			"Daniel 1:1",
			"Dan. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (qwh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (qwh)", () => {
		assert.equal(p.parse("Oseas 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Ose. 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (qwh)", () => {
		const samples = [
			"Oseas 1:1",
			"Ose. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (qwh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (qwh)", () => {
		assert.equal(p.parse("Joel 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (qwh)", () => {
		const samples = [
			"Joel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (qwh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (qwh)", () => {
		assert.equal(p.parse("Amós 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (qwh)", () => {
		const samples = [
			"Amós 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (qwh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (qwh)", () => {
		assert.equal(p.parse("Abdías 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Abd. 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (qwh)", () => {
		const samples = [
			"Abdías 1:1",
			"Abd. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (qwh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (qwh)", () => {
		assert.equal(p.parse("Jonás 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jon. 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (qwh)", () => {
		const samples = [
			"Jonás 1:1",
			"Jon. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (qwh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (qwh)", () => {
		assert.equal(p.parse("Miqueas 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Miq. 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (qwh)", () => {
		const samples = [
			"Miqueas 1:1",
			"Miq. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (qwh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (qwh)", () => {
		assert.equal(p.parse("Nahum 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah. 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (qwh)", () => {
		const samples = [
			"Nahum 1:1",
			"Nah. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (qwh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (qwh)", () => {
		assert.equal(p.parse("Habacuc 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab. 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (qwh)", () => {
		const samples = [
			"Habacuc 1:1",
			"Hab. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (qwh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (qwh)", () => {
		assert.equal(p.parse("Sofonías 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sof. 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (qwh)", () => {
		const samples = [
			"Sofonías 1:1",
			"Sof. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (qwh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (qwh)", () => {
		assert.equal(p.parse("Hageo 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag. 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (qwh)", () => {
		const samples = [
			"Hageo 1:1",
			"Hag. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (qwh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (qwh)", () => {
		assert.equal(p.parse("Zacarías 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zac. 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (qwh)", () => {
		const samples = [
			"Zacarías 1:1",
			"Zac. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (qwh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (qwh)", () => {
		assert.equal(p.parse("Malaquías 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal. 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (qwh)", () => {
		const samples = [
			"Malaquías 1:1",
			"Mal. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (qwh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (qwh)", () => {
		assert.equal(p.parse("Mateo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat. 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (qwh)", () => {
		const samples = [
			"Mateo 1:1",
			"Mat. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (qwh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (qwh)", () => {
		assert.equal(p.parse("Marcos 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Markus 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mar. 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (qwh)", () => {
		const samples = [
			"Marcos 1:1",
			"Markus 1:1",
			"Mar. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (qwh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (qwh)", () => {
		assert.equal(p.parse("Lucas 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lukas 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luc. 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (qwh)", () => {
		const samples = [
			"Lucas 1:1",
			"Lukas 1:1",
			"Luc. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (qwh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (qwh)", () => {
		assert.equal(p.parse("1Juan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Juan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Juan 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (qwh)", () => {
		const samples = [
			"1Juan 1:1",
			"1 Juan 1:1",
			"1. Juan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (qwh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (qwh)", () => {
		assert.equal(p.parse("2Juan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Juan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Juan 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (qwh)", () => {
		const samples = [
			"2Juan 1:1",
			"2 Juan 1:1",
			"2. Juan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (qwh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (qwh)", () => {
		assert.equal(p.parse("3 Juan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Juan 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (qwh)", () => {
		const samples = [
			"3 Juan 1:1",
			"3Juan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (qwh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (qwh)", () => {
		assert.equal(p.parse("Juan 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (qwh)", () => {
		const samples = [
			"Juan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (qwh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (qwh)", () => {
		assert.equal(p.parse("Apostulkuna Rurayanqan Rureykuna 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Hechos 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Hech. 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (qwh)", () => {
		const samples = [
			"Apostulkuna Rurayanqan Rureykuna 1:1",
			"Hechos 1:1",
			"Hech. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (qwh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (qwh)", () => {
		assert.equal(p.parse("Romanukunaman 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Romanos 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom. 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (qwh)", () => {
		const samples = [
			"Romanukunaman 1:1",
			"Romanos 1:1",
			"Rom. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (qwh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (qwh)", () => {
		assert.equal(p.parse("1 Korintukunaman 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Corintios 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korintukunaman 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Corintios 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Cor. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (qwh)", () => {
		const samples = [
			"1 Korintukunaman 1:1",
			"1 Corintios 1:1",
			"1. Korintukunaman 1:1",
			"1. Corintios 1:1",
			"1Cor. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (qwh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (qwh)", () => {
		assert.equal(p.parse("2 Korintukunaman 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Corintios 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korintukunaman 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Corintios 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Cor. 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (qwh)", () => {
		const samples = [
			"2 Korintukunaman 1:1",
			"2 Corintios 1:1",
			"2. Korintukunaman 1:1",
			"2. Corintios 1:1",
			"2Cor. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (qwh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (qwh)", () => {
		assert.equal(p.parse("Kolosensikunaman 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Colosenses 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Col. 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (qwh)", () => {
		const samples = [
			"Kolosensikunaman 1:1",
			"Colosenses 1:1",
			"Col. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (qwh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (qwh)", () => {
		assert.equal(p.parse("Gálataskunaman 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gálatas 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gál. 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (qwh)", () => {
		const samples = [
			"Gálataskunaman 1:1",
			"Gálatas 1:1",
			"Gál. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (qwh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (qwh)", () => {
		assert.equal(p.parse("Efesukunaman 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efesios 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efe. 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (qwh)", () => {
		const samples = [
			"Efesukunaman 1:1",
			"Efesios 1:1",
			"Efe. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (qwh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (qwh)", () => {
		assert.equal(p.parse("Filipensikunaman 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filipenses 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fil. 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (qwh)", () => {
		const samples = [
			"Filipensikunaman 1:1",
			"Filipenses 1:1",
			"Fil. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (qwh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (qwh)", () => {
		assert.equal(p.parse("1 Tesalonisensikunaman 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tesalonicenses 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesalonisensikunaman 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesalonicenses 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Tes. 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (qwh)", () => {
		const samples = [
			"1 Tesalonisensikunaman 1:1",
			"1 Tesalonicenses 1:1",
			"1. Tesalonisensikunaman 1:1",
			"1. Tesalonicenses 1:1",
			"1Tes. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (qwh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (qwh)", () => {
		assert.equal(p.parse("2 Tesalonisensikunaman 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tesalonicenses 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesalonisensikunaman 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesalonicenses 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Tes. 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (qwh)", () => {
		const samples = [
			"2 Tesalonisensikunaman 1:1",
			"2 Tesalonicenses 1:1",
			"2. Tesalonisensikunaman 1:1",
			"2. Tesalonicenses 1:1",
			"2Tes. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (qwh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (qwh)", () => {
		assert.equal(p.parse("1 Timoteuman 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoteuman 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim. 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (qwh)", () => {
		const samples = [
			"1 Timoteuman 1:1",
			"1 Timoteo 1:1",
			"1. Timoteuman 1:1",
			"1. Timoteo 1:1",
			"1Tim. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (qwh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (qwh)", () => {
		assert.equal(p.parse("2 Timoteuman 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoteuman 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim. 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (qwh)", () => {
		const samples = [
			"2 Timoteuman 1:1",
			"2 Timoteo 1:1",
			"2. Timoteuman 1:1",
			"2. Timoteo 1:1",
			"2Tim. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (qwh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (qwh)", () => {
		assert.equal(p.parse("Tituman 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tito 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (qwh)", () => {
		const samples = [
			"Tituman 1:1",
			"Tito 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (qwh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (qwh)", () => {
		assert.equal(p.parse("Filemonman 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filemón 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Film. 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (qwh)", () => {
		const samples = [
			"Filemonman 1:1",
			"Filemón 1:1",
			"Film. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (qwh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (qwh)", () => {
		assert.equal(p.parse("Ebrewkunaman 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hebreos 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb. 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (qwh)", () => {
		const samples = [
			"Ebrewkunaman 1:1",
			"Hebreos 1:1",
			"Heb. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (qwh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (qwh)", () => {
		assert.equal(p.parse("Santyagupa Kartan 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Santiago 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Stg. 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (qwh)", () => {
		const samples = [
			"Santyagupa Kartan 1:1",
			"Santiago 1:1",
			"Stg. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (qwh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (qwh)", () => {
		assert.equal(p.parse("1 Pedro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pedru 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pedro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pedru 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Ped. 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (qwh)", () => {
		const samples = [
			"1 Pedro 1:1",
			"1 Pedru 1:1",
			"1. Pedro 1:1",
			"1. Pedru 1:1",
			"1Ped. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (qwh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (qwh)", () => {
		assert.equal(p.parse("2 Pedro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pedru 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pedro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pedru 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Ped. 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (qwh)", () => {
		const samples = [
			"2 Pedro 1:1",
			"2 Pedru 1:1",
			"2. Pedro 1:1",
			"2. Pedru 1:1",
			"2Ped. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (qwh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (qwh)", () => {
		assert.equal(p.parse("Judaspa Kartan 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Judas 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jud. 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (qwh)", () => {
		const samples = [
			"Judaspa Kartan 1:1",
			"Judas 1:1",
			"Jud. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (qwh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (qwh)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Juan - 3 Juan").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Juan – 3 Juan").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Juan — 3 Juan").osis(), "1John.1-3John.1");
	});
});
