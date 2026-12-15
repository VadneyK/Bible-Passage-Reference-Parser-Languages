import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/dgr.js";

describe("Localized book Gen (dgr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (dgr)", () => {
		assert.equal(p.parse("Dànì Kèhoį̀wo 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (dgr)", () => {
		const samples = [
			"Dànì Kèhoį̀wo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (dgr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (dgr)", () => {
		assert.equal(p.parse("John Wenazhıı 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (dgr)", () => {
		const samples = [
			"John Wenazhıı 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (dgr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (dgr)", () => {
		assert.equal(p.parse("Matthew 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (dgr)", () => {
		const samples = [
			"Matthew 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (dgr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (dgr)", () => {
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (dgr)", () => {
		const samples = [
			"Mark 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (dgr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (dgr)", () => {
		assert.equal(p.parse("Luke 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (dgr)", () => {
		const samples = [
			"Luke 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (dgr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (dgr)", () => {
		assert.equal(p.parse("1 John 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. John 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (dgr)", () => {
		const samples = [
			"1 John 1:1",
			"1. John 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (dgr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (dgr)", () => {
		assert.equal(p.parse("2 John 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. John 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (dgr)", () => {
		const samples = [
			"2 John 1:1",
			"2. John 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (dgr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (dgr)", () => {
		assert.equal(p.parse("3 John 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. John 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (dgr)", () => {
		const samples = [
			"3 John 1:1",
			"3. John 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (dgr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (dgr)", () => {
		assert.equal(p.parse("John 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (dgr)", () => {
		const samples = [
			"John 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (dgr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (dgr)", () => {
		assert.equal(p.parse("Zezì Wecheekeèdeè 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (dgr)", () => {
		const samples = [
			"Zezì Wecheekeèdeè 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (dgr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (dgr)", () => {
		assert.equal(p.parse("Rome 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (dgr)", () => {
		const samples = [
			"Rome 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (dgr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (dgr)", () => {
		assert.equal(p.parse("1 Corınth 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Corınth 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (dgr)", () => {
		const samples = [
			"1 Corınth 1:1",
			"1. Corınth 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (dgr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (dgr)", () => {
		assert.equal(p.parse("2 Corınth 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Corınth 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (dgr)", () => {
		const samples = [
			"2 Corınth 1:1",
			"2. Corınth 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (dgr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (dgr)", () => {
		assert.equal(p.parse("Colosse 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (dgr)", () => {
		const samples = [
			"Colosse 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (dgr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (dgr)", () => {
		assert.equal(p.parse("Galatıa 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (dgr)", () => {
		const samples = [
			"Galatıa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (dgr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (dgr)", () => {
		assert.equal(p.parse("Ephesus 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (dgr)", () => {
		const samples = [
			"Ephesus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (dgr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (dgr)", () => {
		assert.equal(p.parse("Phılıppı 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (dgr)", () => {
		const samples = [
			"Phılıppı 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (dgr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (dgr)", () => {
		assert.equal(p.parse("1 Thessalonıca 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Thessalonıca 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (dgr)", () => {
		const samples = [
			"1 Thessalonıca 1:1",
			"1. Thessalonıca 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (dgr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (dgr)", () => {
		assert.equal(p.parse("2 Thessalonıca 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Thessalonıca 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (dgr)", () => {
		const samples = [
			"2 Thessalonıca 1:1",
			"2. Thessalonıca 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (dgr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (dgr)", () => {
		assert.equal(p.parse("1 Tımothy 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tımothy 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (dgr)", () => {
		const samples = [
			"1 Tımothy 1:1",
			"1. Tımothy 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (dgr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (dgr)", () => {
		assert.equal(p.parse("2 Tımothy 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tımothy 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (dgr)", () => {
		const samples = [
			"2 Tımothy 1:1",
			"2. Tımothy 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (dgr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (dgr)", () => {
		assert.equal(p.parse("Tıtus 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (dgr)", () => {
		const samples = [
			"Tıtus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (dgr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (dgr)", () => {
		assert.equal(p.parse("Phılemon 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (dgr)", () => {
		const samples = [
			"Phılemon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (dgr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (dgr)", () => {
		assert.equal(p.parse("Hebrew 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (dgr)", () => {
		const samples = [
			"Hebrew 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (dgr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (dgr)", () => {
		assert.equal(p.parse("James 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (dgr)", () => {
		const samples = [
			"James 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (dgr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (dgr)", () => {
		assert.equal(p.parse("1 Peter 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Peter 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (dgr)", () => {
		const samples = [
			"1 Peter 1:1",
			"1. Peter 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (dgr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (dgr)", () => {
		assert.equal(p.parse("2 Peter 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Peter 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (dgr)", () => {
		const samples = [
			"2 Peter 1:1",
			"2. Peter 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (dgr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (dgr)", () => {
		assert.equal(p.parse("Jude 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (dgr)", () => {
		const samples = [
			"Jude 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (dgr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (dgr)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 John - 3 John").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 John – 3 John").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 John — 3 John").osis(), "1John.1-3John.1");
	});
});
