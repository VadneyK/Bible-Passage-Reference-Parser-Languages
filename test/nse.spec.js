import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/nse.js";

describe("Localized book Rev (nse)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (nse)", () => {
		assert.equal(p.parse("Mavundululiwe 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("coku 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Cok 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (nse)", () => {
		const samples = [
			"Mavundululiwe 1:1",
			"coku 1:1",
			"Cok 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (nse)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (nse)", () => {
		assert.equal(p.parse("M. Mattayo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mt 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (nse)", () => {
		const samples = [
			"M. Mattayo 1:1",
			"Mat 1:1",
			"Mt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (nse)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (nse)", () => {
		assert.equal(p.parse("M. Marko 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mako 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mk 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (nse)", () => {
		const samples = [
			"M. Marko 1:1",
			"Mako 1:1",
			"Mk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (nse)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (nse)", () => {
		assert.equal(p.parse("Luka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (nse)", () => {
		const samples = [
			"Luka 1:1",
			"Lk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (nse)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (nse)", () => {
		assert.equal(p.parse("1Yh 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yohana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yh 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yohana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yh 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (nse)", () => {
		const samples = [
			"1Yh 1:1",
			"1 Yohana 1:1",
			"1 Yh 1:1",
			"1. Yohana 1:1",
			"1. Yh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (nse)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (nse)", () => {
		assert.equal(p.parse("2Yh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yohana 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yohana 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (nse)", () => {
		const samples = [
			"2Yh 1:1",
			"2 Yohana 1:1",
			"2. Yohana 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (nse)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (nse)", () => {
		assert.equal(p.parse("3 Yohana 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yh 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (nse)", () => {
		const samples = [
			"3 Yohana 1:1",
			"3 Yh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (nse)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (nse)", () => {
		assert.equal(p.parse("M. Yohana 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yh 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (nse)", () => {
		const samples = [
			"M. Yohana 1:1",
			"Yh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (nse)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (nse)", () => {
		assert.equal(p.parse("Machitilo 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Macitilo 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Mc 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (nse)", () => {
		const samples = [
			"Machitilo 1:1",
			"Macitilo 1:1",
			"Mc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (nse)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (nse)", () => {
		assert.equal(p.parse("aRoma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("aRo 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Ar 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (nse)", () => {
		const samples = [
			"aRoma 1:1",
			"aRo 1:1",
			"Ar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (nse)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (nse)", () => {
		assert.equal(p.parse("1 Akorinti 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Ako 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Akorinti 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Ako 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Ak 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (nse)", () => {
		const samples = [
			"1 Akorinti 1:1",
			"1 Ako 1:1",
			"1. Akorinti 1:1",
			"1. Ako 1:1",
			"1Ak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (nse)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (nse)", () => {
		assert.equal(p.parse("2 Akorinti 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Ako 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Akorinti 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Ako 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Ak 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (nse)", () => {
		const samples = [
			"2 Akorinti 1:1",
			"2 Ako 1:1",
			"2. Akorinti 1:1",
			"2. Ako 1:1",
			"2Ak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (nse)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (nse)", () => {
		assert.equal(p.parse("aKolose 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Akolo 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Aks 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (nse)", () => {
		const samples = [
			"aKolose 1:1",
			"Akolo 1:1",
			"Aks 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (nse)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (nse)", () => {
		assert.equal(p.parse("aGalatiya 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("aGa 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Ag 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (nse)", () => {
		const samples = [
			"aGalatiya 1:1",
			"aGa 1:1",
			"Ag 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (nse)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (nse)", () => {
		assert.equal(p.parse("aEfeso 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Aife 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ai 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (nse)", () => {
		const samples = [
			"aEfeso 1:1",
			"Aife 1:1",
			"Ai 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (nse)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (nse)", () => {
		assert.equal(p.parse("aFilipi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("aFi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Af 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (nse)", () => {
		const samples = [
			"aFilipi 1:1",
			"aFi 1:1",
			"Af 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (nse)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (nse)", () => {
		assert.equal(p.parse("1 Atessalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Ate 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Atessalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Ate 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1At 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (nse)", () => {
		const samples = [
			"1 Atessalonika 1:1",
			"1 Ate 1:1",
			"1. Atessalonika 1:1",
			"1. Ate 1:1",
			"1At 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (nse)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (nse)", () => {
		assert.equal(p.parse("2 Atessalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Ate 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Atessalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Ate 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2At 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (nse)", () => {
		const samples = [
			"2 Atessalonika 1:1",
			"2 Ate 1:1",
			"2. Atessalonika 1:1",
			"2. Ate 1:1",
			"2At 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (nse)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (nse)", () => {
		assert.equal(p.parse("1 Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tm 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (nse)", () => {
		const samples = [
			"1 Timoti 1:1",
			"1 Timo 1:1",
			"1. Timoti 1:1",
			"1. Timo 1:1",
			"1Tm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (nse)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (nse)", () => {
		assert.equal(p.parse("2 Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tm 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (nse)", () => {
		const samples = [
			"2 Timoti 1:1",
			"2 Timo 1:1",
			"2. Timoti 1:1",
			"2. Timo 1:1",
			"2Tm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (nse)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (nse)", () => {
		assert.equal(p.parse("Tito 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (nse)", () => {
		const samples = [
			"Tito 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (nse)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (nse)", () => {
		assert.equal(p.parse("Filemoni 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Fili 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Fi 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (nse)", () => {
		const samples = [
			"Filemoni 1:1",
			"Fili 1:1",
			"Fi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (nse)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (nse)", () => {
		assert.equal(p.parse("Ahebrayo 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Aheb 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ahb 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (nse)", () => {
		const samples = [
			"Ahebrayo 1:1",
			"Aheb 1:1",
			"Ahb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (nse)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (nse)", () => {
		assert.equal(p.parse("Yakobo 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yako 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yk 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (nse)", () => {
		const samples = [
			"Yakobo 1:1",
			"Yako 1:1",
			"Yk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (nse)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (nse)", () => {
		assert.equal(p.parse("1 Petro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Petro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pe 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (nse)", () => {
		const samples = [
			"1 Petro 1:1",
			"1 Pet 1:1",
			"1. Petro 1:1",
			"1. Pet 1:1",
			"1Pe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (nse)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (nse)", () => {
		assert.equal(p.parse("2 Petro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Petro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pe 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (nse)", () => {
		const samples = [
			"2 Petro 1:1",
			"2 Pet 1:1",
			"2. Petro 1:1",
			"2. Pet 1:1",
			"2Pe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (nse)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (nse)", () => {
		assert.equal(p.parse("Yuda 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yd 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (nse)", () => {
		const samples = [
			"Yuda 1:1",
			"Yd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (nse)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (nse)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yh - 3 Yohana").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yh – 3 Yohana").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yh — 3 Yohana").osis(), "1John.1-3John.1");
	});
});
