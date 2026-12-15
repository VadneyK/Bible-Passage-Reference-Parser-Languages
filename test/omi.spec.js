import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/omi.js";

describe("Localized book Gen (omi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (omi)", () => {
		assert.equal(p.parse("Edhozà 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Edh 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (omi)", () => {
		const samples = [
			"Edhozà 1:1",
			"Edh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (omi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (omi)", () => {
		assert.equal(p.parse("Tà Adhazà 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Adh 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (omi)", () => {
		const samples = [
			"Tà Adhazà 1:1",
			"Adh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (omi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (omi)", () => {
		assert.equal(p.parse("Màtáyò 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Màt 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (omi)", () => {
		const samples = [
			"Màtáyò 1:1",
			"Màt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (omi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (omi)", () => {
		assert.equal(p.parse("Márɨ́kò 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Már 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (omi)", () => {
		const samples = [
			"Márɨ́kò 1:1",
			"Már 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (omi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (omi)", () => {
		assert.equal(p.parse("Lúkà 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lúk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (omi)", () => {
		const samples = [
			"Lúkà 1:1",
			"Lúk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (omi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (omi)", () => {
		assert.equal(p.parse("1Yò 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yòwánɨ̀ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yòwánɨ̀ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (omi)", () => {
		const samples = [
			"1Yò 1:1",
			"1 Yòwánɨ̀ 1:1",
			"1. Yòwánɨ̀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (omi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (omi)", () => {
		assert.equal(p.parse("2Yò 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yòwánɨ̀ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yòwánɨ̀ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (omi)", () => {
		const samples = [
			"2Yò 1:1",
			"2 Yòwánɨ̀ 1:1",
			"2. Yòwánɨ̀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (omi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (omi)", () => {
		assert.equal(p.parse("3 Yòwánɨ̀ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Yò 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (omi)", () => {
		const samples = [
			"3 Yòwánɨ̀ 1:1",
			"3Yò 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (omi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (omi)", () => {
		assert.equal(p.parse("Yòwánɨ̀ 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yòw 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (omi)", () => {
		const samples = [
			"Yòwánɨ̀ 1:1",
			"Yòw 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (omi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (omi)", () => {
		assert.equal(p.parse("Àdzɨyo 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Àdz 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (omi)", () => {
		const samples = [
			"Àdzɨyo 1:1",
			"Àdz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (omi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (omi)", () => {
		assert.equal(p.parse("Rómà 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Róm 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (omi)", () => {
		const samples = [
			"Rómà 1:1",
			"Róm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (omi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (omi)", () => {
		assert.equal(p.parse("1 Kòrɨ̀nɨ́tò 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kòrɨ̀nɨ́tò 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Kò 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (omi)", () => {
		const samples = [
			"1 Kòrɨ̀nɨ́tò 1:1",
			"1. Kòrɨ̀nɨ́tò 1:1",
			"1Kò 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (omi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (omi)", () => {
		assert.equal(p.parse("2 Kòrɨ̀nɨ́tò 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kòrɨ̀nɨ́tò 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Kò 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (omi)", () => {
		const samples = [
			"2 Kòrɨ̀nɨ́tò 1:1",
			"2. Kòrɨ̀nɨ́tò 1:1",
			"2Kò 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (omi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (omi)", () => {
		assert.equal(p.parse("Kòlòsáyɨ̀ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kòl 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (omi)", () => {
		const samples = [
			"Kòlòsáyɨ̀ 1:1",
			"Kòl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (omi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (omi)", () => {
		assert.equal(p.parse("Gàlàtɨ́yà 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gàl 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (omi)", () => {
		const samples = [
			"Gàlàtɨ́yà 1:1",
			"Gàl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (omi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (omi)", () => {
		assert.equal(p.parse("Èfésò 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Èfé 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (omi)", () => {
		const samples = [
			"Èfésò 1:1",
			"Èfé 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (omi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (omi)", () => {
		assert.equal(p.parse("Fìlìpóyì 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fìl 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (omi)", () => {
		const samples = [
			"Fìlìpóyì 1:1",
			"Fìl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (omi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (omi)", () => {
		assert.equal(p.parse("1 Tèsàlònɨ́kè 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tèsàlònɨ́kè 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Tè 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (omi)", () => {
		const samples = [
			"1 Tèsàlònɨ́kè 1:1",
			"1. Tèsàlònɨ́kè 1:1",
			"1Tè 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (omi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (omi)", () => {
		assert.equal(p.parse("2 Tèsàlònɨ́kè 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tèsàlònɨ́kè 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Tè 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (omi)", () => {
		const samples = [
			"2 Tèsàlònɨ́kè 1:1",
			"2. Tèsàlònɨ́kè 1:1",
			"2Tè 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (omi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (omi)", () => {
		assert.equal(p.parse("1 Tɨ̀mòtɨ́yò 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tɨ̀mòtɨ́yò 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tɨ̀ 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (omi)", () => {
		const samples = [
			"1 Tɨ̀mòtɨ́yò 1:1",
			"1. Tɨ̀mòtɨ́yò 1:1",
			"1Tɨ̀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (omi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (omi)", () => {
		assert.equal(p.parse("2 Tɨ̀mòtɨ́yò 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tɨ̀mòtɨ́yò 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tɨ̀ 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (omi)", () => {
		const samples = [
			"2 Tɨ̀mòtɨ́yò 1:1",
			"2. Tɨ̀mòtɨ́yò 1:1",
			"2Tɨ̀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (omi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (omi)", () => {
		assert.equal(p.parse("Títò 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tít 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (omi)", () => {
		const samples = [
			"Títò 1:1",
			"Tít 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (omi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (omi)", () => {
		assert.equal(p.parse("Fɨ̀lɨ̀mó 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Flm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (omi)", () => {
		const samples = [
			"Fɨ̀lɨ̀mó 1:1",
			"Flm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (omi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (omi)", () => {
		assert.equal(p.parse("Èbérè 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Èbé 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (omi)", () => {
		const samples = [
			"Èbérè 1:1",
			"Èbé 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (omi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (omi)", () => {
		assert.equal(p.parse("Yàkóbò 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yàk 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (omi)", () => {
		const samples = [
			"Yàkóbò 1:1",
			"Yàk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (omi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (omi)", () => {
		assert.equal(p.parse("1 Pétòró 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pétòró 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pé 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (omi)", () => {
		const samples = [
			"1 Pétòró 1:1",
			"1. Pétòró 1:1",
			"1Pé 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (omi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (omi)", () => {
		assert.equal(p.parse("2 Pétòró 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pétòró 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pé 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (omi)", () => {
		const samples = [
			"2 Pétòró 1:1",
			"2. Pétòró 1:1",
			"2Pé 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (omi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (omi)", () => {
		assert.equal(p.parse("Yúdà 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yúd 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (omi)", () => {
		const samples = [
			"Yúdà 1:1",
			"Yúd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (omi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (omi)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yò - 3 Yòwánɨ̀").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yò – 3 Yòwánɨ̀").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yò — 3 Yòwánɨ̀").osis(), "1John.1-3John.1");
	});
});
