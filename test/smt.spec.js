import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/smt.js";

describe("Localized book Rev (smt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (smt)", () => {
		assert.equal(p.parse("Thuphuandoh 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Thup. 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (smt)", () => {
		const samples = [
			"Thuphuandoh 1:1",
			"Thup. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (smt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (smt)", () => {
		assert.equal(p.parse("Matthai 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat. 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (smt)", () => {
		const samples = [
			"Matthai 1:1",
			"Mat. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (smt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (smt)", () => {
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mrk. 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (smt)", () => {
		const samples = [
			"Mark 1:1",
			"Mrk. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (smt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (smt)", () => {
		assert.equal(p.parse("Luk. 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luke 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (smt)", () => {
		const samples = [
			"Luk. 1:1",
			"Luke 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (smt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (smt)", () => {
		assert.equal(p.parse("John I 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Jn. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Jn. 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (smt)", () => {
		const samples = [
			"John I 1:1",
			"I Jn. 1:1",
			"I. Jn. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (smt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (smt)", () => {
		assert.equal(p.parse("John II 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Jn. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Jn. 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (smt)", () => {
		const samples = [
			"John II 1:1",
			"II Jn. 1:1",
			"II. Jn. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (smt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (smt)", () => {
		assert.equal(p.parse("John III 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III Jn. 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (smt)", () => {
		const samples = [
			"John III 1:1",
			"III Jn. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (smt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (smt)", () => {
		assert.equal(p.parse("Jhn. 1:1").osis(), "John.1.1");
		assert.equal(p.parse("John 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (smt)", () => {
		const samples = [
			"Jhn. 1:1",
			"John 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (smt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (smt)", () => {
		assert.equal(p.parse("Silbawlte 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Sil. 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (smt)", () => {
		const samples = [
			"Silbawlte 1:1",
			"Sil. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (smt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (smt)", () => {
		assert.equal(p.parse("Romete 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom. 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (smt)", () => {
		const samples = [
			"Romete 1:1",
			"Rom. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (smt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (smt)", () => {
		assert.equal(p.parse("I Kor. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Kor. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Korinthte I 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (smt)", () => {
		const samples = [
			"I Kor. 1:1",
			"I. Kor. 1:1",
			"Korinthte I 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (smt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (smt)", () => {
		assert.equal(p.parse("II Kor. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Kor. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Korinthte II 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (smt)", () => {
		const samples = [
			"II Kor. 1:1",
			"II. Kor. 1:1",
			"Korinthte II 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (smt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (smt)", () => {
		assert.equal(p.parse("Kolossite 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol. 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (smt)", () => {
		const samples = [
			"Kolossite 1:1",
			"Kol. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (smt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (smt)", () => {
		assert.equal(p.parse("Galatiate 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal. 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (smt)", () => {
		const samples = [
			"Galatiate 1:1",
			"Gal. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (smt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (smt)", () => {
		assert.equal(p.parse("Ephesite 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Eph. 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (smt)", () => {
		const samples = [
			"Ephesite 1:1",
			"Eph. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (smt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (smt)", () => {
		assert.equal(p.parse("Philippite 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Phil. 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (smt)", () => {
		const samples = [
			"Philippite 1:1",
			"Phil. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (smt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (smt)", () => {
		assert.equal(p.parse("I Thess. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Thess. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Thessalonikate I 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (smt)", () => {
		const samples = [
			"I Thess. 1:1",
			"I. Thess. 1:1",
			"Thessalonikate I 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (smt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (smt)", () => {
		assert.equal(p.parse("II Thess. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Thess. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Thessalonikate II 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (smt)", () => {
		const samples = [
			"II Thess. 1:1",
			"II. Thess. 1:1",
			"Thessalonikate II 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (smt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (smt)", () => {
		assert.equal(p.parse("I Tim. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Tim. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Timothi I 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (smt)", () => {
		const samples = [
			"I Tim. 1:1",
			"I. Tim. 1:1",
			"Timothi I 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (smt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (smt)", () => {
		assert.equal(p.parse("II Tim. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Tim. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Timothi II 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (smt)", () => {
		const samples = [
			"II Tim. 1:1",
			"II. Tim. 1:1",
			"Timothi II 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (smt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (smt)", () => {
		assert.equal(p.parse("Tit. 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tita 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (smt)", () => {
		const samples = [
			"Tit. 1:1",
			"Tita 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (smt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (smt)", () => {
		assert.equal(p.parse("Philemon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Phile. 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (smt)", () => {
		const samples = [
			"Philemon 1:1",
			"Phile. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (smt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (smt)", () => {
		assert.equal(p.parse("Hebraite 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb. 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (smt)", () => {
		const samples = [
			"Hebraite 1:1",
			"Heb. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (smt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (smt)", () => {
		assert.equal(p.parse("Jakob 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jak. 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (smt)", () => {
		const samples = [
			"Jakob 1:1",
			"Jak. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (smt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (smt)", () => {
		assert.equal(p.parse("I Pet. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Pet. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Peter I 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (smt)", () => {
		const samples = [
			"I Pet. 1:1",
			"I. Pet. 1:1",
			"Peter I 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (smt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (smt)", () => {
		assert.equal(p.parse("II Pet. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Pet. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Peter II 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (smt)", () => {
		const samples = [
			"II Pet. 1:1",
			"II. Pet. 1:1",
			"Peter II 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (smt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (smt)", () => {
		assert.equal(p.parse("Jud. 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jude 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (smt)", () => {
		const samples = [
			"Jud. 1:1",
			"Jude 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (smt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (smt)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("John I - John III").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("John I – John III").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("John I — John III").osis(), "1John.1-3John.1");
	});
});
