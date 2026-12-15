import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/mim.js";

describe("Localized book Rev (mim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (mim)", () => {
		assert.equal(p.parse("Apocalipsis 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (mim)", () => {
		const samples = [
			"Apocalipsis 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (mim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (mim)", () => {
		assert.equal(p.parse("San Mateo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mt. 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (mim)", () => {
		const samples = [
			"San Mateo 1:1",
			"Mt. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (mim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (mim)", () => {
		assert.equal(p.parse("San Marcos 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mr. 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (mim)", () => {
		const samples = [
			"San Marcos 1:1",
			"Mr. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (mim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (mim)", () => {
		assert.equal(p.parse("San Lucas 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lc. 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (mim)", () => {
		const samples = [
			"San Lucas 1:1",
			"Lc. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (mim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (mim)", () => {
		assert.equal(p.parse("San Juan 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jn. 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (mim)", () => {
		const samples = [
			"San Juan 1:1",
			"Jn. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (mim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (mim)", () => {
		assert.equal(p.parse("1 Juan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Juan 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (mim)", () => {
		const samples = [
			"1 Juan 1:1",
			"1. Juan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (mim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (mim)", () => {
		assert.equal(p.parse("2 Juan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Juan 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (mim)", () => {
		const samples = [
			"2 Juan 1:1",
			"2. Juan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (mim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (mim)", () => {
		assert.equal(p.parse("3 Juan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Juan 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (mim)", () => {
		const samples = [
			"3 Juan 1:1",
			"3. Juan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (mim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (mim)", () => {
		assert.equal(p.parse("Hechos 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Hch. 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (mim)", () => {
		const samples = [
			"Hechos 1:1",
			"Hch. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (mim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (mim)", () => {
		assert.equal(p.parse("Romanos 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (mim)", () => {
		const samples = [
			"Romanos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (mim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (mim)", () => {
		assert.equal(p.parse("1 Corintios 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Co. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Corintios 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Co. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (mim)", () => {
		const samples = [
			"1 Corintios 1:1",
			"1 Co. 1:1",
			"1. Corintios 1:1",
			"1. Co. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (mim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (mim)", () => {
		assert.equal(p.parse("2 Corintios 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Corintios 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (mim)", () => {
		const samples = [
			"2 Corintios 1:1",
			"2. Corintios 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (mim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (mim)", () => {
		assert.equal(p.parse("Colosenses 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (mim)", () => {
		const samples = [
			"Colosenses 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (mim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (mim)", () => {
		assert.equal(p.parse("Gálatas 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (mim)", () => {
		const samples = [
			"Gálatas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (mim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (mim)", () => {
		assert.equal(p.parse("Efesios 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (mim)", () => {
		const samples = [
			"Efesios 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (mim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (mim)", () => {
		assert.equal(p.parse("Filipenses 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (mim)", () => {
		const samples = [
			"Filipenses 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (mim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (mim)", () => {
		assert.equal(p.parse("1 Tesalonicenses 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesalonicenses 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (mim)", () => {
		const samples = [
			"1 Tesalonicenses 1:1",
			"1. Tesalonicenses 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (mim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (mim)", () => {
		assert.equal(p.parse("2 Tesalonicenses 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesalonicenses 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (mim)", () => {
		const samples = [
			"2 Tesalonicenses 1:1",
			"2. Tesalonicenses 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (mim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (mim)", () => {
		assert.equal(p.parse("1 Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoteo 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (mim)", () => {
		const samples = [
			"1 Timoteo 1:1",
			"1. Timoteo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (mim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (mim)", () => {
		assert.equal(p.parse("2 Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoteo 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (mim)", () => {
		const samples = [
			"2 Timoteo 1:1",
			"2. Timoteo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (mim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (mim)", () => {
		assert.equal(p.parse("Tito 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (mim)", () => {
		const samples = [
			"Tito 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (mim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (mim)", () => {
		assert.equal(p.parse("Filemón 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (mim)", () => {
		const samples = [
			"Filemón 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (mim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (mim)", () => {
		assert.equal(p.parse("Hebreos 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (mim)", () => {
		const samples = [
			"Hebreos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (mim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (mim)", () => {
		assert.equal(p.parse("Santiago 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (mim)", () => {
		const samples = [
			"Santiago 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (mim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (mim)", () => {
		assert.equal(p.parse("1 Pedro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pedro 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (mim)", () => {
		const samples = [
			"1 Pedro 1:1",
			"1. Pedro 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (mim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (mim)", () => {
		assert.equal(p.parse("2 Pedro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pedro 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (mim)", () => {
		const samples = [
			"2 Pedro 1:1",
			"2. Pedro 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (mim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (mim)", () => {
		assert.equal(p.parse("Judas 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (mim)", () => {
		const samples = [
			"Judas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (mim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (mim)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Juan - 3 Juan").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Juan – 3 Juan").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Juan — 3 Juan").osis(), "1John.1-3John.1");
	});
});
