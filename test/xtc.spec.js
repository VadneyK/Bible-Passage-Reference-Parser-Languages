import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/xtc.js";

describe("Localized book Rev (xtc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (xtc)", () => {
		assert.equal(p.parse("Tumma tanno Yasu 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (xtc)", () => {
		const samples = [
			"Tumma tanno Yasu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (xtc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (xtc)", () => {
		assert.equal(p.parse("Rawus 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (xtc)", () => {
		const samples = [
			"Rawus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (xtc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (xtc)", () => {
		assert.equal(p.parse("Yünan 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (xtc)", () => {
		const samples = [
			"Yünan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (xtc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (xtc)", () => {
		assert.equal(p.parse("Matta 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (xtc)", () => {
		const samples = [
			"Matta 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (xtc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (xtc)", () => {
		assert.equal(p.parse("Murkus 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (xtc)", () => {
		const samples = [
			"Murkus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (xtc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (xtc)", () => {
		assert.equal(p.parse("Lüüka 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (xtc)", () => {
		const samples = [
			"Lüüka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (xtc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (xtc)", () => {
		assert.equal(p.parse("1 Yühanna 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yühanna 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (xtc)", () => {
		const samples = [
			"1 Yühanna 1:1",
			"1. Yühanna 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (xtc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (xtc)", () => {
		assert.equal(p.parse("2 Yühanna 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yühanna 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (xtc)", () => {
		const samples = [
			"2 Yühanna 1:1",
			"2. Yühanna 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (xtc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (xtc)", () => {
		assert.equal(p.parse("3 Yühanna 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yühanna 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (xtc)", () => {
		const samples = [
			"3 Yühanna 1:1",
			"3. Yühanna 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (xtc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (xtc)", () => {
		assert.equal(p.parse("Yühanna 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (xtc)", () => {
		const samples = [
			"Yühanna 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (xtc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (xtc)", () => {
		assert.equal(p.parse("Kadafïïnï 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (xtc)", () => {
		const samples = [
			"Kadafïïnï 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (xtc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (xtc)", () => {
		assert.equal(p.parse("Rööma 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (xtc)", () => {
		const samples = [
			"Rööma 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (xtc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (xtc)", () => {
		assert.equal(p.parse("1 Kürünsüs 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kürünsüs 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (xtc)", () => {
		const samples = [
			"1 Kürünsüs 1:1",
			"1. Kürünsüs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (xtc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (xtc)", () => {
		assert.equal(p.parse("2 Kürünsüs 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kürünsüs 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (xtc)", () => {
		const samples = [
			"2 Kürünsüs 1:1",
			"2. Kürünsüs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (xtc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (xtc)", () => {
		assert.equal(p.parse("Kölösi 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (xtc)", () => {
		const samples = [
			"Kölösi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (xtc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (xtc)", () => {
		assert.equal(p.parse("Galatiya 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (xtc)", () => {
		const samples = [
			"Galatiya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (xtc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (xtc)", () => {
		assert.equal(p.parse("Afosus 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (xtc)", () => {
		const samples = [
			"Afosus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (xtc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (xtc)", () => {
		assert.equal(p.parse("Filippi 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (xtc)", () => {
		const samples = [
			"Filippi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (xtc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (xtc)", () => {
		assert.equal(p.parse("1 Tasalanükï 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tasalanükï 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (xtc)", () => {
		const samples = [
			"1 Tasalanükï 1:1",
			"1. Tasalanükï 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (xtc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (xtc)", () => {
		assert.equal(p.parse("2 Tasalanükï 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tasalanükï 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (xtc)", () => {
		const samples = [
			"2 Tasalanükï 1:1",
			"2. Tasalanükï 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (xtc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (xtc)", () => {
		assert.equal(p.parse("1 Timosaws 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timosaws 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (xtc)", () => {
		const samples = [
			"1 Timosaws 1:1",
			"1. Timosaws 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (xtc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (xtc)", () => {
		assert.equal(p.parse("2 Timosaws 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timosaws 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (xtc)", () => {
		const samples = [
			"2 Timosaws 1:1",
			"2. Timosaws 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (xtc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (xtc)", () => {
		assert.equal(p.parse("Tito 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (xtc)", () => {
		const samples = [
			"Tito 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (xtc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (xtc)", () => {
		assert.equal(p.parse("Filimon 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (xtc)", () => {
		const samples = [
			"Filimon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (xtc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (xtc)", () => {
		assert.equal(p.parse("Ebraniin 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (xtc)", () => {
		const samples = [
			"Ebraniin 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (xtc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (xtc)", () => {
		assert.equal(p.parse("Yaguub 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (xtc)", () => {
		const samples = [
			"Yaguub 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (xtc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (xtc)", () => {
		assert.equal(p.parse("1 Bütrüs 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Bütrüs 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (xtc)", () => {
		const samples = [
			"1 Bütrüs 1:1",
			"1. Bütrüs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (xtc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (xtc)", () => {
		assert.equal(p.parse("2 Bütrüs 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Bütrüs 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (xtc)", () => {
		const samples = [
			"2 Bütrüs 1:1",
			"2. Bütrüs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (xtc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (xtc)", () => {
		assert.equal(p.parse("Yahüüsa 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (xtc)", () => {
		const samples = [
			"Yahüüsa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (xtc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (xtc)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yühanna - 3 Yühanna").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yühanna – 3 Yühanna").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yühanna — 3 Yühanna").osis(), "1John.1-3John.1");
	});
});
