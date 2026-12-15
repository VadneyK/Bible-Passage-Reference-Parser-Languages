import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/tiu.js";

describe("Localized book Rev (tiu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (tiu)", () => {
		assert.equal(p.parse("Paltiing 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Pal. 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (tiu)", () => {
		const samples = [
			"Paltiing 1:1",
			"Pal. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (tiu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (tiu)", () => {
		assert.equal(p.parse("Matyu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat. 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (tiu)", () => {
		const samples = [
			"Matyu 1:1",
			"Mat. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (tiu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (tiu)", () => {
		assert.equal(p.parse("Markus 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mar. 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (tiu)", () => {
		const samples = [
			"Markus 1:1",
			"Mar. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (tiu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (tiu)", () => {
		assert.equal(p.parse("Lukas 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk. 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (tiu)", () => {
		const samples = [
			"Lukas 1:1",
			"Luk. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (tiu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (tiu)", () => {
		assert.equal(p.parse("1 Juan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Juan 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (tiu)", () => {
		const samples = [
			"1 Juan 1:1",
			"1. Juan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (tiu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (tiu)", () => {
		assert.equal(p.parse("2 Juan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Juan 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (tiu)", () => {
		const samples = [
			"2 Juan 1:1",
			"2. Juan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (tiu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (tiu)", () => {
		assert.equal(p.parse("3 Juan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Juan 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (tiu)", () => {
		const samples = [
			"3 Juan 1:1",
			"3. Juan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (tiu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (tiu)", () => {
		assert.equal(p.parse("Juan 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (tiu)", () => {
		const samples = [
			"Juan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (tiu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (tiu)", () => {
		assert.equal(p.parse("Aramid 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Ara. 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (tiu)", () => {
		const samples = [
			"Aramid 1:1",
			"Ara. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (tiu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (tiu)", () => {
		assert.equal(p.parse("Rum. 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Ruma 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (tiu)", () => {
		const samples = [
			"Rum. 1:1",
			"Ruma 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (tiu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (tiu)", () => {
		assert.equal(p.parse("1 Kurintu 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kur. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kurintu 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kur. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (tiu)", () => {
		const samples = [
			"1 Kurintu 1:1",
			"1 Kur. 1:1",
			"1. Kurintu 1:1",
			"1. Kur. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (tiu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (tiu)", () => {
		assert.equal(p.parse("2 Kurintu 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kur. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kurintu 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kur. 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (tiu)", () => {
		const samples = [
			"2 Kurintu 1:1",
			"2 Kur. 1:1",
			"2. Kurintu 1:1",
			"2. Kur. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (tiu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (tiu)", () => {
		assert.equal(p.parse("Kulusas 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kul. 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (tiu)", () => {
		const samples = [
			"Kulusas 1:1",
			"Kul. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (tiu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (tiu)", () => {
		assert.equal(p.parse("Galasiya 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal. 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (tiu)", () => {
		const samples = [
			"Galasiya 1:1",
			"Gal. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (tiu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (tiu)", () => {
		assert.equal(p.parse("E̍pe̍su 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("E̍pe̍. 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (tiu)", () => {
		const samples = [
			"E̍pe̍su 1:1",
			"E̍pe̍. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (tiu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (tiu)", () => {
		assert.equal(p.parse("Pilipus 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Pil. 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (tiu)", () => {
		const samples = [
			"Pilipus 1:1",
			"Pil. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (tiu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (tiu)", () => {
		assert.equal(p.parse("1 Te̍salunika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Te̍s. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Te̍salunika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Te̍s. 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (tiu)", () => {
		const samples = [
			"1 Te̍salunika 1:1",
			"1 Te̍s. 1:1",
			"1. Te̍salunika 1:1",
			"1. Te̍s. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (tiu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (tiu)", () => {
		assert.equal(p.parse("2 Te̍salunika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Te̍s. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Te̍salunika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Te̍s. 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (tiu)", () => {
		const samples = [
			"2 Te̍salunika 1:1",
			"2 Te̍s. 1:1",
			"2. Te̍salunika 1:1",
			"2. Te̍s. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (tiu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (tiu)", () => {
		assert.equal(p.parse("1 Timutyu 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timutyu 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim. 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (tiu)", () => {
		const samples = [
			"1 Timutyu 1:1",
			"1 Tim. 1:1",
			"1. Timutyu 1:1",
			"1. Tim. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (tiu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (tiu)", () => {
		assert.equal(p.parse("2 Timutyu 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timutyu 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim. 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (tiu)", () => {
		const samples = [
			"2 Timutyu 1:1",
			"2 Tim. 1:1",
			"2. Timutyu 1:1",
			"2. Tim. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (tiu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (tiu)", () => {
		assert.equal(p.parse("Tit. 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Titu 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (tiu)", () => {
		const samples = [
			"Tit. 1:1",
			"Titu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (tiu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (tiu)", () => {
		assert.equal(p.parse("Pilimun 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Pilim. 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (tiu)", () => {
		const samples = [
			"Pilimun 1:1",
			"Pilim. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (tiu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (tiu)", () => {
		assert.equal(p.parse("He̍briyu 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("He̍b. 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (tiu)", () => {
		const samples = [
			"He̍briyu 1:1",
			"He̍b. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (tiu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (tiu)", () => {
		assert.equal(p.parse("Santiyagu 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("San. 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (tiu)", () => {
		const samples = [
			"Santiyagu 1:1",
			"San. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (tiu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (tiu)", () => {
		assert.equal(p.parse("1 Pe̍dru 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pe̍d. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pe̍dru 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pe̍d. 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (tiu)", () => {
		const samples = [
			"1 Pe̍dru 1:1",
			"1 Pe̍d. 1:1",
			"1. Pe̍dru 1:1",
			"1. Pe̍d. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (tiu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (tiu)", () => {
		assert.equal(p.parse("2 Pe̍dru 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pe̍d. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pe̍dru 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pe̍d. 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (tiu)", () => {
		const samples = [
			"2 Pe̍dru 1:1",
			"2 Pe̍d. 1:1",
			"2. Pe̍dru 1:1",
			"2. Pe̍d. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (tiu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (tiu)", () => {
		assert.equal(p.parse("Hudas 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Hud. 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (tiu)", () => {
		const samples = [
			"Hudas 1:1",
			"Hud. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (tiu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (tiu)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Juan - 3 Juan").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Juan – 3 Juan").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Juan — 3 Juan").osis(), "1John.1-3John.1");
	});
});
