import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/sps.js";

describe("Localized book Gen (sps)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (sps)", () => {
		assert.equal(p.parse("Jenesis 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Jen 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (sps)", () => {
		const samples = [
			"Jenesis 1:1",
			"Jen 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (sps)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (sps)", () => {
		assert.equal(p.parse("Vegiaun Tapokaa 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Vt 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (sps)", () => {
		const samples = [
			"Vegiaun Tapokaa 1:1",
			"Vt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (sps)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (sps)", () => {
		assert.equal(p.parse("Josua 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Jos 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (sps)", () => {
		const samples = [
			"Josua 1:1",
			"Jos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (sps)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (sps)", () => {
		assert.equal(p.parse("Matiu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mt 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (sps)", () => {
		const samples = [
			"Matiu 1:1",
			"Mt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (sps)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (sps)", () => {
		assert.equal(p.parse("Mak 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mk 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (sps)", () => {
		const samples = [
			"Mak 1:1",
			"Mk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (sps)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (sps)", () => {
		assert.equal(p.parse("Luke 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (sps)", () => {
		const samples = [
			"Luke 1:1",
			"Lk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (sps)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (sps)", () => {
		assert.equal(p.parse("1Jn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Jon 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jon 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Vaamuan Jon 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Vaamuan. Jon 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (sps)", () => {
		const samples = [
			"1Jn 1:1",
			"1 Jon 1:1",
			"1. Jon 1:1",
			"Vaamuan Jon 1:1",
			"Vaamuan. Jon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (sps)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (sps)", () => {
		assert.equal(p.parse("2Jn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Jon 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jon 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Fafuan Jon 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Fafuan. Jon 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (sps)", () => {
		const samples = [
			"2Jn 1:1",
			"2 Jon 1:1",
			"2. Jon 1:1",
			"Fafuan Jon 1:1",
			"Fafuan. Jon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (sps)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (sps)", () => {
		assert.equal(p.parse("Fafofopis Jon 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Jn 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (sps)", () => {
		const samples = [
			"Fafofopis Jon 1:1",
			"3Jn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (sps)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (sps)", () => {
		assert.equal(p.parse("Jon 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jn 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (sps)", () => {
		const samples = [
			"Jon 1:1",
			"Jn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (sps)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (sps)", () => {
		assert.equal(p.parse("Binun Tan Amaraav 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Am 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (sps)", () => {
		const samples = [
			"Binun Tan Amaraav 1:1",
			"Am 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (sps)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (sps)", () => {
		assert.equal(p.parse("Roum 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rm 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (sps)", () => {
		const samples = [
			"Roum 1:1",
			"Rm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (sps)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (sps)", () => {
		assert.equal(p.parse("1 Korin 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korin 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Vaamuan Korin 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Vaamuan. Korin 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Ko 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (sps)", () => {
		const samples = [
			"1 Korin 1:1",
			"1. Korin 1:1",
			"Vaamuan Korin 1:1",
			"Vaamuan. Korin 1:1",
			"1Ko 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (sps)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (sps)", () => {
		assert.equal(p.parse("2 Korin 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korin 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Fafuan Korin 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Fafuan. Korin 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Ko 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (sps)", () => {
		const samples = [
			"2 Korin 1:1",
			"2. Korin 1:1",
			"Fafuan Korin 1:1",
			"Fafuan. Korin 1:1",
			"2Ko 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (sps)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (sps)", () => {
		assert.equal(p.parse("Kolosi 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (sps)", () => {
		const samples = [
			"Kolosi 1:1",
			"Kol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (sps)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (sps)", () => {
		assert.equal(p.parse("Galesia 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Ga 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (sps)", () => {
		const samples = [
			"Galesia 1:1",
			"Ga 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (sps)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (sps)", () => {
		assert.equal(p.parse("Efeses 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ef 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (sps)", () => {
		const samples = [
			"Efeses 1:1",
			"Ef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (sps)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (sps)", () => {
		assert.equal(p.parse("Filipai 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fp 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (sps)", () => {
		const samples = [
			"Filipai 1:1",
			"Fp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (sps)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (sps)", () => {
		assert.equal(p.parse("1 Tesalonaika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesalonaika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Vaamuan Tesalonaika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Vaamuan. Tesalonaika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Te 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (sps)", () => {
		const samples = [
			"1 Tesalonaika 1:1",
			"1. Tesalonaika 1:1",
			"Vaamuan Tesalonaika 1:1",
			"Vaamuan. Tesalonaika 1:1",
			"1Te 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (sps)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (sps)", () => {
		assert.equal(p.parse("2 Tesalonaika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesalonaika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Fafuan Tesalonaika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Fafuan. Tesalonaika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Te 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (sps)", () => {
		const samples = [
			"2 Tesalonaika 1:1",
			"2. Tesalonaika 1:1",
			"Fafuan Tesalonaika 1:1",
			"Fafuan. Tesalonaika 1:1",
			"2Te 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (sps)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (sps)", () => {
		assert.equal(p.parse("1 Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Vaamuan Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Vaamuan. Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Ti 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (sps)", () => {
		const samples = [
			"1 Timoti 1:1",
			"1. Timoti 1:1",
			"Vaamuan Timoti 1:1",
			"Vaamuan. Timoti 1:1",
			"1Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (sps)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (sps)", () => {
		assert.equal(p.parse("2 Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Fafuan Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Fafuan. Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Ti 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (sps)", () => {
		const samples = [
			"2 Timoti 1:1",
			"2. Timoti 1:1",
			"Fafuan Timoti 1:1",
			"Fafuan. Timoti 1:1",
			"2Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (sps)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (sps)", () => {
		assert.equal(p.parse("Taitus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tai 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (sps)", () => {
		const samples = [
			"Taitus 1:1",
			"Tai 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (sps)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (sps)", () => {
		assert.equal(p.parse("Filimon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Fm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (sps)", () => {
		const samples = [
			"Filimon 1:1",
			"Fm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (sps)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (sps)", () => {
		assert.equal(p.parse("Hiburu 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hi 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (sps)", () => {
		const samples = [
			"Hiburu 1:1",
			"Hi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (sps)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (sps)", () => {
		assert.equal(p.parse("Jemis 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Je 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (sps)", () => {
		const samples = [
			"Jemis 1:1",
			"Je 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (sps)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (sps)", () => {
		assert.equal(p.parse("1 Pita 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pita 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Vaamuan Pita 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Vaamuan. Pita 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pi 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (sps)", () => {
		const samples = [
			"1 Pita 1:1",
			"1. Pita 1:1",
			"Vaamuan Pita 1:1",
			"Vaamuan. Pita 1:1",
			"1Pi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (sps)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (sps)", () => {
		assert.equal(p.parse("2 Pita 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pita 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Fafuan Pita 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Fafuan. Pita 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pi 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (sps)", () => {
		const samples = [
			"2 Pita 1:1",
			"2. Pita 1:1",
			"Fafuan Pita 1:1",
			"Fafuan. Pita 1:1",
			"2Pi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (sps)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (sps)", () => {
		assert.equal(p.parse("Jut 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (sps)", () => {
		const samples = [
			"Jut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (sps)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (sps)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Jn - Fafofopis Jon").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Jn – Fafofopis Jon").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Jn — Fafofopis Jon").osis(), "1John.1-3John.1");
	});
});
