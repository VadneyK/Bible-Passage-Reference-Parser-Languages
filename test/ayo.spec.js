import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/ayo.js";

describe("Localized book Gen (ayo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (ayo)", () => {
		assert.equal(p.parse("Génesis 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (ayo)", () => {
		const samples = [
			"Génesis 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (ayo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (ayo)", () => {
		assert.equal(p.parse("Éxodo 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (ayo)", () => {
		const samples = [
			"Éxodo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (ayo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (ayo)", () => {
		assert.equal(p.parse("Números 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (ayo)", () => {
		const samples = [
			"Números 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (ayo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (ayo)", () => {
		assert.equal(p.parse("Apocalípsis 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (ayo)", () => {
		const samples = [
			"Apocalípsis 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (ayo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (ayo)", () => {
		assert.equal(p.parse("Deuteronómio 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (ayo)", () => {
		const samples = [
			"Deuteronómio 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (ayo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (ayo)", () => {
		assert.equal(p.parse("Josué 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (ayo)", () => {
		const samples = [
			"Josué 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (ayo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (ayo)", () => {
		assert.equal(p.parse("Juéces 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (ayo)", () => {
		const samples = [
			"Juéces 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (ayo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (ayo)", () => {
		assert.equal(p.parse("Rut 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (ayo)", () => {
		const samples = [
			"Rut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (ayo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (ayo)", () => {
		assert.equal(p.parse("Isaías 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (ayo)", () => {
		const samples = [
			"Isaías 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (ayo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (ayo)", () => {
		assert.equal(p.parse("1 Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Samuel 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (ayo)", () => {
		const samples = [
			"1 Samuel 1:1",
			"1. Samuel 1:1",
			"1Samuel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (ayo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (ayo)", () => {
		assert.equal(p.parse("2 Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Samuel 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (ayo)", () => {
		const samples = [
			"2 Samuel 1:1",
			"2. Samuel 1:1",
			"2Samuel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (ayo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (ayo)", () => {
		assert.equal(p.parse("1 Reyes 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Reyes 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Reyes 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (ayo)", () => {
		const samples = [
			"1 Reyes 1:1",
			"1. Reyes 1:1",
			"1Reyes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (ayo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (ayo)", () => {
		assert.equal(p.parse("2 Reyes 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Reyes 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Reyes 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (ayo)", () => {
		const samples = [
			"2 Reyes 1:1",
			"2. Reyes 1:1",
			"2Reyes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (ayo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (ayo)", () => {
		assert.equal(p.parse("Ésdras 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (ayo)", () => {
		const samples = [
			"Ésdras 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (ayo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (ayo)", () => {
		assert.equal(p.parse("Nehemías 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (ayo)", () => {
		const samples = [
			"Nehemías 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (ayo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (ayo)", () => {
		assert.equal(p.parse("Ester 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (ayo)", () => {
		const samples = [
			"Ester 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (ayo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (ayo)", () => {
		assert.equal(p.parse("Sálmos 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Sálmo 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (ayo)", () => {
		const samples = [
			"Sálmos 1:1",
			"Sálmo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (ayo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (ayo)", () => {
		assert.equal(p.parse("Provérbios 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (ayo)", () => {
		const samples = [
			"Provérbios 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (ayo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (ayo)", () => {
		assert.equal(p.parse("Daniel 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (ayo)", () => {
		const samples = [
			"Daniel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (ayo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (ayo)", () => {
		assert.equal(p.parse("Oseas 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (ayo)", () => {
		const samples = [
			"Oseas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (ayo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (ayo)", () => {
		assert.equal(p.parse("Jonás 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (ayo)", () => {
		const samples = [
			"Jonás 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (ayo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (ayo)", () => {
		assert.equal(p.parse("Miqueas 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (ayo)", () => {
		const samples = [
			"Miqueas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (ayo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (ayo)", () => {
		assert.equal(p.parse("Zacarías 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (ayo)", () => {
		const samples = [
			"Zacarías 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (ayo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (ayo)", () => {
		assert.equal(p.parse("Malaquías 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (ayo)", () => {
		const samples = [
			"Malaquías 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (ayo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (ayo)", () => {
		assert.equal(p.parse("Matéo 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (ayo)", () => {
		const samples = [
			"Matéo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (ayo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (ayo)", () => {
		assert.equal(p.parse("Márcos 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (ayo)", () => {
		const samples = [
			"Márcos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (ayo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (ayo)", () => {
		assert.equal(p.parse("Lúcas 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (ayo)", () => {
		const samples = [
			"Lúcas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (ayo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (ayo)", () => {
		assert.equal(p.parse("1Juan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Juan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Juan 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (ayo)", () => {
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
describe("Localized book 2John (ayo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (ayo)", () => {
		assert.equal(p.parse("2Juan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Juan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Juan 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (ayo)", () => {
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
describe("Localized book 3John (ayo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (ayo)", () => {
		assert.equal(p.parse("3 Juan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Juan 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (ayo)", () => {
		const samples = [
			"3 Juan 1:1",
			"3Juan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (ayo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (ayo)", () => {
		assert.equal(p.parse("Juan 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (ayo)", () => {
		const samples = [
			"Juan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (ayo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (ayo)", () => {
		assert.equal(p.parse("Héchos 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (ayo)", () => {
		const samples = [
			"Héchos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (ayo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (ayo)", () => {
		assert.equal(p.parse("Romános 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (ayo)", () => {
		const samples = [
			"Romános 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (ayo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (ayo)", () => {
		assert.equal(p.parse("1 Coríntios 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Coríntios 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Coríntios 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (ayo)", () => {
		const samples = [
			"1 Coríntios 1:1",
			"1. Coríntios 1:1",
			"1Coríntios 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (ayo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (ayo)", () => {
		assert.equal(p.parse("2 Coríntios 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Coríntios 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Coríntios 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (ayo)", () => {
		const samples = [
			"2 Coríntios 1:1",
			"2. Coríntios 1:1",
			"2Coríntios 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (ayo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (ayo)", () => {
		assert.equal(p.parse("Colosénses 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (ayo)", () => {
		const samples = [
			"Colosénses 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (ayo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (ayo)", () => {
		assert.equal(p.parse("Gálatas 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (ayo)", () => {
		const samples = [
			"Gálatas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (ayo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (ayo)", () => {
		assert.equal(p.parse("Efésios 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (ayo)", () => {
		const samples = [
			"Efésios 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (ayo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (ayo)", () => {
		assert.equal(p.parse("Filipénses 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (ayo)", () => {
		const samples = [
			"Filipénses 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (ayo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (ayo)", () => {
		assert.equal(p.parse("1 Tesalonicénses 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesalonicénses 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Tesalonicénses 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (ayo)", () => {
		const samples = [
			"1 Tesalonicénses 1:1",
			"1. Tesalonicénses 1:1",
			"1Tesalonicénses 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (ayo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (ayo)", () => {
		assert.equal(p.parse("2 Tesalonicénses 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesalonicénses 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Tesalonicénses 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (ayo)", () => {
		const samples = [
			"2 Tesalonicénses 1:1",
			"2. Tesalonicénses 1:1",
			"2Tesalonicénses 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (ayo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (ayo)", () => {
		assert.equal(p.parse("1 Timotéo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timotéo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Timotéo 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (ayo)", () => {
		const samples = [
			"1 Timotéo 1:1",
			"1. Timotéo 1:1",
			"1Timotéo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (ayo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (ayo)", () => {
		assert.equal(p.parse("2 Timotéo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timotéo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Timotéo 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (ayo)", () => {
		const samples = [
			"2 Timotéo 1:1",
			"2. Timotéo 1:1",
			"2Timotéo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (ayo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (ayo)", () => {
		assert.equal(p.parse("Títo 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (ayo)", () => {
		const samples = [
			"Títo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (ayo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (ayo)", () => {
		assert.equal(p.parse("Filemón 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (ayo)", () => {
		const samples = [
			"Filemón 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (ayo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (ayo)", () => {
		assert.equal(p.parse("Hebréos 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (ayo)", () => {
		const samples = [
			"Hebréos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (ayo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (ayo)", () => {
		assert.equal(p.parse("Santiágo 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (ayo)", () => {
		const samples = [
			"Santiágo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (ayo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (ayo)", () => {
		assert.equal(p.parse("1 Pédro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pédro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pédro 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (ayo)", () => {
		const samples = [
			"1 Pédro 1:1",
			"1. Pédro 1:1",
			"1Pédro 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (ayo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (ayo)", () => {
		assert.equal(p.parse("2 Pédro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pédro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pedro 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (ayo)", () => {
		const samples = [
			"2 Pédro 1:1",
			"2. Pédro 1:1",
			"2Pedro 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (ayo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (ayo)", () => {
		assert.equal(p.parse("Júdas 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (ayo)", () => {
		const samples = [
			"Júdas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (ayo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (ayo)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Juan - 3 Juan").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Juan – 3 Juan").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Juan — 3 Juan").osis(), "1John.1-3John.1");
	});
});
