import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/ssx.js";

describe("Localized book Gen (ssx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (ssx)", () => {
		assert.equal(p.parse("Kini Pieke 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (ssx)", () => {
		const samples = [
			"Kini Pieke 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (ssx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (ssx)", () => {
		assert.equal(p.parse("Peneme Yaeyekeeki 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (ssx)", () => {
		const samples = [
			"Peneme Yaeyekeeki 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (ssx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (ssx)", () => {
		assert.equal(p.parse("Ma꞉tiu 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (ssx)", () => {
		const samples = [
			"Ma꞉tiu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (ssx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (ssx)", () => {
		assert.equal(p.parse("Maka 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (ssx)", () => {
		const samples = [
			"Maka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (ssx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (ssx)", () => {
		assert.equal(p.parse("Luku 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (ssx)", () => {
		const samples = [
			"Luku 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (ssx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (ssx)", () => {
		assert.equal(p.parse("1 Dioni 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Dioni 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (ssx)", () => {
		const samples = [
			"1 Dioni 1:1",
			"1. Dioni 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (ssx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (ssx)", () => {
		assert.equal(p.parse("2 Dioni 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Dioni 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (ssx)", () => {
		const samples = [
			"2 Dioni 1:1",
			"2. Dioni 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (ssx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (ssx)", () => {
		assert.equal(p.parse("3 Dioni 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Dioni 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (ssx)", () => {
		const samples = [
			"3 Dioni 1:1",
			"3. Dioni 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (ssx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (ssx)", () => {
		assert.equal(p.parse("Dioni 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (ssx)", () => {
		const samples = [
			"Dioni 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (ssx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (ssx)", () => {
		assert.equal(p.parse("Aposolo 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (ssx)", () => {
		const samples = [
			"Aposolo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (ssx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (ssx)", () => {
		assert.equal(p.parse("Loma꞉ 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (ssx)", () => {
		const samples = [
			"Loma꞉ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (ssx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (ssx)", () => {
		assert.equal(p.parse("1 Kotindi 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kotindi 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (ssx)", () => {
		const samples = [
			"1 Kotindi 1:1",
			"1. Kotindi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (ssx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (ssx)", () => {
		assert.equal(p.parse("2 Kotindi 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kotindi 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (ssx)", () => {
		const samples = [
			"2 Kotindi 1:1",
			"2. Kotindi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (ssx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (ssx)", () => {
		assert.equal(p.parse("Kolosi 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (ssx)", () => {
		const samples = [
			"Kolosi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (ssx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (ssx)", () => {
		assert.equal(p.parse("Ka꞉leisia 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (ssx)", () => {
		const samples = [
			"Ka꞉leisia 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (ssx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (ssx)", () => {
		assert.equal(p.parse("Epesese 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (ssx)", () => {
		const samples = [
			"Epesese 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (ssx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (ssx)", () => {
		assert.equal(p.parse("Pilipai 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (ssx)", () => {
		const samples = [
			"Pilipai 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (ssx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (ssx)", () => {
		assert.equal(p.parse("1 Desalonaika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Desalonaika 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (ssx)", () => {
		const samples = [
			"1 Desalonaika 1:1",
			"1. Desalonaika 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (ssx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (ssx)", () => {
		assert.equal(p.parse("2 Desalonaika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Desalonaika 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (ssx)", () => {
		const samples = [
			"2 Desalonaika 1:1",
			"2. Desalonaika 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (ssx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (ssx)", () => {
		assert.equal(p.parse("1 Timodi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timodi 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (ssx)", () => {
		const samples = [
			"1 Timodi 1:1",
			"1. Timodi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (ssx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (ssx)", () => {
		assert.equal(p.parse("2 Timodi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timodi 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (ssx)", () => {
		const samples = [
			"2 Timodi 1:1",
			"2. Timodi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (ssx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (ssx)", () => {
		assert.equal(p.parse("Taitasi 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (ssx)", () => {
		const samples = [
			"Taitasi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (ssx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (ssx)", () => {
		assert.equal(p.parse("Pailimono 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (ssx)", () => {
		const samples = [
			"Pailimono 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (ssx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (ssx)", () => {
		assert.equal(p.parse("Hibulu 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (ssx)", () => {
		const samples = [
			"Hibulu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (ssx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (ssx)", () => {
		assert.equal(p.parse("Dia꞉mesi 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (ssx)", () => {
		const samples = [
			"Dia꞉mesi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (ssx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (ssx)", () => {
		assert.equal(p.parse("1 Pida 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pida 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (ssx)", () => {
		const samples = [
			"1 Pida 1:1",
			"1. Pida 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (ssx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (ssx)", () => {
		assert.equal(p.parse("2 Pida 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pida 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (ssx)", () => {
		const samples = [
			"2 Pida 1:1",
			"2. Pida 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (ssx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (ssx)", () => {
		assert.equal(p.parse("Diudi 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (ssx)", () => {
		const samples = [
			"Diudi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (ssx)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (ssx)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Dioni - 3 Dioni").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Dioni – 3 Dioni").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Dioni — 3 Dioni").osis(), "1John.1-3John.1");
	});
});
