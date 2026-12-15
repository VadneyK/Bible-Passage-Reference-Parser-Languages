import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/sja.js";

describe("Localized book Gen (sja)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (sja)", () => {
		assert.equal(p.parse("Génesis 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gen 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (sja)", () => {
		const samples = [
			"Génesis 1:1",
			"Gen 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (sja)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (sja)", () => {
		assert.equal(p.parse("Éxodo 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Éx 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (sja)", () => {
		const samples = [
			"Éxodo 1:1",
			"Éx 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (sja)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (sja)", () => {
		assert.equal(p.parse("Apocalipsis 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ap 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (sja)", () => {
		const samples = [
			"Apocalipsis 1:1",
			"Ap 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (sja)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (sja)", () => {
		assert.equal(p.parse("Jueces 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Jue 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (sja)", () => {
		const samples = [
			"Jueces 1:1",
			"Jue 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (sja)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (sja)", () => {
		assert.equal(p.parse("Rut 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (sja)", () => {
		const samples = [
			"Rut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (sja)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (sja)", () => {
		assert.equal(p.parse("1 Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sm 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sm 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (sja)", () => {
		const samples = [
			"1 Samuel 1:1",
			"1 Sm 1:1",
			"1. Samuel 1:1",
			"1. Sm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (sja)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (sja)", () => {
		assert.equal(p.parse("2 Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sm 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sm 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (sja)", () => {
		const samples = [
			"2 Samuel 1:1",
			"2 Sm 1:1",
			"2. Samuel 1:1",
			"2. Sm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (sja)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (sja)", () => {
		assert.equal(p.parse("Ester 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Est 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (sja)", () => {
		const samples = [
			"Ester 1:1",
			"Est 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (sja)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (sja)", () => {
		assert.equal(p.parse("Salmos 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Sal 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Salmo 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (sja)", () => {
		const samples = [
			"Salmos 1:1",
			"Sal 1:1",
			"Salmo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (sja)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (sja)", () => {
		assert.equal(p.parse("Proverbios 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Pro 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (sja)", () => {
		const samples = [
			"Proverbios 1:1",
			"Pro 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (sja)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (sja)", () => {
		assert.equal(p.parse("Daniel 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (sja)", () => {
		const samples = [
			"Daniel 1:1",
			"Dan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (sja)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (sja)", () => {
		assert.equal(p.parse("Jonás 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jon 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (sja)", () => {
		const samples = [
			"Jonás 1:1",
			"Jon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (sja)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (sja)", () => {
		assert.equal(p.parse("San Mateo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mateo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mt 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (sja)", () => {
		const samples = [
			"San Mateo 1:1",
			"Mateo 1:1",
			"Mt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (sja)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (sja)", () => {
		assert.equal(p.parse("San Marcos 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Marcos 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mr 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (sja)", () => {
		const samples = [
			"San Marcos 1:1",
			"Marcos 1:1",
			"Mr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (sja)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (sja)", () => {
		assert.equal(p.parse("San Lucas 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lucas 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lc 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (sja)", () => {
		const samples = [
			"San Lucas 1:1",
			"Lucas 1:1",
			"Lc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (sja)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (sja)", () => {
		assert.equal(p.parse("1 San Juan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Juan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Jn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. San Juan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Juan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jn 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (sja)", () => {
		const samples = [
			"1 San Juan 1:1",
			"1 Juan 1:1",
			"1 Jn 1:1",
			"1. San Juan 1:1",
			"1. Juan 1:1",
			"1. Jn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (sja)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (sja)", () => {
		assert.equal(p.parse("2 San Juan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Juan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Jn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. San Juan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Juan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jn 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (sja)", () => {
		const samples = [
			"2 San Juan 1:1",
			"2 Juan 1:1",
			"2 Jn 1:1",
			"2. San Juan 1:1",
			"2. Juan 1:1",
			"2. Jn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (sja)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (sja)", () => {
		assert.equal(p.parse("3 San Juan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Juan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Jn 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. San Juan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Juan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Jn 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (sja)", () => {
		const samples = [
			"3 San Juan 1:1",
			"3 Juan 1:1",
			"3 Jn 1:1",
			"3. San Juan 1:1",
			"3. Juan 1:1",
			"3. Jn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (sja)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (sja)", () => {
		assert.equal(p.parse("San Juan 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Juan 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jn 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (sja)", () => {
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
describe("Localized book Acts (sja)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (sja)", () => {
		assert.equal(p.parse("Hechos 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Hch 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (sja)", () => {
		const samples = [
			"Hechos 1:1",
			"Hch 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (sja)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (sja)", () => {
		assert.equal(p.parse("Romanos 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Ro 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (sja)", () => {
		const samples = [
			"Romanos 1:1",
			"Ro 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (sja)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (sja)", () => {
		assert.equal(p.parse("1 Corintios 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Co 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Corintios 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Co 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (sja)", () => {
		const samples = [
			"1 Corintios 1:1",
			"1 Co 1:1",
			"1. Corintios 1:1",
			"1. Co 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (sja)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (sja)", () => {
		assert.equal(p.parse("2 Corintios 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Co 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Corintios 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Co 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (sja)", () => {
		const samples = [
			"2 Corintios 1:1",
			"2 Co 1:1",
			"2. Corintios 1:1",
			"2. Co 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (sja)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (sja)", () => {
		assert.equal(p.parse("Colosenses 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Col 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (sja)", () => {
		const samples = [
			"Colosenses 1:1",
			"Col 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (sja)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (sja)", () => {
		assert.equal(p.parse("Gálatas 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gá 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (sja)", () => {
		const samples = [
			"Gálatas 1:1",
			"Gá 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (sja)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (sja)", () => {
		assert.equal(p.parse("Efesios 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ef 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (sja)", () => {
		const samples = [
			"Efesios 1:1",
			"Ef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (sja)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (sja)", () => {
		assert.equal(p.parse("Filipenses 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fil 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (sja)", () => {
		const samples = [
			"Filipenses 1:1",
			"Fil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (sja)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (sja)", () => {
		assert.equal(p.parse("1 Tesalonicenses 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Ts 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesalonicenses 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Ts 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (sja)", () => {
		const samples = [
			"1 Tesalonicenses 1:1",
			"1 Ts 1:1",
			"1. Tesalonicenses 1:1",
			"1. Ts 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (sja)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (sja)", () => {
		assert.equal(p.parse("2 Tesalonicenses 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Ts 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesalonicenses 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Ts 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (sja)", () => {
		const samples = [
			"2 Tesalonicenses 1:1",
			"2 Ts 1:1",
			"2. Tesalonicenses 1:1",
			"2. Ts 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (sja)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (sja)", () => {
		assert.equal(p.parse("1 Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Ti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Ti 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (sja)", () => {
		const samples = [
			"1 Timoteo 1:1",
			"1 Ti 1:1",
			"1. Timoteo 1:1",
			"1. Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (sja)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (sja)", () => {
		assert.equal(p.parse("2 Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Ti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Ti 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (sja)", () => {
		const samples = [
			"2 Timoteo 1:1",
			"2 Ti 1:1",
			"2. Timoteo 1:1",
			"2. Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (sja)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (sja)", () => {
		assert.equal(p.parse("Tito 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (sja)", () => {
		const samples = [
			"Tito 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (sja)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (sja)", () => {
		assert.equal(p.parse("Filemón 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Flm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (sja)", () => {
		const samples = [
			"Filemón 1:1",
			"Flm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (sja)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (sja)", () => {
		assert.equal(p.parse("Hebreos 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("He 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (sja)", () => {
		const samples = [
			"Hebreos 1:1",
			"Heb 1:1",
			"He 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (sja)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (sja)", () => {
		assert.equal(p.parse("Santiago 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Stg 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (sja)", () => {
		const samples = [
			"Santiago 1:1",
			"Stg 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (sja)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (sja)", () => {
		assert.equal(p.parse("1 San Pedro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pedro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 P 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. San Pedro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pedro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. P 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (sja)", () => {
		const samples = [
			"1 San Pedro 1:1",
			"1 Pedro 1:1",
			"1 P 1:1",
			"1. San Pedro 1:1",
			"1. Pedro 1:1",
			"1. P 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (sja)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (sja)", () => {
		assert.equal(p.parse("2 San Pedro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pedro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 P 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. San Pedro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pedro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. P 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (sja)", () => {
		const samples = [
			"2 San Pedro 1:1",
			"2 Pedro 1:1",
			"2 P 1:1",
			"2. San Pedro 1:1",
			"2. Pedro 1:1",
			"2. P 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (sja)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (sja)", () => {
		assert.equal(p.parse("San Judas 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Judas 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jud 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (sja)", () => {
		const samples = [
			"San Judas 1:1",
			"Judas 1:1",
			"Jud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (sja)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (sja)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 San Juan - 3 San Juan").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 San Juan – 3 San Juan").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 San Juan — 3 San Juan").osis(), "1John.1-3John.1");
	});
});
