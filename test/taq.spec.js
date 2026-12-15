import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/taq.js";

describe("Localized book Rev (taq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (taq)", () => {
		assert.equal(p.parse("Tănăfalilt 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Tăn. 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (taq)", () => {
		const samples = [
			"Tănăfalilt 1:1",
			"Tăn. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (taq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (taq)", () => {
		assert.equal(p.parse("Mătti 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (taq)", () => {
		const samples = [
			"Mătti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (taq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (taq)", () => {
		assert.equal(p.parse("Marqəs 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (taq)", () => {
		const samples = [
			"Marqəs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (taq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (taq)", () => {
		assert.equal(p.parse("Luqa 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (taq)", () => {
		const samples = [
			"Luqa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (taq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (taq)", () => {
		assert.equal(p.parse("1 Exya 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Exya 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (taq)", () => {
		const samples = [
			"1 Exya 1:1",
			"1. Exya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (taq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (taq)", () => {
		assert.equal(p.parse("2 Exya 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Exya 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (taq)", () => {
		const samples = [
			"2 Exya 1:1",
			"2. Exya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (taq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (taq)", () => {
		assert.equal(p.parse("3 Exya 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Exya 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (taq)", () => {
		const samples = [
			"3 Exya 1:1",
			"3. Exya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (taq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (taq)", () => {
		assert.equal(p.parse("Exya 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (taq)", () => {
		const samples = [
			"Exya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (taq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (taq)", () => {
		assert.equal(p.parse("Ijităn n-inəmmušal 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Ijităn 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (taq)", () => {
		const samples = [
			"Ijităn n-inəmmušal 1:1",
			"Ijităn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (taq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (taq)", () => {
		assert.equal(p.parse("Kăl-Roma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Roma 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (taq)", () => {
		const samples = [
			"Kăl-Roma 1:1",
			"Roma 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (taq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (taq)", () => {
		assert.equal(p.parse("1 Kăl-Kurənta 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kur. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kăl-Kurənta 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kur. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (taq)", () => {
		const samples = [
			"1 Kăl-Kurənta 1:1",
			"1 Kur. 1:1",
			"1. Kăl-Kurənta 1:1",
			"1. Kur. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (taq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (taq)", () => {
		assert.equal(p.parse("2 Kăl-Kurənta 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kur. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kăl-Kurənta 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kur. 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (taq)", () => {
		const samples = [
			"2 Kăl-Kurənta 1:1",
			"2 Kur. 1:1",
			"2. Kăl-Kurənta 1:1",
			"2. Kur. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (taq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (taq)", () => {
		assert.equal(p.parse("Kăl-Kuləs 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kls 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (taq)", () => {
		const samples = [
			"Kăl-Kuləs 1:1",
			"Kls 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (taq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (taq)", () => {
		assert.equal(p.parse("Kăl-Gălasya 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Găl 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (taq)", () => {
		const samples = [
			"Kăl-Gălasya 1:1",
			"Găl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (taq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (taq)", () => {
		assert.equal(p.parse("Kăl-Ifăsus 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ifs 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (taq)", () => {
		const samples = [
			"Kăl-Ifăsus 1:1",
			"Ifs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (taq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (taq)", () => {
		assert.equal(p.parse("Kăl-Fəlibb 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Flb 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (taq)", () => {
		const samples = [
			"Kăl-Fəlibb 1:1",
			"Flb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (taq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (taq)", () => {
		assert.equal(p.parse("1 Kăl-Tăslonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tăs. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Kăl-Tăslonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tăs. 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (taq)", () => {
		const samples = [
			"1 Kăl-Tăslonika 1:1",
			"1 Tăs. 1:1",
			"1. Kăl-Tăslonika 1:1",
			"1. Tăs. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (taq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (taq)", () => {
		assert.equal(p.parse("2 Kăl-Tăslonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tăs. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Kăl-Tăslonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tăs. 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (taq)", () => {
		const samples = [
			"2 Kăl-Tăslonika 1:1",
			"2 Tăs. 1:1",
			"2. Kăl-Tăslonika 1:1",
			"2. Tăs. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (taq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (taq)", () => {
		assert.equal(p.parse("1 Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim. 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (taq)", () => {
		const samples = [
			"1 Timoti 1:1",
			"1 Tim. 1:1",
			"1. Timoti 1:1",
			"1. Tim. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (taq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (taq)", () => {
		assert.equal(p.parse("2 Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim. 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (taq)", () => {
		const samples = [
			"2 Timoti 1:1",
			"2 Tim. 1:1",
			"2. Timoti 1:1",
			"2. Tim. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (taq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (taq)", () => {
		assert.equal(p.parse("Titus 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (taq)", () => {
		const samples = [
			"Titus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (taq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (taq)", () => {
		assert.equal(p.parse("Fălyamon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Flmn 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (taq)", () => {
		const samples = [
			"Fălyamon 1:1",
			"Flmn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (taq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (taq)", () => {
		assert.equal(p.parse("Ɣăbranităn 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ɣăb. 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (taq)", () => {
		const samples = [
			"Ɣăbranităn 1:1",
			"Ɣăb. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (taq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (taq)", () => {
		assert.equal(p.parse("Yaqub 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (taq)", () => {
		const samples = [
			"Yaqub 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (taq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (taq)", () => {
		assert.equal(p.parse("1 Bəṭrus 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Bəṭrus 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (taq)", () => {
		const samples = [
			"1 Bəṭrus 1:1",
			"1. Bəṭrus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (taq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (taq)", () => {
		assert.equal(p.parse("2 Bəṭrus 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Bəṭrus 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (taq)", () => {
		const samples = [
			"2 Bəṭrus 1:1",
			"2. Bəṭrus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (taq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (taq)", () => {
		assert.equal(p.parse("Hudd 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (taq)", () => {
		const samples = [
			"Hudd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (taq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (taq)", () => {
		assert.equal(p.parse("Titus 1:1 - 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Titus 1:1 – 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Titus 1:1 — 2").osis(), "Titus.1.1-Titus.1.2");
	});
});
describe("Parser helper should handle chapters (taq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (taq)", () => {
		assert.equal(p.parse("Titus 1:1, chapter 2").osis(), "Titus.1.1,Titus.2");
	});
});
describe("Parser helper should handle book ranges (taq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (taq)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Exya - 3 Exya").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Exya – 3 Exya").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Exya — 3 Exya").osis(), "1John.1-3John.1");
	});
});
