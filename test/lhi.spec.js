import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/lhi.js";

describe("Localized book Rev (lhi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (lhi)", () => {
		assert.equal(p.parse("Pheq mar liq 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Pheq 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (lhi)", () => {
		const samples = [
			"Pheq mar liq 1:1",
			"Pheq 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (lhi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (lhi)", () => {
		assert.equal(p.parse("Mar thehr liq 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mth 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (lhi)", () => {
		const samples = [
			"Mar thehr liq 1:1",
			"Mth 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (lhi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (lhi)", () => {
		assert.equal(p.parse("Mar koq liq 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mk 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (lhi)", () => {
		const samples = [
			"Mar koq liq 1:1",
			"Mk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (lhi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (lhi)", () => {
		assert.equal(p.parse("Lud kar liq 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (lhi)", () => {
		const samples = [
			"Lud kar liq 1:1",
			"Lk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (lhi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (lhi)", () => {
		assert.equal(p.parse("1Yh 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yod hanr liq 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yod hanr liq 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (lhi)", () => {
		const samples = [
			"1Yh 1:1",
			"1 Yod hanr liq 1:1",
			"1. Yod hanr liq 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (lhi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (lhi)", () => {
		assert.equal(p.parse("2Yh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yod hanr liq 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yod hanr liq 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (lhi)", () => {
		const samples = [
			"2Yh 1:1",
			"2 Yod hanr liq 1:1",
			"2. Yod hanr liq 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (lhi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (lhi)", () => {
		assert.equal(p.parse("3 Yod hanr liq 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Yh 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (lhi)", () => {
		const samples = [
			"3 Yod hanr liq 1:1",
			"3Yh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (lhi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (lhi)", () => {
		assert.equal(p.parse("Yod hanr liq 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yh 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (lhi)", () => {
		const samples = [
			"Yod hanr liq 1:1",
			"Yh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (lhi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (lhi)", () => {
		assert.equal(p.parse("Cuh yad liq 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Cy 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (lhi)", () => {
		const samples = [
			"Cuh yad liq 1:1",
			"Cy 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (lhi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (lhi)", () => {
		assert.equal(p.parse("Rod maq liq 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rm 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (lhi)", () => {
		const samples = [
			"Rod maq liq 1:1",
			"Rm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (lhi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (lhi)", () => {
		assert.equal(p.parse("1 Kawd renr thuq liq 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kawd renr thuq liq 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1K 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (lhi)", () => {
		const samples = [
			"1 Kawd renr thuq liq 1:1",
			"1. Kawd renr thuq liq 1:1",
			"1K 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (lhi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (lhi)", () => {
		assert.equal(p.parse("2 Kawd renr thuq liq 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kawd renr thuq liq 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2K 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (lhi)", () => {
		const samples = [
			"2 Kawd renr thuq liq 1:1",
			"2. Kawd renr thuq liq 1:1",
			"2K 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (lhi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (lhi)", () => {
		assert.equal(p.parse("Kaw law sehd liq 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kl 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (lhi)", () => {
		const samples = [
			"Kaw law sehd liq 1:1",
			"Kl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (lhi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (lhi)", () => {
		assert.equal(p.parse("Gar lar tiq liq 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gl 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (lhi)", () => {
		const samples = [
			"Gar lar tiq liq 1:1",
			"Gl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (lhi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (lhi)", () => {
		assert.equal(p.parse("Ed fed suq liq 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ef 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (lhi)", () => {
		const samples = [
			"Ed fed suq liq 1:1",
			"Ef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (lhi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (lhi)", () => {
		assert.equal(p.parse("Phid lid piq liq 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Phi 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (lhi)", () => {
		const samples = [
			"Phid lid piq liq 1:1",
			"Phi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (lhi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (lhi)", () => {
		assert.equal(p.parse("1 Thed sar lawd niq liq 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Thed sar lawd niq liq 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1The 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (lhi)", () => {
		const samples = [
			"1 Thed sar lawd niq liq 1:1",
			"1. Thed sar lawd niq liq 1:1",
			"1The 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (lhi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (lhi)", () => {
		assert.equal(p.parse("2 Thed sar lawd niq liq 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Thed sar lawd niq liq 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2The 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (lhi)", () => {
		const samples = [
			"2 Thed sar lawd niq liq 1:1",
			"2. Thed sar lawd niq liq 1:1",
			"2The 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (lhi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (lhi)", () => {
		assert.equal(p.parse("1 Tiq mod ser liq 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tiq mod ser liq 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Ts 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (lhi)", () => {
		const samples = [
			"1 Tiq mod ser liq 1:1",
			"1. Tiq mod ser liq 1:1",
			"1Ts 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (lhi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (lhi)", () => {
		assert.equal(p.parse("2 Tiq mod ser liq 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tiq mod ser liq 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Ti 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (lhi)", () => {
		const samples = [
			"2 Tiq mod ser liq 1:1",
			"2. Tiq mod ser liq 1:1",
			"2Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (lhi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (lhi)", () => {
		assert.equal(p.parse("Tid tuq liq 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (lhi)", () => {
		const samples = [
			"Tid tuq liq 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (lhi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (lhi)", () => {
		assert.equal(p.parse("Phid lid monr liq 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Phlm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (lhi)", () => {
		const samples = [
			"Phid lid monr liq 1:1",
			"Phlm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (lhi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (lhi)", () => {
		assert.equal(p.parse("Her brehd liq 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("He 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (lhi)", () => {
		const samples = [
			"Her brehd liq 1:1",
			"He 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (lhi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (lhi)", () => {
		assert.equal(p.parse("Yar koq liq 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yk 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (lhi)", () => {
		const samples = [
			"Yar koq liq 1:1",
			"Yk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (lhi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (lhi)", () => {
		assert.equal(p.parse("1 Per truq liq 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Per truq liq 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pt 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (lhi)", () => {
		const samples = [
			"1 Per truq liq 1:1",
			"1. Per truq liq 1:1",
			"1Pt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (lhi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (lhi)", () => {
		assert.equal(p.parse("2 Per truq liq 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Per truq liq 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pt 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (lhi)", () => {
		const samples = [
			"2 Per truq liq 1:1",
			"2. Per truq liq 1:1",
			"2Pt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (lhi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (lhi)", () => {
		assert.equal(p.parse("Yud daq liq 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yd 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (lhi)", () => {
		const samples = [
			"Yud daq liq 1:1",
			"Yd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (lhi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (lhi)", () => {
		assert.equal(p.parse("Phlm 2 - 3").osis(), "Phlm.1.2-Phlm.1.3");
		assert.equal(p.parse("Phlm 2 – 3").osis(), "Phlm.1.2-Phlm.1.3");
		assert.equal(p.parse("Phlm 2 — 3").osis(), "Phlm.1.2-Phlm.1.3");
	});
});
describe("Parser helper should handle verses (lhi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle verses (lhi)", () => {
		assert.equal(p.parse("Phlm verse 6").osis(), "Phlm.1.6");
	});
});
describe("Parser helper should handle 'and' (lhi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'and' (lhi)", () => {
		assert.equal(p.parse("Phlm 2 & 6").osis(), "Phlm.1.2,Phlm.1.6");
	});
});
describe("Parser helper should handle book ranges (lhi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (lhi)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yh - 3 Yod hanr liq").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yh – 3 Yod hanr liq").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yh — 3 Yod hanr liq").osis(), "1John.1-3John.1");
	});
});
