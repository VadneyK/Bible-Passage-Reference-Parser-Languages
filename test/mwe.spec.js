import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/mwe.js";

describe("Localized book Rev (mwe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (mwe)", () => {
		assert.equal(p.parse("Maunukulo 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ngb 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (mwe)", () => {
		const samples = [
			"Maunukulo 1:1",
			"Ngb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (mwe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (mwe)", () => {
		assert.equal(p.parse("Matei 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (mwe)", () => {
		const samples = [
			"Matei 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (mwe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (mwe)", () => {
		assert.equal(p.parse("Maliko 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mlk 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (mwe)", () => {
		const samples = [
			"Maliko 1:1",
			"Mlk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (mwe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (mwe)", () => {
		assert.equal(p.parse("Luka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (mwe)", () => {
		const samples = [
			"Luka 1:1",
			"Luk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (mwe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (mwe)", () => {
		assert.equal(p.parse("1 Yowana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Ywn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yowana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Ywn 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (mwe)", () => {
		const samples = [
			"1 Yowana 1:1",
			"1 Ywn 1:1",
			"1. Yowana 1:1",
			"1. Ywn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (mwe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (mwe)", () => {
		assert.equal(p.parse("2 Yowana 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Ywn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yowana 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Ywn 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (mwe)", () => {
		const samples = [
			"2 Yowana 1:1",
			"2 Ywn 1:1",
			"2. Yowana 1:1",
			"2. Ywn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (mwe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (mwe)", () => {
		assert.equal(p.parse("3 Yowana 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Ywn 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yowana 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Ywn 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (mwe)", () => {
		const samples = [
			"3 Yowana 1:1",
			"3 Ywn 1:1",
			"3. Yowana 1:1",
			"3. Ywn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (mwe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (mwe)", () => {
		assert.equal(p.parse("Yowana 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Ywn 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (mwe)", () => {
		const samples = [
			"Yowana 1:1",
			"Ywn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (mwe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (mwe)", () => {
		assert.equal(p.parse("Itendi 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Itd 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (mwe)", () => {
		const samples = [
			"Itendi 1:1",
			"Itd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (mwe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (mwe)", () => {
		assert.equal(p.parse("Bhalumi 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Blm 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (mwe)", () => {
		const samples = [
			"Bhalumi 1:1",
			"Blm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (mwe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (mwe)", () => {
		assert.equal(p.parse("1 Bhakolinto 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Bkt 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Bhakolinto 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Bkt 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (mwe)", () => {
		const samples = [
			"1 Bhakolinto 1:1",
			"1 Bkt 1:1",
			"1. Bhakolinto 1:1",
			"1. Bkt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (mwe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (mwe)", () => {
		assert.equal(p.parse("2 Bhakolinto 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Bkt 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Bhakolinto 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Bkt 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (mwe)", () => {
		const samples = [
			"2 Bhakolinto 1:1",
			"2 Bkt 1:1",
			"2. Bhakolinto 1:1",
			"2. Bkt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (mwe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (mwe)", () => {
		assert.equal(p.parse("Bhakoloshai 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Bks 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (mwe)", () => {
		const samples = [
			"Bhakoloshai 1:1",
			"Bks 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (mwe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (mwe)", () => {
		assert.equal(p.parse("Bhagalatia 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Bgt 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (mwe)", () => {
		const samples = [
			"Bhagalatia 1:1",
			"Bgt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (mwe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (mwe)", () => {
		assert.equal(p.parse("Bhaepheso 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Bep 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (mwe)", () => {
		const samples = [
			"Bhaepheso 1:1",
			"Bep 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (mwe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (mwe)", () => {
		assert.equal(p.parse("Bhapilipi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Bpp 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (mwe)", () => {
		const samples = [
			"Bhapilipi 1:1",
			"Bpp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (mwe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (mwe)", () => {
		assert.equal(p.parse("1 Bhateshalonike 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Btl 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Bhateshalonike 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Btl 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (mwe)", () => {
		const samples = [
			"1 Bhateshalonike 1:1",
			"1 Btl 1:1",
			"1. Bhateshalonike 1:1",
			"1. Btl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (mwe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (mwe)", () => {
		assert.equal(p.parse("2 Bhateshalonike 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Btl 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Bhateshalonike 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Btl 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (mwe)", () => {
		const samples = [
			"2 Bhateshalonike 1:1",
			"2 Btl 1:1",
			"2. Bhateshalonike 1:1",
			"2. Btl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (mwe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (mwe)", () => {
		assert.equal(p.parse("1 Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tms 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tms 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (mwe)", () => {
		const samples = [
			"1 Timoteo 1:1",
			"1 Tms 1:1",
			"1. Timoteo 1:1",
			"1. Tms 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (mwe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (mwe)", () => {
		assert.equal(p.parse("2 Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tms 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tms 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (mwe)", () => {
		const samples = [
			"2 Timoteo 1:1",
			"2 Tms 1:1",
			"2. Timoteo 1:1",
			"2. Tms 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (mwe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (mwe)", () => {
		assert.equal(p.parse("Tito 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tts 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (mwe)", () => {
		const samples = [
			"Tito 1:1",
			"Tts 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (mwe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (mwe)", () => {
		assert.equal(p.parse("Pilimoni 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Plm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (mwe)", () => {
		const samples = [
			"Pilimoni 1:1",
			"Plm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (mwe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (mwe)", () => {
		assert.equal(p.parse("Bhaebhulania 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Beb 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (mwe)", () => {
		const samples = [
			"Bhaebhulania 1:1",
			"Beb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (mwe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (mwe)", () => {
		assert.equal(p.parse("Yakobho 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Ykb 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (mwe)", () => {
		const samples = [
			"Yakobho 1:1",
			"Ykb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (mwe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (mwe)", () => {
		assert.equal(p.parse("1 Petili 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Ptl 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Petili 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Ptl 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (mwe)", () => {
		const samples = [
			"1 Petili 1:1",
			"1 Ptl 1:1",
			"1. Petili 1:1",
			"1. Ptl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (mwe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (mwe)", () => {
		assert.equal(p.parse("2 Petili 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Ptl 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Petili 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Ptl 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (mwe)", () => {
		const samples = [
			"2 Petili 1:1",
			"2 Ptl 1:1",
			"2. Petili 1:1",
			"2. Ptl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (mwe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (mwe)", () => {
		assert.equal(p.parse("Yuda 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yud 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (mwe)", () => {
		const samples = [
			"Yuda 1:1",
			"Yud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (mwe)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (mwe)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yowana - 3 Yowana").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yowana – 3 Yowana").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yowana — 3 Yowana").osis(), "1John.1-3John.1");
	});
});
