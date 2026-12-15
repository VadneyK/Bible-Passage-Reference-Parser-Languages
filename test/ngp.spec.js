import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/ngp.js";

describe("Localized book Rev (ngp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (ngp)", () => {
		assert.equal(p.parse("Ugubulo 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ugub 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (ngp)", () => {
		const samples = [
			"Ugubulo 1:1",
			"Ugub 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (ngp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (ngp)", () => {
		assert.equal(p.parse("Matayo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mata 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (ngp)", () => {
		const samples = [
			"Matayo 1:1",
			"Mata 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (ngp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (ngp)", () => {
		assert.equal(p.parse("Maliko 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (ngp)", () => {
		const samples = [
			"Maliko 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (ngp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (ngp)", () => {
		assert.equal(p.parse("Luka 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (ngp)", () => {
		const samples = [
			"Luka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (ngp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (ngp)", () => {
		assert.equal(p.parse("1Yohana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1Yoha 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (ngp)", () => {
		const samples = [
			"1Yohana 1:1",
			"1Yoha 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (ngp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (ngp)", () => {
		assert.equal(p.parse("2Yohana 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2Yoha 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (ngp)", () => {
		const samples = [
			"2Yohana 1:1",
			"2Yoha 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (ngp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (ngp)", () => {
		assert.equal(p.parse("3Yohana 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Yoha 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (ngp)", () => {
		const samples = [
			"3Yohana 1:1",
			"3Yoha 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (ngp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (ngp)", () => {
		assert.equal(p.parse("Yohana 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yoha 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (ngp)", () => {
		const samples = [
			"Yohana 1:1",
			"Yoha 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (ngp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (ngp)", () => {
		assert.equal(p.parse("Imitendele 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Imit 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (ngp)", () => {
		const samples = [
			"Imitendele 1:1",
			"Imit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (ngp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (ngp)", () => {
		assert.equal(p.parse("Walumi 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Walo 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (ngp)", () => {
		const samples = [
			"Walumi 1:1",
			"Walo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (ngp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (ngp)", () => {
		assert.equal(p.parse("1Wakolinso 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Wako 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (ngp)", () => {
		const samples = [
			"1Wakolinso 1:1",
			"1Wako 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (ngp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (ngp)", () => {
		assert.equal(p.parse("2 Wakolinso 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Wako 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Wakolinso 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Wako 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (ngp)", () => {
		const samples = [
			"2 Wakolinso 1:1",
			"2 Wako 1:1",
			"2. Wakolinso 1:1",
			"2. Wako 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (ngp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (ngp)", () => {
		assert.equal(p.parse("Wakolosai 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Wakol 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (ngp)", () => {
		const samples = [
			"Wakolosai 1:1",
			"Wakol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (ngp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (ngp)", () => {
		assert.equal(p.parse("Wagalatia 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Wagal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (ngp)", () => {
		const samples = [
			"Wagalatia 1:1",
			"Wagal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (ngp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (ngp)", () => {
		assert.equal(p.parse("Waefeso 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Waef 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (ngp)", () => {
		const samples = [
			"Waefeso 1:1",
			"Waef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (ngp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (ngp)", () => {
		assert.equal(p.parse("waFilipi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Waf 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (ngp)", () => {
		const samples = [
			"waFilipi 1:1",
			"Waf 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (ngp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (ngp)", () => {
		assert.equal(p.parse("1Wasesalonike 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Wase 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (ngp)", () => {
		const samples = [
			"1Wasesalonike 1:1",
			"1Wase 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (ngp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (ngp)", () => {
		assert.equal(p.parse("2Wasesalonike 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Wase 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (ngp)", () => {
		const samples = [
			"2Wasesalonike 1:1",
			"2Wase 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (ngp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (ngp)", () => {
		assert.equal(p.parse("1Timoseo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Timo 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (ngp)", () => {
		const samples = [
			"1Timoseo 1:1",
			"1Timo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (ngp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (ngp)", () => {
		assert.equal(p.parse("2Timoseo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Timo 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (ngp)", () => {
		const samples = [
			"2Timoseo 1:1",
			"2Timo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (ngp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (ngp)", () => {
		assert.equal(p.parse("Tito 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (ngp)", () => {
		const samples = [
			"Tito 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (ngp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (ngp)", () => {
		assert.equal(p.parse("Filemoni 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("File 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (ngp)", () => {
		const samples = [
			"Filemoni 1:1",
			"File 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (ngp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (ngp)", () => {
		assert.equal(p.parse("Waibulania 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Waib 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (ngp)", () => {
		const samples = [
			"Waibulania 1:1",
			"Waib 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (ngp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (ngp)", () => {
		assert.equal(p.parse("Yakobo 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yako 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (ngp)", () => {
		const samples = [
			"Yakobo 1:1",
			"Yako 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (ngp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (ngp)", () => {
		assert.equal(p.parse("1 Petulo 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Petu 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (ngp)", () => {
		const samples = [
			"1 Petulo 1:1",
			"1 Petu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (ngp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (ngp)", () => {
		assert.equal(p.parse("2 Petulo 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Petu 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Petulo 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Petu 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (ngp)", () => {
		const samples = [
			"2 Petulo 1:1",
			"2 Petu 1:1",
			"2. Petulo 1:1",
			"2. Petu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (ngp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (ngp)", () => {
		assert.equal(p.parse("Yuda 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (ngp)", () => {
		const samples = [
			"Yuda 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (ngp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (ngp)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yohana - 3Yohana").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yohana – 3Yohana").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yohana — 3Yohana").osis(), "1John.1-3John.1");
	});
});
