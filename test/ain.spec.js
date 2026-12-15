import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/ain.js";

describe("Localized book Rev (ain)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (ain)", () => {
		assert.equal(p.parse("Ekambakbe 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ekam 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (ain)", () => {
		const samples = [
			"Ekambakbe 1:1",
			"Ekam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (ain)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (ain)", () => {
		assert.equal(p.parse("Iyohaichish 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (ain)", () => {
		const samples = [
			"Iyohaichish 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (ain)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (ain)", () => {
		assert.equal(p.parse("Jona 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (ain)", () => {
		const samples = [
			"Jona 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (ain)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (ain)", () => {
		assert.equal(p.parse("Mattaios 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matt 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (ain)", () => {
		const samples = [
			"Mattaios 1:1",
			"Matt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (ain)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (ain)", () => {
		assert.equal(p.parse("Markos 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (ain)", () => {
		const samples = [
			"Markos 1:1",
			"Mark 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (ain)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (ain)", () => {
		assert.equal(p.parse("Roukos 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Rouk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (ain)", () => {
		const samples = [
			"Roukos 1:1",
			"Rouk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (ain)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (ain)", () => {
		assert.equal(p.parse("III Yoannes 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yoan 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (ain)", () => {
		const samples = [
			"III Yoannes 1:1",
			"3 Yoan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (ain)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (ain)", () => {
		assert.equal(p.parse("1 Yoannes 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yoan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yoannes 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yoan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Yoannes 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Yoan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Yoannes 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Yoan 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (ain)", () => {
		const samples = [
			"1 Yoannes 1:1",
			"1 Yoan 1:1",
			"1. Yoannes 1:1",
			"1. Yoan 1:1",
			"I Yoannes 1:1",
			"I Yoan 1:1",
			"I. Yoannes 1:1",
			"I. Yoan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (ain)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (ain)", () => {
		assert.equal(p.parse("2 Yoannes 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yoan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yoannes 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yoan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Yoannes 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Yoan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Yoannes 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Yoan 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (ain)", () => {
		const samples = [
			"2 Yoannes 1:1",
			"2 Yoan 1:1",
			"2. Yoannes 1:1",
			"2. Yoan 1:1",
			"II Yoannes 1:1",
			"II Yoan 1:1",
			"II. Yoannes 1:1",
			"II. Yoan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (ain)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (ain)", () => {
		assert.equal(p.parse("Yoannes 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yoan 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (ain)", () => {
		const samples = [
			"Yoannes 1:1",
			"Yoan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (ain)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (ain)", () => {
		assert.equal(p.parse("Apostoro ikip oma kambi 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Kambi 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (ain)", () => {
		const samples = [
			"Apostoro ikip oma kambi 1:1",
			"Kambi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (ain)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (ain)", () => {
		assert.equal(p.parse("Roma 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (ain)", () => {
		const samples = [
			"Roma 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (ain)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (ain)", () => {
		assert.equal(p.parse("1 Korintos 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korintos 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Korintos 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Korintos 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Kor 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (ain)", () => {
		const samples = [
			"1 Korintos 1:1",
			"1 Kor 1:1",
			"1. Korintos 1:1",
			"1. Kor 1:1",
			"I Korintos 1:1",
			"I Kor 1:1",
			"I. Korintos 1:1",
			"I. Kor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (ain)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (ain)", () => {
		assert.equal(p.parse("2 Korintos 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korintos 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Korintos 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Korintos 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Kor 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (ain)", () => {
		const samples = [
			"2 Korintos 1:1",
			"2 Kor 1:1",
			"2. Korintos 1:1",
			"2. Kor 1:1",
			"II Korintos 1:1",
			"II Kor 1:1",
			"II. Korintos 1:1",
			"II. Kor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (ain)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (ain)", () => {
		assert.equal(p.parse("Korosai 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kor 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (ain)", () => {
		const samples = [
			"Korosai 1:1",
			"Kor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (ain)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (ain)", () => {
		assert.equal(p.parse("Garatea 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gar 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (ain)", () => {
		const samples = [
			"Garatea 1:1",
			"Gar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (ain)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (ain)", () => {
		assert.equal(p.parse("Epesos 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Epe 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (ain)", () => {
		const samples = [
			"Epesos 1:1",
			"Epe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (ain)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (ain)", () => {
		assert.equal(p.parse("Piripoi 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (ain)", () => {
		const samples = [
			"Piripoi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (ain)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (ain)", () => {
		assert.equal(p.parse("1 Tessaronike 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tessaronike 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Tessaronike 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Tessaronike 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (ain)", () => {
		const samples = [
			"1 Tessaronike 1:1",
			"1. Tessaronike 1:1",
			"I Tessaronike 1:1",
			"I. Tessaronike 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (ain)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (ain)", () => {
		assert.equal(p.parse("2 Tessaronike 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tessaronike 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Tessaronike 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Tes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Tessaronike 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Tes 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (ain)", () => {
		const samples = [
			"2 Tessaronike 1:1",
			"2 Tes 1:1",
			"2. Tessaronike 1:1",
			"2. Tes 1:1",
			"II Tessaronike 1:1",
			"II Tes 1:1",
			"II. Tessaronike 1:1",
			"II. Tes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (ain)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (ain)", () => {
		assert.equal(p.parse("1 Timoteos 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoteos 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Timoteos 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Timoteos 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (ain)", () => {
		const samples = [
			"1 Timoteos 1:1",
			"1 Tim 1:1",
			"1. Timoteos 1:1",
			"1. Tim 1:1",
			"I Timoteos 1:1",
			"I Tim 1:1",
			"I. Timoteos 1:1",
			"I. Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (ain)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (ain)", () => {
		assert.equal(p.parse("2 Timoteos 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoteos 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Timoteos 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Timoteos 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (ain)", () => {
		const samples = [
			"2 Timoteos 1:1",
			"2 Tim 1:1",
			"2. Timoteos 1:1",
			"2. Tim 1:1",
			"II Timoteos 1:1",
			"II Tim 1:1",
			"II. Timoteos 1:1",
			"II. Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (ain)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (ain)", () => {
		assert.equal(p.parse("Titus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (ain)", () => {
		const samples = [
			"Titus 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (ain)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (ain)", () => {
		assert.equal(p.parse("Pirimon 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (ain)", () => {
		const samples = [
			"Pirimon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (ain)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (ain)", () => {
		assert.equal(p.parse("Hebraios 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (ain)", () => {
		const samples = [
			"Hebraios 1:1",
			"Heb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (ain)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (ain)", () => {
		assert.equal(p.parse("Yakob 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yak 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (ain)", () => {
		const samples = [
			"Yakob 1:1",
			"Yak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (ain)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (ain)", () => {
		assert.equal(p.parse("1 Petros 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Petros 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Petros 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Petros 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Pet 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (ain)", () => {
		const samples = [
			"1 Petros 1:1",
			"1 Pet 1:1",
			"1. Petros 1:1",
			"1. Pet 1:1",
			"I Petros 1:1",
			"I Pet 1:1",
			"I. Petros 1:1",
			"I. Pet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (ain)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (ain)", () => {
		assert.equal(p.parse("2 Petros 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Petros 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Petros 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Petros 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Pet 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (ain)", () => {
		const samples = [
			"2 Petros 1:1",
			"2 Pet 1:1",
			"2. Petros 1:1",
			"2. Pet 1:1",
			"II Petros 1:1",
			"II Pet 1:1",
			"II. Petros 1:1",
			"II. Pet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (ain)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (ain)", () => {
		assert.equal(p.parse("Youdas 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yoad 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (ain)", () => {
		const samples = [
			"Youdas 1:1",
			"Yoad 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil,Phlm (ain)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil,Phlm (ain)", () => {
		assert.equal(p.parse("Piri 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil,Phlm (ain)", () => {
		const samples = [
			"Piri 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (ain)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (ain)", () => {
		assert.equal(p.parse("Titus 1:1 - 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Matt 1-2").osis(), "Matt.1-Matt.2");
		assert.equal(p.parse("Titus 1:1 – 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Matt 1–2").osis(), "Matt.1-Matt.2");
		assert.equal(p.parse("Titus 1:1 — 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Matt 1—2").osis(), "Matt.1-Matt.2");
	});
});
describe("Parser helper should handle chapters (ain)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (ain)", () => {
		assert.equal(p.parse("Titus 1:1, chapter 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 chapter 6").osis(), "Matt.3.4,Matt.6");
	});
});
describe("Parser helper should handle book ranges (ain)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (ain)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yoannes - III Yoannes").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yoannes – III Yoannes").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yoannes — III Yoannes").osis(), "1John.1-3John.1");
	});
});
describe("Parser helper should handle boundaries (ain)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle boundaries (ain)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("—Matt—").osis(), "Matt.1-Matt.28");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("“Matt 1:1”").osis(), "Matt.1.1");
	});
});
