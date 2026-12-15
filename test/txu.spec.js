import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/txu.js";

describe("Localized book Rev (txu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (txu)", () => {
		assert.equal(p.parse("Mỳjja apôx 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ap 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (txu)", () => {
		const samples = [
			"Mỳjja apôx 1:1",
			"Ap 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (txu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (txu)", () => {
		assert.equal(p.parse("Matêu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (txu)", () => {
		const samples = [
			"Matêu 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (txu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (txu)", () => {
		assert.equal(p.parse("Makô 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mak 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (txu)", () => {
		const samples = [
			"Makô 1:1",
			"Mak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (txu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (txu)", () => {
		assert.equal(p.parse("Ruka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Ruk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (txu)", () => {
		const samples = [
			"Ruka 1:1",
			"Ruk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (txu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (txu)", () => {
		assert.equal(p.parse("Djuão kumrẽx 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Dju k 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (txu)", () => {
		const samples = [
			"Djuão kumrẽx 1:1",
			"Dju k 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (txu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (txu)", () => {
		assert.equal(p.parse("Djuãoo ino rer 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Dju o 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (txu)", () => {
		const samples = [
			"Djuãoo ino rer 1:1",
			"Dju o 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (txu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (txu)", () => {
		assert.equal(p.parse("Djuão rax 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Dju r 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (txu)", () => {
		const samples = [
			"Djuão rax 1:1",
			"Dju r 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (txu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (txu)", () => {
		assert.equal(p.parse("A Djuão 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("A Dju 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("A. Djuão 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("A. Dju 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Atãri Djuão 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Atãri Dju 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Atãri. Djuão 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Atãri. Dju 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (txu)", () => {
		const samples = [
			"A Djuão 1:1",
			"A Dju 1:1",
			"A. Djuão 1:1",
			"A. Dju 1:1",
			"Atãri Djuão 1:1",
			"Atãri Dju 1:1",
			"Atãri. Djuão 1:1",
			"Atãri. Dju 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (txu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (txu)", () => {
		assert.equal(p.parse("Metĩndjwỳnh Karõ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Kar 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (txu)", () => {
		const samples = [
			"Metĩndjwỳnh Karõ 1:1",
			"Kar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (txu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (txu)", () => {
		assert.equal(p.parse("Rôma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rô 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (txu)", () => {
		const samples = [
			"Rôma 1:1",
			"Rô 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (txu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (txu)", () => {
		assert.equal(p.parse("Kôritu kumrẽx 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Kô k 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (txu)", () => {
		const samples = [
			"Kôritu kumrẽx 1:1",
			"Kô k 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (txu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (txu)", () => {
		assert.equal(p.parse("A Kôritu 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("A Kô 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("A. Kôritu 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("A. Kô 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Atãri Kôritu 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Atãri Kô 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Atãri. Kôritu 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Atãri. Kô 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (txu)", () => {
		const samples = [
			"A Kôritu 1:1",
			"A Kô 1:1",
			"A. Kôritu 1:1",
			"A. Kô 1:1",
			"Atãri Kôritu 1:1",
			"Atãri Kô 1:1",
			"Atãri. Kôritu 1:1",
			"Atãri. Kô 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (txu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (txu)", () => {
		assert.equal(p.parse("Korxi 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kor 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (txu)", () => {
		const samples = [
			"Korxi 1:1",
			"Kor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (txu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (txu)", () => {
		assert.equal(p.parse("Garaxa 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gar 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (txu)", () => {
		const samples = [
			"Garaxa 1:1",
			"Gar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (txu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (txu)", () => {
		assert.equal(p.parse("Epexu 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ep 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (txu)", () => {
		const samples = [
			"Epexu 1:1",
			"Ep 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (txu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (txu)", () => {
		assert.equal(p.parse("Pirpu 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Pir 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (txu)", () => {
		const samples = [
			"Pirpu 1:1",
			"Pir 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (txu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (txu)", () => {
		assert.equal(p.parse("Texarônika kumrẽx 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Tex k 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (txu)", () => {
		const samples = [
			"Texarônika kumrẽx 1:1",
			"Tex k 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (txu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (txu)", () => {
		assert.equal(p.parse("A Texarônika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("A Tex 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("A. Texarônika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("A. Tex 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Atãri Texarônika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Atãri Tex 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Atãri. Texarônika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Atãri. Tex 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (txu)", () => {
		const samples = [
			"A Texarônika 1:1",
			"A Tex 1:1",
			"A. Texarônika 1:1",
			"A. Tex 1:1",
			"Atãri Texarônika 1:1",
			"Atãri Tex 1:1",
			"Atãri. Texarônika 1:1",
			"Atãri. Tex 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (txu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (txu)", () => {
		assert.equal(p.parse("Ximoxi kumrẽx 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Xim k 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (txu)", () => {
		const samples = [
			"Ximoxi kumrẽx 1:1",
			"Xim k 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (txu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (txu)", () => {
		assert.equal(p.parse("A Ximoxi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("A Xim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("A. Ximoxi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("A. Xim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Atãri Ximoxi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Atãri Xim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Atãri. Ximoxi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Atãri. Xim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (txu)", () => {
		const samples = [
			"A Ximoxi 1:1",
			"A Xim 1:1",
			"A. Ximoxi 1:1",
			"A. Xim 1:1",
			"Atãri Ximoxi 1:1",
			"Atãri Xim 1:1",
			"Atãri. Ximoxi 1:1",
			"Atãri. Xim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (txu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (txu)", () => {
		assert.equal(p.parse("Xitu 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Xit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (txu)", () => {
		const samples = [
			"Xitu 1:1",
			"Xit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (txu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (txu)", () => {
		assert.equal(p.parse("Piremõ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Pire 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (txu)", () => {
		const samples = [
			"Piremõ 1:1",
			"Pire 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (txu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (txu)", () => {
		assert.equal(p.parse("Mekbê idjaer 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Idja 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (txu)", () => {
		const samples = [
			"Mekbê idjaer 1:1",
			"Idja 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (txu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (txu)", () => {
		assert.equal(p.parse("Xijagu 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Xij 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (txu)", () => {
		const samples = [
			"Xijagu 1:1",
			"Xij 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (txu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (txu)", () => {
		assert.equal(p.parse("Pedru kumrẽx 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Ped k 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (txu)", () => {
		const samples = [
			"Pedru kumrẽx 1:1",
			"Ped k 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (txu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (txu)", () => {
		assert.equal(p.parse("A Pedru 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("A Ped 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("A. Pedru 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("A. Ped 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Atãri Pedru 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Atãri Ped 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Atãri. Pedru 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Atãri. Ped 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (txu)", () => {
		const samples = [
			"A Pedru 1:1",
			"A Ped 1:1",
			"A. Pedru 1:1",
			"A. Ped 1:1",
			"Atãri Pedru 1:1",
			"Atãri Ped 1:1",
			"Atãri. Pedru 1:1",
			"Atãri. Ped 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (txu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (txu)", () => {
		assert.equal(p.parse("Djuda 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (txu)", () => {
		const samples = [
			"Djuda 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (txu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (txu)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Djuão kumrẽx - Djuãoo ino rer").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Djuão kumrẽx – Djuãoo ino rer").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Djuão kumrẽx — Djuãoo ino rer").osis(), "1John.1-3John.1");
	});
});
