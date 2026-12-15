import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/mtp.js";

describe("Localized book Rev (mtp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (mtp)", () => {
		assert.equal(p.parse("'Aapokalipsis 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (mtp)", () => {
		const samples = [
			"'Aapokalipsis 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (mtp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (mtp)", () => {
		assert.equal(p.parse("Maatewoh Yààmeh 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (mtp)", () => {
		const samples = [
			"Maatewoh Yààmeh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (mtp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (mtp)", () => {
		assert.equal(p.parse("Mààlhkos Yààmeh 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (mtp)", () => {
		const samples = [
			"Mààlhkos Yààmeh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (mtp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (mtp)", () => {
		assert.equal(p.parse("Luukas Yààmeh 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (mtp)", () => {
		const samples = [
			"Luukas Yààmeh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (mtp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (mtp)", () => {
		assert.equal(p.parse("Jwàành Yààmeh 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (mtp)", () => {
		const samples = [
			"Jwàành Yààmeh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (mtp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (mtp)", () => {
		assert.equal(p.parse("1 Jwàành 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jwàành 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (mtp)", () => {
		const samples = [
			"1 Jwàành 1:1",
			"1. Jwàành 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (mtp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (mtp)", () => {
		assert.equal(p.parse("2 Jwàành 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jwàành 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (mtp)", () => {
		const samples = [
			"2 Jwàành 1:1",
			"2. Jwàành 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (mtp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (mtp)", () => {
		assert.equal(p.parse("3 Jwàành 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Jwàành 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (mtp)", () => {
		const samples = [
			"3 Jwàành 1:1",
			"3. Jwàành 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (mtp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (mtp)", () => {
		assert.equal(p.parse("'Aapostolhlhayis- Lhenhayh 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (mtp)", () => {
		const samples = [
			"'Aapostolhlhayis- Lhenhayh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (mtp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (mtp)", () => {
		assert.equal(p.parse("Loomalheleyh 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (mtp)", () => {
		const samples = [
			"Loomalheleyh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (mtp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (mtp)", () => {
		assert.equal(p.parse("1 Koolintolheleyh 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Koolintolheleyh 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (mtp)", () => {
		const samples = [
			"1 Koolintolheleyh 1:1",
			"1. Koolintolheleyh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (mtp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (mtp)", () => {
		assert.equal(p.parse("2 Koolintolheleyh 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Koolintolheleyh 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (mtp)", () => {
		const samples = [
			"2 Koolintolheleyh 1:1",
			"2. Koolintolheleyh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (mtp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (mtp)", () => {
		assert.equal(p.parse("Koolosaslheleyh 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (mtp)", () => {
		const samples = [
			"Koolosaslheleyh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (mtp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (mtp)", () => {
		assert.equal(p.parse("Waalasyalheleyh 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (mtp)", () => {
		const samples = [
			"Waalasyalheleyh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (mtp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (mtp)", () => {
		assert.equal(p.parse("'Eejwesolheleyh 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (mtp)", () => {
		const samples = [
			"'Eejwesolheleyh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (mtp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (mtp)", () => {
		assert.equal(p.parse("Jwiiliposlheleyh 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (mtp)", () => {
		const samples = [
			"Jwiiliposlheleyh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (mtp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (mtp)", () => {
		assert.equal(p.parse("1 Teesalonikalheleyh 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Teesalonikalheleyh 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (mtp)", () => {
		const samples = [
			"1 Teesalonikalheleyh 1:1",
			"1. Teesalonikalheleyh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (mtp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (mtp)", () => {
		assert.equal(p.parse("2 Teesalonikalheleyh 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Teesalonikalheleyh 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (mtp)", () => {
		const samples = [
			"2 Teesalonikalheleyh 1:1",
			"2. Teesalonikalheleyh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (mtp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (mtp)", () => {
		assert.equal(p.parse("1 Tiimotewoh 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tiimotewoh 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (mtp)", () => {
		const samples = [
			"1 Tiimotewoh 1:1",
			"1. Tiimotewoh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (mtp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (mtp)", () => {
		assert.equal(p.parse("2 Tiimotewoh 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tiimotewoh 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (mtp)", () => {
		const samples = [
			"2 Tiimotewoh 1:1",
			"2. Tiimotewoh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (mtp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (mtp)", () => {
		assert.equal(p.parse("Tiitoh 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (mtp)", () => {
		const samples = [
			"Tiitoh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (mtp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (mtp)", () => {
		assert.equal(p.parse("Jwiilemonh 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (mtp)", () => {
		const samples = [
			"Jwiilemonh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (mtp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (mtp)", () => {
		assert.equal(p.parse("'Eewlewolhayis 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (mtp)", () => {
		const samples = [
			"'Eewlewolhayis 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (mtp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (mtp)", () => {
		assert.equal(p.parse("Jwaakowoh 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (mtp)", () => {
		const samples = [
			"Jwaakowoh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (mtp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (mtp)", () => {
		assert.equal(p.parse("1 Tuuntehen' 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Tuuntehen' 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (mtp)", () => {
		const samples = [
			"1 Tuuntehen' 1:1",
			"1. Tuuntehen' 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (mtp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (mtp)", () => {
		assert.equal(p.parse("2 Tuuntehen' 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Tuuntehen' 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (mtp)", () => {
		const samples = [
			"2 Tuuntehen' 1:1",
			"2. Tuuntehen' 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (mtp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (mtp)", () => {
		assert.equal(p.parse("Jwuulas 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (mtp)", () => {
		const samples = [
			"Jwuulas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (mtp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (mtp)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jwàành - 3 Jwàành").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jwàành – 3 Jwàành").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jwàành — 3 Jwàành").osis(), "1John.1-3John.1");
	});
});
