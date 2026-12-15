import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/kcq.js";

describe("Localized book Rev (kcq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (kcq)", () => {
		assert.equal(p.parse("Tu̱u̱ Yu̱wani̱ Nkuwode 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Tyn 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (kcq)", () => {
		const samples = [
			"Tu̱u̱ Yu̱wani̱ Nkuwode 1:1",
			"Tyn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (kcq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (kcq)", () => {
		assert.equal(p.parse("Mati̱ya 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (kcq)", () => {
		const samples = [
			"Mati̱ya 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (kcq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (kcq)", () => {
		assert.equal(p.parse("Markus 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mar 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (kcq)", () => {
		const samples = [
			"Markus 1:1",
			"Mar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (kcq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (kcq)", () => {
		assert.equal(p.parse("Lukka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (kcq)", () => {
		const samples = [
			"Lukka 1:1",
			"Luk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (kcq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (kcq)", () => {
		assert.equal(p.parse("1Yu̱w 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yu̱wani̱ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yu̱wani̱ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (kcq)", () => {
		const samples = [
			"1Yu̱w 1:1",
			"1 Yu̱wani̱ 1:1",
			"1. Yu̱wani̱ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (kcq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (kcq)", () => {
		assert.equal(p.parse("2Yu̱w 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yu̱wani̱ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yu̱wani̱ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (kcq)", () => {
		const samples = [
			"2Yu̱w 1:1",
			"2 Yu̱wani̱ 1:1",
			"2. Yu̱wani̱ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (kcq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (kcq)", () => {
		assert.equal(p.parse("3 Yu̱wani̱ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Yu̱w 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (kcq)", () => {
		const samples = [
			"3 Yu̱wani̱ 1:1",
			"3Yu̱w 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (kcq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (kcq)", () => {
		assert.equal(p.parse("Yu̱wani̱ 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yu̱w 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (kcq)", () => {
		const samples = [
			"Yu̱wani̱ 1:1",
			"Yu̱w 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (kcq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (kcq)", () => {
		assert.equal(p.parse("Naki̱n 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Nak 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (kcq)", () => {
		const samples = [
			"Naki̱n 1:1",
			"Nak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (kcq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (kcq)", () => {
		assert.equal(p.parse("Nu̱ba Ro̱ma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Nro̱m 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (kcq)", () => {
		const samples = [
			"Nu̱ba Ro̱ma 1:1",
			"Nro̱m 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (kcq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (kcq)", () => {
		assert.equal(p.parse("1 Nu̱ba Korintiya 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Nu̱ba Korintiya 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Nkor 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (kcq)", () => {
		const samples = [
			"1 Nu̱ba Korintiya 1:1",
			"1. Nu̱ba Korintiya 1:1",
			"1Nkor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (kcq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (kcq)", () => {
		assert.equal(p.parse("2 Nu̱ba Korintiya 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Nu̱ba Korintiya 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Nkor 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (kcq)", () => {
		const samples = [
			"2 Nu̱ba Korintiya 1:1",
			"2. Nu̱ba Korintiya 1:1",
			"2Nkor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (kcq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (kcq)", () => {
		assert.equal(p.parse("Nu̱ba Kolossiya 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Nkol 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (kcq)", () => {
		const samples = [
			"Nu̱ba Kolossiya 1:1",
			"Nkol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (kcq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (kcq)", () => {
		assert.equal(p.parse("Nu̱ba Kalati̱ya 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Nkal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (kcq)", () => {
		const samples = [
			"Nu̱ba Kalati̱ya 1:1",
			"Nkal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (kcq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (kcq)", () => {
		assert.equal(p.parse("Nu̱ba Afi̱sa 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Nafi̱ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (kcq)", () => {
		const samples = [
			"Nu̱ba Afi̱sa 1:1",
			"Nafi̱ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (kcq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (kcq)", () => {
		assert.equal(p.parse("Nu̱ba Fi̱li̱bbi̱ya 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Nfi̱l 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (kcq)", () => {
		const samples = [
			"Nu̱ba Fi̱li̱bbi̱ya 1:1",
			"Nfi̱l 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (kcq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (kcq)", () => {
		assert.equal(p.parse("1 Nu̱ba Tassalo̱ni̱ka 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Nu̱ba Tassalo̱ni̱ka 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Ntas 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (kcq)", () => {
		const samples = [
			"1 Nu̱ba Tassalo̱ni̱ka 1:1",
			"1. Nu̱ba Tassalo̱ni̱ka 1:1",
			"1Ntas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (kcq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (kcq)", () => {
		assert.equal(p.parse("2 Nu̱ba Tassalo̱ni̱ka 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Nu̱ba Tassalo̱ni̱ka 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Ntas 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (kcq)", () => {
		const samples = [
			"2 Nu̱ba Tassalo̱ni̱ka 1:1",
			"2. Nu̱ba Tassalo̱ni̱ka 1:1",
			"2Ntas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (kcq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (kcq)", () => {
		assert.equal(p.parse("1 Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (kcq)", () => {
		const samples = [
			"1 Timoti 1:1",
			"1. Timoti 1:1",
			"1Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (kcq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (kcq)", () => {
		assert.equal(p.parse("2 Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (kcq)", () => {
		const samples = [
			"2 Timoti 1:1",
			"2. Timoti 1:1",
			"2Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (kcq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (kcq)", () => {
		assert.equal(p.parse("Titus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (kcq)", () => {
		const samples = [
			"Titus 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (kcq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (kcq)", () => {
		assert.equal(p.parse("Fi̱lmo̱n 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Fi̱ln 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (kcq)", () => {
		const samples = [
			"Fi̱lmo̱n 1:1",
			"Fi̱ln 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (kcq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (kcq)", () => {
		assert.equal(p.parse("Nu̱ba Yi̱braani̱ya 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Nyi̱b 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (kcq)", () => {
		const samples = [
			"Nu̱ba Yi̱braani̱ya 1:1",
			"Nyi̱b 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (kcq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (kcq)", () => {
		assert.equal(p.parse("Yakuba 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yak 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (kcq)", () => {
		const samples = [
			"Yakuba 1:1",
			"Yak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (kcq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (kcq)", () => {
		assert.equal(p.parse("1 Biturus 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Biturus 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Bit 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (kcq)", () => {
		const samples = [
			"1 Biturus 1:1",
			"1. Biturus 1:1",
			"1Bit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (kcq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (kcq)", () => {
		assert.equal(p.parse("2 Biturus 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Biturus 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Bit 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (kcq)", () => {
		const samples = [
			"2 Biturus 1:1",
			"2. Biturus 1:1",
			"2Bit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (kcq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (kcq)", () => {
		assert.equal(p.parse("Yawuda 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yaw 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (kcq)", () => {
		const samples = [
			"Yawuda 1:1",
			"Yaw 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (kcq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (kcq)", () => {
		assert.equal(p.parse("Titus 1:1 - 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Titus 1:1 – 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Titus 1:1 — 2").osis(), "Titus.1.1-Titus.1.2");
	});
});
describe("Parser helper should handle chapters (kcq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (kcq)", () => {
		assert.equal(p.parse("Titus 1:1, chapter 2").osis(), "Titus.1.1,Titus.2");
	});
});
describe("Parser helper should handle book ranges (kcq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (kcq)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yu̱w - 3 Yu̱wani̱").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yu̱w – 3 Yu̱wani̱").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yu̱w — 3 Yu̱wani̱").osis(), "1John.1-3John.1");
	});
});
