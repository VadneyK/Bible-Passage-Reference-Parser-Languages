import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/kno.js";

describe("Localized book Rev (kno)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (kno)", () => {
		assert.equal(p.parse("Ko Ɔ Nundenɛ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (kno)", () => {
		const samples = [
			"Ko Ɔ Nundenɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (kno)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (kno)", () => {
		assert.equal(p.parse("Matiu 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (kno)", () => {
		const samples = [
			"Matiu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (kno)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (kno)", () => {
		assert.equal(p.parse("Maki 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (kno)", () => {
		const samples = [
			"Maki 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (kno)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (kno)", () => {
		assert.equal(p.parse("Duku 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (kno)", () => {
		const samples = [
			"Duku 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (kno)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (kno)", () => {
		assert.equal(p.parse("1 Chɔn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Chɔn 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (kno)", () => {
		const samples = [
			"1 Chɔn 1:1",
			"1. Chɔn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (kno)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (kno)", () => {
		assert.equal(p.parse("2 Chɔn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Chɔn 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (kno)", () => {
		const samples = [
			"2 Chɔn 1:1",
			"2. Chɔn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (kno)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (kno)", () => {
		assert.equal(p.parse("3 Chɔn 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Chɔn 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (kno)", () => {
		const samples = [
			"3 Chɔn 1:1",
			"3. Chɔn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (kno)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (kno)", () => {
		assert.equal(p.parse("Chɔn 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (kno)", () => {
		const samples = [
			"Chɔn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (kno)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (kno)", () => {
		assert.equal(p.parse("Chisɔsi 'a Sɔ Mɔɛ Nu 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (kno)", () => {
		const samples = [
			"Chisɔsi 'a Sɔ Mɔɛ Nu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (kno)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (kno)", () => {
		assert.equal(p.parse("Gboo Domi Ko A 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Domi 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (kno)", () => {
		const samples = [
			"Gboo Domi Ko A 1:1",
			"Domi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (kno)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (kno)", () => {
		assert.equal(p.parse("Gboo Saa Kɔyindi Ko A 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kɔyindi 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kɔyindi 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (kno)", () => {
		const samples = [
			"Gboo Saa Kɔyindi Ko A 1:1",
			"1 Kɔyindi 1:1",
			"1. Kɔyindi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (kno)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (kno)", () => {
		assert.equal(p.parse("Gboo Fean Bɔɛ Kɔyindi Ko A 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kɔyindi 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kɔyindi 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (kno)", () => {
		const samples = [
			"Gboo Fean Bɔɛ Kɔyindi Ko A 1:1",
			"2 Kɔyindi 1:1",
			"2. Kɔyindi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (kno)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (kno)", () => {
		assert.equal(p.parse("Gboo Kɔdɔsai Ko A 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kɔdɔsai 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (kno)", () => {
		const samples = [
			"Gboo Kɔdɔsai Ko A 1:1",
			"Kɔdɔsai 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (kno)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (kno)", () => {
		assert.equal(p.parse("Gboo Kadesia Ko A 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Kadesia 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (kno)", () => {
		const samples = [
			"Gboo Kadesia Ko A 1:1",
			"Kadesia 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (kno)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (kno)", () => {
		assert.equal(p.parse("Gboo Ɛfisɔsi Ko A 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ɛfisɔsi 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (kno)", () => {
		const samples = [
			"Gboo Ɛfisɔsi Ko A 1:1",
			"Ɛfisɔsi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (kno)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (kno)", () => {
		assert.equal(p.parse("Gboo Fiipai Ko A 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fiipai 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (kno)", () => {
		const samples = [
			"Gboo Fiipai Ko A 1:1",
			"Fiipai 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (kno)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (kno)", () => {
		assert.equal(p.parse("Gboo Saa Tɛsadonika Ko A 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tɛsadonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tɛsadonika 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (kno)", () => {
		const samples = [
			"Gboo Saa Tɛsadonika Ko A 1:1",
			"1 Tɛsadonika 1:1",
			"1. Tɛsadonika 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (kno)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (kno)", () => {
		assert.equal(p.parse("Gboo Fean Bɔɛ Tɛsadonika Ko A 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tɛsadonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tɛsadonika 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (kno)", () => {
		const samples = [
			"Gboo Fean Bɔɛ Tɛsadonika Ko A 1:1",
			"2 Tɛsadonika 1:1",
			"2. Tɛsadonika 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (kno)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (kno)", () => {
		assert.equal(p.parse("1 Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoti 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (kno)", () => {
		const samples = [
			"1 Timoti 1:1",
			"1. Timoti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (kno)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (kno)", () => {
		assert.equal(p.parse("2 Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoti 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (kno)", () => {
		const samples = [
			"2 Timoti 1:1",
			"2. Timoti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (kno)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (kno)", () => {
		assert.equal(p.parse("Taitɔsi 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (kno)", () => {
		const samples = [
			"Taitɔsi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (kno)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (kno)", () => {
		assert.equal(p.parse("Fidemɔn 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (kno)", () => {
		const samples = [
			"Fidemɔn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (kno)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (kno)", () => {
		assert.equal(p.parse("Gboo Ibu Mɔɛ N Ko A 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (kno)", () => {
		const samples = [
			"Gboo Ibu Mɔɛ N Ko A 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (kno)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (kno)", () => {
		assert.equal(p.parse("Chimisi 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (kno)", () => {
		const samples = [
			"Chimisi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (kno)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (kno)", () => {
		assert.equal(p.parse("1 Pita 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pita 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (kno)", () => {
		const samples = [
			"1 Pita 1:1",
			"1. Pita 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (kno)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (kno)", () => {
		assert.equal(p.parse("2 Pita 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pita 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (kno)", () => {
		const samples = [
			"2 Pita 1:1",
			"2. Pita 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (kno)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (kno)", () => {
		assert.equal(p.parse("Chuda 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (kno)", () => {
		const samples = [
			"Chuda 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (kno)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (kno)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Chɔn - 3 Chɔn").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Chɔn – 3 Chɔn").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Chɔn — 3 Chɔn").osis(), "1John.1-3John.1");
	});
});
