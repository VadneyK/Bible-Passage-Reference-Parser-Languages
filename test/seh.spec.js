import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/seh.js";

describe("Localized book Rev (seh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (seh)", () => {
		assert.equal(p.parse("Cidziwiso 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Cid. 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Cid 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (seh)", () => {
		const samples = [
			"Cidziwiso 1:1",
			"Cid. 1:1",
			"Cid 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (seh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (seh)", () => {
		assert.equal(p.parse("Mattheo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mateu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mt. 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (seh)", () => {
		const samples = [
			"Mattheo 1:1",
			"Mateu 1:1",
			"Mat 1:1",
			"Mt. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (seh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (seh)", () => {
		assert.equal(p.parse("Marku 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mk. 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (seh)", () => {
		const samples = [
			"Marku 1:1",
			"Mk. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (seh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (seh)", () => {
		assert.equal(p.parse("Luka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lk. 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (seh)", () => {
		const samples = [
			"Luka 1:1",
			"Lk. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (seh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (seh)", () => {
		assert.equal(p.parse("1Jw. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1Jw 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Juwau 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Juwau 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (seh)", () => {
		const samples = [
			"1Jw. 1:1",
			"1Jw 1:1",
			"1 Juwau 1:1",
			"1. Juwau 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (seh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (seh)", () => {
		assert.equal(p.parse("2Jw. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2Jw 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Juwau 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Juwau 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (seh)", () => {
		const samples = [
			"2Jw. 1:1",
			"2Jw 1:1",
			"2 Juwau 1:1",
			"2. Juwau 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (seh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (seh)", () => {
		assert.equal(p.parse("3 Juwau 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Jw. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Jw 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (seh)", () => {
		const samples = [
			"3 Juwau 1:1",
			"3Jw. 1:1",
			"3Jw 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (seh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (seh)", () => {
		assert.equal(p.parse("Juwau 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jw. 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (seh)", () => {
		const samples = [
			"Juwau 1:1",
			"Jw. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (seh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (seh)", () => {
		assert.equal(p.parse("Mabasa a Apoxtolo 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Mabasa 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Mab. 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (seh)", () => {
		const samples = [
			"Mabasa a Apoxtolo 1:1",
			"Mabasa 1:1",
			"Mab. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (seh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (seh)", () => {
		assert.equal(p.parse("aRoma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Arm. 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (seh)", () => {
		const samples = [
			"aRoma 1:1",
			"Arm. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (seh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (seh)", () => {
		assert.equal(p.parse("1 Akorintu 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Akorintu 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Ak. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (seh)", () => {
		const samples = [
			"1 Akorintu 1:1",
			"1. Akorintu 1:1",
			"1Ak. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (seh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (seh)", () => {
		assert.equal(p.parse("2 Akorintu 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Akorintu 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Ak. 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (seh)", () => {
		const samples = [
			"2 Akorintu 1:1",
			"2. Akorintu 1:1",
			"2Ak. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (seh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (seh)", () => {
		assert.equal(p.parse("aKolosi 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Aks. 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (seh)", () => {
		const samples = [
			"aKolosi 1:1",
			"Aks. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (seh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (seh)", () => {
		assert.equal(p.parse("aGalata 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Agt. 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (seh)", () => {
		const samples = [
			"aGalata 1:1",
			"Agt. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (seh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (seh)", () => {
		assert.equal(p.parse("Aefesu 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Afs. 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (seh)", () => {
		const samples = [
			"Aefesu 1:1",
			"Afs. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (seh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (seh)", () => {
		assert.equal(p.parse("aFilipi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Afp. 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (seh)", () => {
		const samples = [
			"aFilipi 1:1",
			"Afp. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (seh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (seh)", () => {
		assert.equal(p.parse("1 Atesalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Atesalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1At. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1At 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (seh)", () => {
		const samples = [
			"1 Atesalonika 1:1",
			"1. Atesalonika 1:1",
			"1At. 1:1",
			"1At 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (seh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (seh)", () => {
		assert.equal(p.parse("2 Atesalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Atesalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2At. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2At 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (seh)", () => {
		const samples = [
			"2 Atesalonika 1:1",
			"2. Atesalonika 1:1",
			"2At. 1:1",
			"2At 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (seh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (seh)", () => {
		assert.equal(p.parse("1 Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tm. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tm 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (seh)", () => {
		const samples = [
			"1 Timoti 1:1",
			"1. Timoti 1:1",
			"1Tm. 1:1",
			"1Tm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (seh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (seh)", () => {
		assert.equal(p.parse("2 Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tm. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tm 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (seh)", () => {
		const samples = [
			"2 Timoti 1:1",
			"2. Timoti 1:1",
			"2Tm. 1:1",
			"2Tm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (seh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (seh)", () => {
		assert.equal(p.parse("Titu 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tt. 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tt 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (seh)", () => {
		const samples = [
			"Titu 1:1",
			"Tt. 1:1",
			"Tt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (seh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (seh)", () => {
		assert.equal(p.parse("Filimoni 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Fl. 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Fl 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (seh)", () => {
		const samples = [
			"Filimoni 1:1",
			"Fl. 1:1",
			"Fl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (seh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (seh)", () => {
		assert.equal(p.parse("Hebhereu 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb. 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (seh)", () => {
		const samples = [
			"Hebhereu 1:1",
			"Heb. 1:1",
			"Heb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (seh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (seh)", () => {
		assert.equal(p.parse("Tiyago 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Tg. 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Tg 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (seh)", () => {
		const samples = [
			"Tiyago 1:1",
			"Tg. 1:1",
			"Tg 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (seh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (seh)", () => {
		assert.equal(p.parse("1 Pedhru 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pedhru 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pd. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pd 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (seh)", () => {
		const samples = [
			"1 Pedhru 1:1",
			"1. Pedhru 1:1",
			"1Pd. 1:1",
			"1Pd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (seh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (seh)", () => {
		assert.equal(p.parse("2 Pedhru 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pedhru 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pd. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pd 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (seh)", () => {
		const samples = [
			"2 Pedhru 1:1",
			"2. Pedhru 1:1",
			"2Pd. 1:1",
			"2Pd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (seh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (seh)", () => {
		assert.equal(p.parse("Djuda 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Djd. 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Djd 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (seh)", () => {
		const samples = [
			"Djuda 1:1",
			"Djd. 1:1",
			"Djd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (seh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (seh)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Jw. - 3 Juwau").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Jw. – 3 Juwau").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Jw. — 3 Juwau").osis(), "1John.1-3John.1");
	});
});
