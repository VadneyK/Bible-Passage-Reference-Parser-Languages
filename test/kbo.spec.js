import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/kbo.js";

describe("Localized book Gen (kbo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (kbo)", () => {
		assert.equal(p.parse("Íꞌdóngárá 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Ido 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (kbo)", () => {
		const samples = [
			"Íꞌdóngárá 1:1",
			"Ido 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (kbo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (kbo)", () => {
		assert.equal(p.parse("Wụ̃ngárá 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Wng 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (kbo)", () => {
		const samples = [
			"Wụ̃ngárá 1:1",
			"Wng 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (kbo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (kbo)", () => {
		assert.equal(p.parse("Iꞌdangárá 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ida 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (kbo)", () => {
		const samples = [
			"Iꞌdangárá 1:1",
			"Ida 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (kbo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (kbo)", () => {
		assert.equal(p.parse("Rụ́tã 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rut 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (kbo)", () => {
		const samples = [
			"Rụ́tã 1:1",
			"Rut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (kbo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (kbo)", () => {
		assert.equal(p.parse("Yónã 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Yon 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (kbo)", () => {
		const samples = [
			"Yónã 1:1",
			"Yon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (kbo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (kbo)", () => {
		assert.equal(p.parse("Mãtáyo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (kbo)", () => {
		const samples = [
			"Mãtáyo 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (kbo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (kbo)", () => {
		assert.equal(p.parse("Mãrákõ 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mrk 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (kbo)", () => {
		const samples = [
			"Mãrákõ 1:1",
			"Mrk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (kbo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (kbo)", () => {
		assert.equal(p.parse("Lúkã 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (kbo)", () => {
		const samples = [
			"Lúkã 1:1",
			"Luk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (kbo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (kbo)", () => {
		assert.equal(p.parse("1Ywn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yũwánĩ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yũwánĩ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (kbo)", () => {
		const samples = [
			"1Ywn 1:1",
			"1 Yũwánĩ 1:1",
			"1. Yũwánĩ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (kbo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (kbo)", () => {
		assert.equal(p.parse("2Ywn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yũwánĩ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yũwánĩ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (kbo)", () => {
		const samples = [
			"2Ywn 1:1",
			"2 Yũwánĩ 1:1",
			"2. Yũwánĩ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (kbo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (kbo)", () => {
		assert.equal(p.parse("3 Yũwánĩ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Ywn 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (kbo)", () => {
		const samples = [
			"3 Yũwánĩ 1:1",
			"3Ywn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (kbo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (kbo)", () => {
		assert.equal(p.parse("Yũwánĩ 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Ywn 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (kbo)", () => {
		const samples = [
			"Yũwánĩ 1:1",
			"Ywn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (kbo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (kbo)", () => {
		assert.equal(p.parse("Ẹ̃zị́ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Ezi 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (kbo)", () => {
		const samples = [
			"Ẹ̃zị́ 1:1",
			"Ezi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (kbo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (kbo)", () => {
		assert.equal(p.parse("Rómã 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (kbo)", () => {
		const samples = [
			"Rómã 1:1",
			"Rom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (kbo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (kbo)", () => {
		assert.equal(p.parse("1 Kõrínítõ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kõrínítõ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Krt 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (kbo)", () => {
		const samples = [
			"1 Kõrínítõ 1:1",
			"1. Kõrínítõ 1:1",
			"1Krt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (kbo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (kbo)", () => {
		assert.equal(p.parse("2 Kõrínítõ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kõrínítõ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Krt 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (kbo)", () => {
		const samples = [
			"2 Kõrínítõ 1:1",
			"2. Kõrínítõ 1:1",
			"2Krt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (kbo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (kbo)", () => {
		assert.equal(p.parse("Kõlõsáyĩ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kls 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (kbo)", () => {
		const samples = [
			"Kõlõsáyĩ 1:1",
			"Kls 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (kbo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (kbo)", () => {
		assert.equal(p.parse("Gãlãtị́yã 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (kbo)", () => {
		const samples = [
			"Gãlãtị́yã 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (kbo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (kbo)", () => {
		assert.equal(p.parse("Ẽfésõ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efs 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (kbo)", () => {
		const samples = [
			"Ẽfésõ 1:1",
			"Efs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (kbo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (kbo)", () => {
		assert.equal(p.parse("Pị̃lị̃pọ́yị̃ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Plp 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (kbo)", () => {
		const samples = [
			"Pị̃lị̃pọ́yị̃ 1:1",
			"Plp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (kbo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (kbo)", () => {
		assert.equal(p.parse("1 Tẽsãlõníkẽ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tẽsãlõníkẽ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Tsl 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (kbo)", () => {
		const samples = [
			"1 Tẽsãlõníkẽ 1:1",
			"1. Tẽsãlõníkẽ 1:1",
			"1Tsl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (kbo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (kbo)", () => {
		assert.equal(p.parse("2 Tẽsãlõníkẽ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tẽsãlõníkẽ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Tsl 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (kbo)", () => {
		const samples = [
			"2 Tẽsãlõníkẽ 1:1",
			"2. Tẽsãlõníkẽ 1:1",
			"2Tsl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (kbo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (kbo)", () => {
		assert.equal(p.parse("1 Tĩmõtéyõ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tĩmõtéyõ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (kbo)", () => {
		const samples = [
			"1 Tĩmõtéyõ 1:1",
			"1. Tĩmõtéyõ 1:1",
			"1Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (kbo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (kbo)", () => {
		assert.equal(p.parse("2 Tĩmõtéyõ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tĩmõtéyõ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (kbo)", () => {
		const samples = [
			"2 Tĩmõtéyõ 1:1",
			"2. Tĩmõtéyõ 1:1",
			"2Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (kbo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (kbo)", () => {
		assert.equal(p.parse("Tị́tọ̃ 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (kbo)", () => {
		const samples = [
			"Tị́tọ̃ 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (kbo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (kbo)", () => {
		assert.equal(p.parse("Fĩlĩmónã 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Flm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (kbo)", () => {
		const samples = [
			"Fĩlĩmónã 1:1",
			"Flm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (kbo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (kbo)", () => {
		assert.equal(p.parse("Ẽbérẽ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ebr 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (kbo)", () => {
		const samples = [
			"Ẽbérẽ 1:1",
			"Ebr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (kbo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (kbo)", () => {
		assert.equal(p.parse("Yõkóbũ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Ybk 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (kbo)", () => {
		const samples = [
			"Yõkóbũ 1:1",
			"Ybk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (kbo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (kbo)", () => {
		assert.equal(p.parse("1 Pétẽró 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pétẽró 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pet 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (kbo)", () => {
		const samples = [
			"1 Pétẽró 1:1",
			"1. Pétẽró 1:1",
			"1Pet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (kbo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (kbo)", () => {
		assert.equal(p.parse("2 Pétẽró 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pétẽró 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pet 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (kbo)", () => {
		const samples = [
			"2 Pétẽró 1:1",
			"2. Pétẽró 1:1",
			"2Pet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (kbo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (kbo)", () => {
		assert.equal(p.parse("Yụ́dã 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yud 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (kbo)", () => {
		const samples = [
			"Yụ́dã 1:1",
			"Yud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (kbo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (kbo)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Ywn - 3 Yũwánĩ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Ywn – 3 Yũwánĩ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Ywn — 3 Yũwánĩ").osis(), "1John.1-3John.1");
	});
});
