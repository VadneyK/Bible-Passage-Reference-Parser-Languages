import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/ebr.js";

describe("Localized book Rev (ebr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (ebr)", () => {
		assert.equal(p.parse("Apokalísi 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (ebr)", () => {
		const samples = [
			"Apokalísi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (ebr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (ebr)", () => {
		assert.equal(p.parse("Ɔ́n wú Mat 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mathie 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (ebr)", () => {
		const samples = [
			"Ɔ́n wú Mat 1:1",
			"Mathie 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (ebr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (ebr)", () => {
		assert.equal(p.parse("Ɔ́n wú Mák 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mákhi 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (ebr)", () => {
		const samples = [
			"Ɔ́n wú Mák 1:1",
			"Mákhi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (ebr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (ebr)", () => {
		assert.equal(p.parse("Ɔ́n wú Lwik 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lwikhi 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (ebr)", () => {
		const samples = [
			"Ɔ́n wú Lwik 1:1",
			"Lwikhi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (ebr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (ebr)", () => {
		assert.equal(p.parse("Ɔ́n wú Jan 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jan 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (ebr)", () => {
		const samples = [
			"Ɔ́n wú Jan 1:1",
			"Jan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (ebr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (ebr)", () => {
		assert.equal(p.parse("1 Jan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jan 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (ebr)", () => {
		const samples = [
			"1 Jan 1:1",
			"1. Jan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (ebr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (ebr)", () => {
		assert.equal(p.parse("2 Jan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jan 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (ebr)", () => {
		const samples = [
			"2 Jan 1:1",
			"2. Jan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (ebr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (ebr)", () => {
		assert.equal(p.parse("3 Jan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Jan 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (ebr)", () => {
		const samples = [
			"3 Jan 1:1",
			"3. Jan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (ebr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (ebr)", () => {
		assert.equal(p.parse("Júmán Hrɔ́ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Ɔ́n wú Júm 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (ebr)", () => {
		const samples = [
			"Júmán Hrɔ́ 1:1",
			"Ɔ́n wú Júm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (ebr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (ebr)", () => {
		assert.equal(p.parse("Rɔ́mɛn Khúbhɛ́nɛ́n 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (ebr)", () => {
		const samples = [
			"Rɔ́mɛn Khúbhɛ́nɛ́n 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (ebr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (ebr)", () => {
		assert.equal(p.parse("1 Khorɛ́nthi Khúbhɛ́nɛ́n 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Khorɛ́nthi Khúbhɛ́nɛ́n 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Khor 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (ebr)", () => {
		const samples = [
			"1 Khorɛ́nthi Khúbhɛ́nɛ́n 1:1",
			"1. Khorɛ́nthi Khúbhɛ́nɛ́n 1:1",
			"1Khor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (ebr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (ebr)", () => {
		assert.equal(p.parse("2 Khorɛ́nthi Khúbhɛ́nɛ́n 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Khorɛ́nthi Khúbhɛ́nɛ́n 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Khor 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (ebr)", () => {
		const samples = [
			"2 Khorɛ́nthi Khúbhɛ́nɛ́n 1:1",
			"2. Khorɛ́nthi Khúbhɛ́nɛ́n 1:1",
			"2Khor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (ebr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (ebr)", () => {
		assert.equal(p.parse("Kholɔ́su Khúbhɛ́nɛ́n 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (ebr)", () => {
		const samples = [
			"Kholɔ́su Khúbhɛ́nɛ́n 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (ebr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (ebr)", () => {
		assert.equal(p.parse("Galáthi Khúbhɛ́nɛ́n 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (ebr)", () => {
		const samples = [
			"Galáthi Khúbhɛ́nɛ́n 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (ebr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (ebr)", () => {
		assert.equal(p.parse("Efɛ́zi Khúbhɛ́nɛ́n 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (ebr)", () => {
		const samples = [
			"Efɛ́zi Khúbhɛ́nɛ́n 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (ebr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (ebr)", () => {
		assert.equal(p.parse("Filíphu Khúbhɛ́nɛ́n 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (ebr)", () => {
		const samples = [
			"Filíphu Khúbhɛ́nɛ́n 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (ebr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (ebr)", () => {
		assert.equal(p.parse("1 Tesaloníkhi Khúbhɛ́nɛ́n 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tesaloníkhi 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesaloníkhi Khúbhɛ́nɛ́n 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesaloníkhi 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (ebr)", () => {
		const samples = [
			"1 Tesaloníkhi Khúbhɛ́nɛ́n 1:1",
			"1 Tesaloníkhi 1:1",
			"1. Tesaloníkhi Khúbhɛ́nɛ́n 1:1",
			"1. Tesaloníkhi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (ebr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (ebr)", () => {
		assert.equal(p.parse("2 Tesaloníkhi Khúbhɛ́nɛ́n, 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tesaloníkhi 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesaloníkhi Khúbhɛ́nɛ́n, 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesaloníkhi 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (ebr)", () => {
		const samples = [
			"2 Tesaloníkhi Khúbhɛ́nɛ́n, 1:1",
			"2 Tesaloníkhi 1:1",
			"2. Tesaloníkhi Khúbhɛ́nɛ́n, 1:1",
			"2. Tesaloníkhi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (ebr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (ebr)", () => {
		assert.equal(p.parse("1 Thimote 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Thimote 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (ebr)", () => {
		const samples = [
			"1 Thimote 1:1",
			"1. Thimote 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (ebr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (ebr)", () => {
		assert.equal(p.parse("2 Thimote 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Thimote 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (ebr)", () => {
		const samples = [
			"2 Thimote 1:1",
			"2. Thimote 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (ebr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (ebr)", () => {
		assert.equal(p.parse("Thite 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (ebr)", () => {
		const samples = [
			"Thite 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (ebr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (ebr)", () => {
		assert.equal(p.parse("Filemɔn 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (ebr)", () => {
		const samples = [
			"Filemɔn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (ebr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (ebr)", () => {
		assert.equal(p.parse("Ebrenɛ́n 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (ebr)", () => {
		const samples = [
			"Ebrenɛ́n 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (ebr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (ebr)", () => {
		assert.equal(p.parse("Jakhi 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (ebr)", () => {
		const samples = [
			"Jakhi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (ebr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (ebr)", () => {
		assert.equal(p.parse("1 Piɛ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Piɛ 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (ebr)", () => {
		const samples = [
			"1 Piɛ 1:1",
			"1. Piɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (ebr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (ebr)", () => {
		assert.equal(p.parse("2 Piɛ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Piɛ 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (ebr)", () => {
		const samples = [
			"2 Piɛ 1:1",
			"2. Piɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (ebr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (ebr)", () => {
		assert.equal(p.parse("Ɔ́n wú Jude 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jude 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (ebr)", () => {
		const samples = [
			"Ɔ́n wú Jude 1:1",
			"Jude 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (ebr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (ebr)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jan - 3 Jan").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jan – 3 Jan").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jan — 3 Jan").osis(), "1John.1-3John.1");
	});
});
