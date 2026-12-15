import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/ake.js";

describe("Localized book Rev (ake)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (ake)", () => {
		assert.equal(p.parse("Isenpoikasaꞌ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Isen 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (ake)", () => {
		const samples = [
			"Isenpoikasaꞌ 1:1",
			"Isen 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (ake)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (ake)", () => {
		assert.equal(p.parse("Maꞌsiu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Ms 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (ake)", () => {
		const samples = [
			"Maꞌsiu 1:1",
			"Ms 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (ake)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (ake)", () => {
		assert.equal(p.parse("Maꞌ 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Ma 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (ake)", () => {
		const samples = [
			"Maꞌ 1:1",
			"Ma 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (ake)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (ake)", () => {
		assert.equal(p.parse("Ʉruꞌ 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Ʉr 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (ake)", () => {
		const samples = [
			"Ʉruꞌ 1:1",
			"Ʉr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (ake)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (ake)", () => {
		assert.equal(p.parse("1Ise 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Isaan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Isaan 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (ake)", () => {
		const samples = [
			"1Ise 1:1",
			"1 Isaan 1:1",
			"1. Isaan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (ake)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (ake)", () => {
		assert.equal(p.parse("2Ise 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Isaan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Isaan 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (ake)", () => {
		const samples = [
			"2Ise 1:1",
			"2 Isaan 1:1",
			"2. Isaan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (ake)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (ake)", () => {
		assert.equal(p.parse("3 Isaan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Isa 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (ake)", () => {
		const samples = [
			"3 Isaan 1:1",
			"3Isa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (ake)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (ake)", () => {
		assert.equal(p.parse("Isaan 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Isa 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (ake)", () => {
		const samples = [
			"Isaan 1:1",
			"Isa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (ake)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (ake)", () => {
		assert.equal(p.parse("Inkupʉꞌpʉ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Ink 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (ake)", () => {
		const samples = [
			"Inkupʉꞌpʉ 1:1",
			"Ink 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (ake)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (ake)", () => {
		assert.equal(p.parse("Ron 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (ake)", () => {
		const samples = [
			"Ron 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (ake)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (ake)", () => {
		assert.equal(p.parse("1 Koren 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Koren 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Ko 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (ake)", () => {
		const samples = [
			"1 Koren 1:1",
			"1. Koren 1:1",
			"1Ko 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (ake)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (ake)", () => {
		assert.equal(p.parse("2 Koren 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Koren 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Ko 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (ake)", () => {
		const samples = [
			"2 Koren 1:1",
			"2. Koren 1:1",
			"2Ko 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (ake)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (ake)", () => {
		assert.equal(p.parse("Koroꞌse 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kor 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (ake)", () => {
		const samples = [
			"Koroꞌse 1:1",
			"Kor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (ake)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (ake)", () => {
		assert.equal(p.parse("Kareꞌsiya 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Kar 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (ake)", () => {
		const samples = [
			"Kareꞌsiya 1:1",
			"Kar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (ake)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (ake)", () => {
		assert.equal(p.parse("Eꞌpeꞌsas 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ep 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (ake)", () => {
		const samples = [
			"Eꞌpeꞌsas 1:1",
			"Ep 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (ake)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (ake)", () => {
		assert.equal(p.parse("Piriꞌpai 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Pir 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (ake)", () => {
		const samples = [
			"Piriꞌpai 1:1",
			"Pir 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (ake)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (ake)", () => {
		assert.equal(p.parse("1 Tesaroniꞌka 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesaroniꞌka 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Ts 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (ake)", () => {
		const samples = [
			"1 Tesaroniꞌka 1:1",
			"1. Tesaroniꞌka 1:1",
			"1Ts 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (ake)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (ake)", () => {
		assert.equal(p.parse("2 Tesaroniꞌka 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesaroniꞌka 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Ts 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (ake)", () => {
		const samples = [
			"2 Tesaroniꞌka 1:1",
			"2. Tesaroniꞌka 1:1",
			"2Ts 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (ake)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (ake)", () => {
		assert.equal(p.parse("1 Temuꞌti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Temuꞌti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tm 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (ake)", () => {
		const samples = [
			"1 Temuꞌti 1:1",
			"1. Temuꞌti 1:1",
			"1Tm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (ake)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (ake)", () => {
		assert.equal(p.parse("2 Temuꞌti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Temuꞌti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tm 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (ake)", () => {
		const samples = [
			"2 Temuꞌti 1:1",
			"2. Temuꞌti 1:1",
			"2Tm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (ake)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (ake)", () => {
		assert.equal(p.parse("Taiꞌtas 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tai 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (ake)", () => {
		const samples = [
			"Taiꞌtas 1:1",
			"Tai 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (ake)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (ake)", () => {
		assert.equal(p.parse("Pairiman 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Pair 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (ake)", () => {
		const samples = [
			"Pairiman 1:1",
			"Pair 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (ake)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (ake)", () => {
		assert.equal(p.parse("Ipuru 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ipu 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (ake)", () => {
		const samples = [
			"Ipuru 1:1",
			"Ipu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (ake)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (ake)", () => {
		assert.equal(p.parse("Isens 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Is 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (ake)", () => {
		const samples = [
			"Isens 1:1",
			"Is 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (ake)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (ake)", () => {
		assert.equal(p.parse("1 Piꞌta 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Piꞌta 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pi 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (ake)", () => {
		const samples = [
			"1 Piꞌta 1:1",
			"1. Piꞌta 1:1",
			"1Pi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (ake)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (ake)", () => {
		assert.equal(p.parse("2 Piꞌta 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Piꞌta 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pi 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (ake)", () => {
		const samples = [
			"2 Piꞌta 1:1",
			"2. Piꞌta 1:1",
			"2Pi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (ake)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (ake)", () => {
		assert.equal(p.parse("Isutʉ 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Isu 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (ake)", () => {
		const samples = [
			"Isutʉ 1:1",
			"Isu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (ake)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (ake)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Ise - 3 Isaan").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Ise – 3 Isaan").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Ise — 3 Isaan").osis(), "1John.1-3John.1");
	});
});
