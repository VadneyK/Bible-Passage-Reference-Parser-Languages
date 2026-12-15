import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/kqe.js";

describe("Localized book Rev (kqe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (kqe)", () => {
		assert.equal(p.parse("Pyapakita 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Pyakita 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Pya. 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Pyk 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (kqe)", () => {
		const samples = [
			"Pyapakita 1:1",
			"Pyakita 1:1",
			"Pya. 1:1",
			"Pyk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (kqe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (kqe)", () => {
		assert.equal(p.parse("Matiyo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat. 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (kqe)", () => {
		const samples = [
			"Matiyo 1:1",
			"Mat. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (kqe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (kqe)", () => {
		assert.equal(p.parse("Markos 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mark. 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (kqe)", () => {
		const samples = [
			"Markos 1:1",
			"Mark. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (kqe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (kqe)", () => {
		assert.equal(p.parse("Lukas 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk. 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (kqe)", () => {
		const samples = [
			"Lukas 1:1",
			"Luk. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (kqe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (kqe)", () => {
		assert.equal(p.parse("1 Yahiya 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yah. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Ya 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yahiya 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yah. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Ya 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (kqe)", () => {
		const samples = [
			"1 Yahiya 1:1",
			"1 Yah. 1:1",
			"1 Ya 1:1",
			"1. Yahiya 1:1",
			"1. Yah. 1:1",
			"1. Ya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (kqe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (kqe)", () => {
		assert.equal(p.parse("2 Yahiya 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yah. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Ya 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yahiya 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yah. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Ya 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (kqe)", () => {
		const samples = [
			"2 Yahiya 1:1",
			"2 Yah. 1:1",
			"2 Ya 1:1",
			"2. Yahiya 1:1",
			"2. Yah. 1:1",
			"2. Ya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (kqe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (kqe)", () => {
		assert.equal(p.parse("3 Yahiya 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yah. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Ya 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yahiya 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yah. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Ya 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (kqe)", () => {
		const samples = [
			"3 Yahiya 1:1",
			"3 Yah. 1:1",
			"3 Ya 1:1",
			"3. Yahiya 1:1",
			"3. Yah. 1:1",
			"3. Ya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (kqe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (kqe)", () => {
		assert.equal(p.parse("Yahiya 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yah. 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (kqe)", () => {
		const samples = [
			"Yahiya 1:1",
			"Yah. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (kqe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (kqe)", () => {
		assert.equal(p.parse("Gawbuk 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Gaw. 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (kqe)", () => {
		const samples = [
			"Gawbuk 1:1",
			"Gaw. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (kqe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (kqe)", () => {
		assert.equal(p.parse("Rom. 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Roma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (kqe)", () => {
		const samples = [
			"Rom. 1:1",
			"Roma 1:1",
			"Rom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (kqe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (kqe)", () => {
		assert.equal(p.parse("1 Korinto 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kor. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korinto 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kor. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (kqe)", () => {
		const samples = [
			"1 Korinto 1:1",
			"1 Kor. 1:1",
			"1. Korinto 1:1",
			"1. Kor. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (kqe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (kqe)", () => {
		assert.equal(p.parse("2 Korinto 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kor. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korinto 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kor. 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (kqe)", () => {
		const samples = [
			"2 Korinto 1:1",
			"2 Kor. 1:1",
			"2. Korinto 1:1",
			"2. Kor. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (kqe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (kqe)", () => {
		assert.equal(p.parse("Kolosa 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol. 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (kqe)", () => {
		const samples = [
			"Kolosa 1:1",
			"Kol. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (kqe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (kqe)", () => {
		assert.equal(p.parse("Galatiya 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal. 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (kqe)", () => {
		const samples = [
			"Galatiya 1:1",
			"Gal. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (kqe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (kqe)", () => {
		assert.equal(p.parse("Ipisos 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ipi. 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ips. 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (kqe)", () => {
		const samples = [
			"Ipisos 1:1",
			"Ipi. 1:1",
			"Ips. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (kqe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (kqe)", () => {
		assert.equal(p.parse("Pilipi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Pil. 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Plp. 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (kqe)", () => {
		const samples = [
			"Pilipi 1:1",
			"Pil. 1:1",
			"Plp. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (kqe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (kqe)", () => {
		assert.equal(p.parse("1 Tisalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tis. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tsl. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tisalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tis. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tsl. 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (kqe)", () => {
		const samples = [
			"1 Tisalonika 1:1",
			"1 Tis. 1:1",
			"1 Tsl. 1:1",
			"1. Tisalonika 1:1",
			"1. Tis. 1:1",
			"1. Tsl. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (kqe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (kqe)", () => {
		assert.equal(p.parse("2 Tisalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tis. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tsl. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tisalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tis. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tsl. 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (kqe)", () => {
		const samples = [
			"2 Tisalonika 1:1",
			"2 Tis. 1:1",
			"2 Tsl. 1:1",
			"2. Tisalonika 1:1",
			"2. Tis. 1:1",
			"2. Tsl. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (kqe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (kqe)", () => {
		assert.equal(p.parse("1 Timotiyo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Ti. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timotiyo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Ti. 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (kqe)", () => {
		const samples = [
			"1 Timotiyo 1:1",
			"1 Tim. 1:1",
			"1 Ti. 1:1",
			"1. Timotiyo 1:1",
			"1. Tim. 1:1",
			"1. Ti. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (kqe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (kqe)", () => {
		assert.equal(p.parse("2 Timotiyo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Ti. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timotiyo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Ti. 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (kqe)", () => {
		const samples = [
			"2 Timotiyo 1:1",
			"2 Tim. 1:1",
			"2 Ti. 1:1",
			"2. Timotiyo 1:1",
			"2. Tim. 1:1",
			"2. Ti. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (kqe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (kqe)", () => {
		assert.equal(p.parse("Titos 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit. 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (kqe)", () => {
		const samples = [
			"Titos 1:1",
			"Tit. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (kqe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (kqe)", () => {
		assert.equal(p.parse("Pilimon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Plm. 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Plm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (kqe)", () => {
		const samples = [
			"Pilimon 1:1",
			"Plm. 1:1",
			"Plm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (kqe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (kqe)", () => {
		assert.equal(p.parse("Hibrani 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hib. 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hib 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (kqe)", () => {
		const samples = [
			"Hibrani 1:1",
			"Hib. 1:1",
			"Hib 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (kqe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (kqe)", () => {
		assert.equal(p.parse("Yakob 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yak. 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yak 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (kqe)", () => {
		const samples = [
			"Yakob 1:1",
			"Yak. 1:1",
			"Yak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (kqe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (kqe)", () => {
		assert.equal(p.parse("1 Pitros 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pit. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pi 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pitros 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pit. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pi 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (kqe)", () => {
		const samples = [
			"1 Pitros 1:1",
			"1 Pit. 1:1",
			"1 Pi 1:1",
			"1. Pitros 1:1",
			"1. Pit. 1:1",
			"1. Pi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (kqe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (kqe)", () => {
		assert.equal(p.parse("2 Pitros 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pit. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pi 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pitros 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pit. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pi 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (kqe)", () => {
		const samples = [
			"2 Pitros 1:1",
			"2 Pit. 1:1",
			"2 Pi 1:1",
			"2. Pitros 1:1",
			"2. Pit. 1:1",
			"2. Pi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (kqe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (kqe)", () => {
		assert.equal(p.parse("Yahod 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yhd. 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yhd 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (kqe)", () => {
		const samples = [
			"Yahod 1:1",
			"Yhd. 1:1",
			"Yhd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (kqe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (kqe)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yahiya - 3 Yahiya").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yahiya – 3 Yahiya").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yahiya — 3 Yahiya").osis(), "1John.1-3John.1");
	});
});
