import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/bfm.js";

describe("Localized book Rev (bfm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (bfm)", () => {
		assert.equal(p.parse("Etyə̂yn ə paynsêzè 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ety 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (bfm)", () => {
		const samples = [
			"Etyə̂yn ə paynsêzè 1:1",
			"Ety 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (bfm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (bfm)", () => {
		assert.equal(p.parse("Matyò 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (bfm)", () => {
		const samples = [
			"Matyò 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (bfm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (bfm)", () => {
		assert.equal(p.parse("Mâk 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (bfm)", () => {
		const samples = [
			"Mâk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (bfm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (bfm)", () => {
		assert.equal(p.parse("Lûk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (bfm)", () => {
		const samples = [
			"Lûk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (bfm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (bfm)", () => {
		assert.equal(p.parse("1Njɔ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Njɔyn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Njɔyn 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (bfm)", () => {
		const samples = [
			"1Njɔ 1:1",
			"1 Njɔyn 1:1",
			"1. Njɔyn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (bfm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (bfm)", () => {
		assert.equal(p.parse("2Njɔ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Njɔyn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Njɔyn 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (bfm)", () => {
		const samples = [
			"2Njɔ 1:1",
			"2 Njɔyn 1:1",
			"2. Njɔyn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (bfm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (bfm)", () => {
		assert.equal(p.parse("3 Njɔyn 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Njɔ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (bfm)", () => {
		const samples = [
			"3 Njɔyn 1:1",
			"3Njɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (bfm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (bfm)", () => {
		assert.equal(p.parse("Njɔyn 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Njɔ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (bfm)", () => {
		const samples = [
			"Njɔyn 1:1",
			"Njɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (bfm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (bfm)", () => {
		assert.equal(p.parse("Ətefɨ̂aʼ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Efɨ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (bfm)", () => {
		const samples = [
			"Ətefɨ̂aʼ 1:1",
			"Efɨ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (bfm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (bfm)", () => {
		assert.equal(p.parse("Lûm 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (bfm)", () => {
		const samples = [
			"Lûm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (bfm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (bfm)", () => {
		assert.equal(p.parse("1 Kɔlìŋ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kɔlìŋ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Kɔ̀l 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (bfm)", () => {
		const samples = [
			"1 Kɔlìŋ 1:1",
			"1. Kɔlìŋ 1:1",
			"1Kɔ̀l 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (bfm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (bfm)", () => {
		assert.equal(p.parse("2 Kolìŋ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kolìŋ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Kɔl 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (bfm)", () => {
		const samples = [
			"2 Kolìŋ 1:1",
			"2. Kolìŋ 1:1",
			"2Kɔl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (bfm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (bfm)", () => {
		assert.equal(p.parse("Kòlosè 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kòl 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (bfm)", () => {
		const samples = [
			"Kòlosè 1:1",
			"Kòl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (bfm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (bfm)", () => {
		assert.equal(p.parse("Ngàleshyà 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Ngà 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (bfm)", () => {
		const samples = [
			"Ngàleshyà 1:1",
			"Ngà 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (bfm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (bfm)", () => {
		assert.equal(p.parse("Ɛfesùs 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ɛfe 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (bfm)", () => {
		const samples = [
			"Ɛfesùs 1:1",
			"Ɛfe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (bfm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (bfm)", () => {
		assert.equal(p.parse("Filìpây 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fil 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (bfm)", () => {
		const samples = [
			"Filìpây 1:1",
			"Fil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (bfm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (bfm)", () => {
		assert.equal(p.parse("1 Tèsàlonikà 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tèsàlonikà 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Tès 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (bfm)", () => {
		const samples = [
			"1 Tèsàlonikà 1:1",
			"1. Tèsàlonikà 1:1",
			"1Tès 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (bfm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (bfm)", () => {
		assert.equal(p.parse("2 Tèsàlonikà 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tèsàlonikà 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Tès 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (bfm)", () => {
		const samples = [
			"2 Tèsàlonikà 1:1",
			"2. Tèsàlonikà 1:1",
			"2Tès 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (bfm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (bfm)", () => {
		assert.equal(p.parse("1 Timotì 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timotì 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (bfm)", () => {
		const samples = [
			"1 Timotì 1:1",
			"1. Timotì 1:1",
			"1Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (bfm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (bfm)", () => {
		assert.equal(p.parse("2 Timotì 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timotì 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (bfm)", () => {
		const samples = [
			"2 Timotì 1:1",
			"2. Timotì 1:1",
			"2Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (bfm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (bfm)", () => {
		assert.equal(p.parse("Taytùs 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tay 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (bfm)", () => {
		const samples = [
			"Taytùs 1:1",
			"Tay 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (bfm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (bfm)", () => {
		assert.equal(p.parse("Filemùyn 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Flm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (bfm)", () => {
		const samples = [
			"Filemùyn 1:1",
			"Flm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (bfm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (bfm)", () => {
		assert.equal(p.parse("Ipilù 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ipi 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (bfm)", () => {
		const samples = [
			"Ipilù 1:1",
			"Ipi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (bfm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (bfm)", () => {
		assert.equal(p.parse("Njə̂m 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Njə̂ 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (bfm)", () => {
		const samples = [
			"Njə̂m 1:1",
			"Njə̂ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (bfm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (bfm)", () => {
		assert.equal(p.parse("1 Pità 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pità 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pit 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (bfm)", () => {
		const samples = [
			"1 Pità 1:1",
			"1. Pità 1:1",
			"1Pit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (bfm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (bfm)", () => {
		assert.equal(p.parse("2 Pità 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pità 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pit 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (bfm)", () => {
		const samples = [
			"2 Pità 1:1",
			"2. Pità 1:1",
			"2Pit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (bfm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (bfm)", () => {
		assert.equal(p.parse("Njût 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Njû 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (bfm)", () => {
		const samples = [
			"Njût 1:1",
			"Njû 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (bfm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (bfm)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Njɔ - 3 Njɔyn").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Njɔ – 3 Njɔyn").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Njɔ — 3 Njɔyn").osis(), "1John.1-3John.1");
	});
});
