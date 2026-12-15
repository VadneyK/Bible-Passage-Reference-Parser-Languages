import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/jit.js";

describe("Localized book Rev (jit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (jit)", () => {
		assert.equal(p.parse("Okuswerurirwa 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Obhusweruro 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (jit)", () => {
		const samples = [
			"Okuswerurirwa 1:1",
			"Obhusweruro 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (jit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (jit)", () => {
		assert.equal(p.parse("Mataayo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matayo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mt. 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (jit)", () => {
		const samples = [
			"Mataayo 1:1",
			"Matayo 1:1",
			"Mt. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (jit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (jit)", () => {
		assert.equal(p.parse("Maariko 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mariko 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mk. 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (jit)", () => {
		const samples = [
			"Maariko 1:1",
			"Mariko 1:1",
			"Mk. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (jit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (jit)", () => {
		assert.equal(p.parse("Ruuka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lk. 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (jit)", () => {
		const samples = [
			"Ruuka 1:1",
			"Luka 1:1",
			"Lk. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (jit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (jit)", () => {
		assert.equal(p.parse("1 Yowana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yoana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yo. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yowana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yoana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yo. 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (jit)", () => {
		const samples = [
			"1 Yowana 1:1",
			"1 Yoana 1:1",
			"1 Yo. 1:1",
			"1. Yowana 1:1",
			"1. Yoana 1:1",
			"1. Yo. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (jit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (jit)", () => {
		assert.equal(p.parse("2 Yowana 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yoana 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yo. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yowana 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yoana 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yo. 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (jit)", () => {
		const samples = [
			"2 Yowana 1:1",
			"2 Yoana 1:1",
			"2 Yo. 1:1",
			"2. Yowana 1:1",
			"2. Yoana 1:1",
			"2. Yo. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (jit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (jit)", () => {
		assert.equal(p.parse("3 Yowana 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yoana 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yo. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yowana 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yoana 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yo. 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (jit)", () => {
		const samples = [
			"3 Yowana 1:1",
			"3 Yoana 1:1",
			"3 Yo. 1:1",
			"3. Yowana 1:1",
			"3. Yoana 1:1",
			"3. Yo. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (jit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (jit)", () => {
		assert.equal(p.parse("Yowana 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yoana 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yo. 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (jit)", () => {
		const samples = [
			"Yowana 1:1",
			"Yoana 1:1",
			"Yo. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (jit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (jit)", () => {
		assert.equal(p.parse("Ebhikorwa bhya Jitumwa 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Ebikorwa 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (jit)", () => {
		const samples = [
			"Ebhikorwa bhya Jitumwa 1:1",
			"Ebikorwa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (jit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (jit)", () => {
		assert.equal(p.parse("Abharuumi 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Barumi 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (jit)", () => {
		const samples = [
			"Abharuumi 1:1",
			"Barumi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (jit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (jit)", () => {
		assert.equal(p.parse("1 Abhakoriito 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Bakorinto 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Bakor. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Abhakoriito 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Bakorinto 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Bakor. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (jit)", () => {
		const samples = [
			"1 Abhakoriito 1:1",
			"1 Bakorinto 1:1",
			"1 Bakor. 1:1",
			"1. Abhakoriito 1:1",
			"1. Bakorinto 1:1",
			"1. Bakor. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (jit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (jit)", () => {
		assert.equal(p.parse("2 Abhakoriito 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Bakorinto 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Bakor. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Abhakoriito 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Bakorinto 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Bakor. 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (jit)", () => {
		const samples = [
			"2 Abhakoriito 1:1",
			"2 Bakorinto 1:1",
			"2 Bakor. 1:1",
			"2. Abhakoriito 1:1",
			"2. Bakorinto 1:1",
			"2. Bakor. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (jit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (jit)", () => {
		assert.equal(p.parse("Abhakorosaayi 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Bakolosai 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Bakol. 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (jit)", () => {
		const samples = [
			"Abhakorosaayi 1:1",
			"Bakolosai 1:1",
			"Bakol. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (jit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (jit)", () => {
		assert.equal(p.parse("Abhagaraatiya 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("BaGalatia 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Bagal. 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (jit)", () => {
		const samples = [
			"Abhagaraatiya 1:1",
			"BaGalatia 1:1",
			"Bagal. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (jit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (jit)", () => {
		assert.equal(p.parse("Abhayefeeso 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("BaEfeso 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Baef. 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (jit)", () => {
		const samples = [
			"Abhayefeeso 1:1",
			"BaEfeso 1:1",
			"Baef. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (jit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (jit)", () => {
		assert.equal(p.parse("Abhafiriipi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("BaFilipi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Bafil. 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (jit)", () => {
		const samples = [
			"Abhafiriipi 1:1",
			"BaFilipi 1:1",
			"Bafil. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (jit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (jit)", () => {
		assert.equal(p.parse("1 Abhatesaroonike 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Batesalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Bates. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Abhatesaroonike 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Batesalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Bates. 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (jit)", () => {
		const samples = [
			"1 Abhatesaroonike 1:1",
			"1 Batesalonika 1:1",
			"1 Bates. 1:1",
			"1. Abhatesaroonike 1:1",
			"1. Batesalonika 1:1",
			"1. Bates. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (jit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (jit)", () => {
		assert.equal(p.parse("2 Abhatesaroonike 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Batesalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Bates. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Abhatesaroonike 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Batesalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Bates. 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (jit)", () => {
		const samples = [
			"2 Abhatesaroonike 1:1",
			"2 Batesalonika 1:1",
			"2 Bates. 1:1",
			"2. Abhatesaroonike 1:1",
			"2. Batesalonika 1:1",
			"2. Bates. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (jit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (jit)", () => {
		assert.equal(p.parse("1 Timoteewo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoteewo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim. 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (jit)", () => {
		const samples = [
			"1 Timoteewo 1:1",
			"1 Timoteo 1:1",
			"1 Tim. 1:1",
			"1. Timoteewo 1:1",
			"1. Timoteo 1:1",
			"1. Tim. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (jit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (jit)", () => {
		assert.equal(p.parse("2 Timoteewo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoteewo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim. 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (jit)", () => {
		const samples = [
			"2 Timoteewo 1:1",
			"2 Timoteo 1:1",
			"2 Tim. 1:1",
			"2. Timoteewo 1:1",
			"2. Timoteo 1:1",
			"2. Tim. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (jit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (jit)", () => {
		assert.equal(p.parse("Tiito 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tito 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (jit)", () => {
		const samples = [
			"Tiito 1:1",
			"Tito 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (jit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (jit)", () => {
		assert.equal(p.parse("Firemooni 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filemoni 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filem. 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (jit)", () => {
		const samples = [
			"Firemooni 1:1",
			"Filemoni 1:1",
			"Filem. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (jit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (jit)", () => {
		assert.equal(p.parse("Abhayebhuraniya 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Baeburania 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Baeb. 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (jit)", () => {
		const samples = [
			"Abhayebhuraniya 1:1",
			"Baeburania 1:1",
			"Baeb. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (jit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (jit)", () => {
		assert.equal(p.parse("Yakobho 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yakob. 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yakobo 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (jit)", () => {
		const samples = [
			"Yakobho 1:1",
			"Yakob. 1:1",
			"Yakobo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (jit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (jit)", () => {
		assert.equal(p.parse("1 Peetero 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Petero 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pet. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Peetero 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Petero 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pet. 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (jit)", () => {
		const samples = [
			"1 Peetero 1:1",
			"1 Petero 1:1",
			"1 Pet. 1:1",
			"1. Peetero 1:1",
			"1. Petero 1:1",
			"1. Pet. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (jit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (jit)", () => {
		assert.equal(p.parse("2 Peetero 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Petero 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pet. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Peetero 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Petero 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pet. 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (jit)", () => {
		const samples = [
			"2 Peetero 1:1",
			"2 Petero 1:1",
			"2 Pet. 1:1",
			"2. Peetero 1:1",
			"2. Petero 1:1",
			"2. Pet. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (jit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (jit)", () => {
		assert.equal(p.parse("Yuuda 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yuda 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (jit)", () => {
		const samples = [
			"Yuuda 1:1",
			"Yuda 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (jit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (jit)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yowana - 3 Yowana").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yowana – 3 Yowana").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yowana — 3 Yowana").osis(), "1John.1-3John.1");
	});
});
